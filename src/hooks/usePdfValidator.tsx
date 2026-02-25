import { useState, useCallback, ChangeEvent } from 'react';
import * as yup from 'yup';

// ============================================
// TYPE DEFINITIONS
// ============================================

type Severity = 'high' | 'medium' | 'low';

interface SecurityPattern {
  name: string;
  pattern: RegExp;
  severity: Severity;
}

interface Threat {
  name: string;
  severity: Severity;
  description: string;
  matchCount?: number;
}

interface ValidationResult {
  isValid: boolean;
  message: string;
  threats: Threat[];
  severity: Severity | null;
}

interface PDFValidatorConfig {
  maxFileSizeMB?: number;
  strictMode?: boolean;
  autoValidate?: boolean;
}

interface UsePDFValidatorReturn {
  validateFile: (file: File) => Promise<ValidationResult>;
  validation: ValidationResult | null;
  isValidating: boolean;
  reset: () => void;
  file: File | null;
  handleFileChange: (event: ChangeEvent<HTMLInputElement>) => Promise<void>;
}

// ============================================
// YUP VALIDATION SCHEMA
// ============================================

const schema = yup.object({
  name: yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
  email: yup.string().required('Email is required').email('Invalid email address'),
  description: yup.string(),
  pdfFile: yup.mixed<File>().required('PDF file is required')
});

type FormInputs = yup.InferType<typeof schema>;

// ============================================
// SECURITY PATTERNS
// ============================================

const SECURITY_PATTERNS: SecurityPattern[] = [
  { name: 'JavaScript', pattern: /\/JavaScript|\/JS\s*\(|app\.alert|eval\(|document\.|window\./gi, severity: 'high' },
  { name: 'OpenAction', pattern: /\/OpenAction/gi, severity: 'high' },
  { name: 'AA (Additional Actions)', pattern: /\/AA\s*<</gi, severity: 'high' },
  { name: 'Launch Action', pattern: /\/Launch/gi, severity: 'high' },
//   { name: 'URI Action', pattern: /\/URI\s*\(/gi, severity: 'medium' },
//   { name: 'SubmitForm', pattern: /\/SubmitForm/gi, severity: 'medium' },
  { name: 'ImportData', pattern: /\/ImportData/gi, severity: 'high' },
//   { name: 'EmbeddedFile', pattern: /\/EmbeddedFile/gi, severity: 'medium' },
  { name: 'RichMedia', pattern: /\/RichMedia/gi, severity: 'high' },
//   { name: 'XFA Forms', pattern: /\/XFA/gi, severity: 'medium' },
  { name: 'GoToE', pattern: /\/GoToE/gi, severity: 'high' },
//   { name: 'GoToR', pattern: /\/GoToR/gi, severity: 'medium' },
//   { name: 'Sound Action', pattern: /\/Sound/gi, severity: 'low' },
//   { name: 'Movie Action', pattern: /\/Movie/gi, severity: 'low' },
];

// ============================================
// HELPER FUNCTIONS
// ============================================

const readFileAsText = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target?.result as string);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};

const getSeverityLevel = (severity: Severity): number => {
  const levels: Record<Severity, number> = { high: 3, medium: 2, low: 1 };
  return levels[severity] || 0;
};

// ============================================
// CUSTOM HOOK: usePDFValidator
// ============================================

export const usePDFValidator = (config: PDFValidatorConfig = {}): UsePDFValidatorReturn => {
  const options = {
    maxFileSizeMB: 10,
    strictMode: true,
    autoValidate: true,
    ...config
  };

  const [file, setFile] = useState<File | null>(null);
  const [validation, setValidation] = useState<ValidationResult | null>(null);
  const [isValidating, setIsValidating] = useState(false);

  const validateFile = useCallback(async (fileToValidate: File): Promise<ValidationResult> => {
    setIsValidating(true);
    setFile(fileToValidate);

    if (!fileToValidate) {
      const result: ValidationResult = {
        isValid: false,
        message: 'No file provided',
        threats: [],
        severity: 'high'
      };
      setValidation(result);
      setIsValidating(false);
      return result;
    }

    if (fileToValidate.type !== 'application/pdf') {
      const result: ValidationResult = {
        isValid: false,
        message: `Invalid file type. Expected PDF, got ${fileToValidate.type || 'unknown'}`,
        threats: [{
          name: 'Invalid File Type',
          severity: 'high',
          description: 'Only PDF files are allowed'
        }],
        severity: 'high'
      };
      setValidation(result);
      setIsValidating(false);
      return result;
    }

    const maxSizeBytes = options.maxFileSizeMB * 1024 * 1024;
    if (fileToValidate.size > maxSizeBytes) {
      const result: ValidationResult = {
        isValid: false,
        message: `File size (${(fileToValidate.size / 1024 / 1024).toFixed(2)}MB) exceeds the maximum limit of ${options.maxFileSizeMB}MB`,
        threats: [{
          name: 'File Too Large',
          severity: 'medium',
          description: `File size exceeds ${options.maxFileSizeMB}MB limit`
        }],
        severity: 'medium'
      };
      setValidation(result);
      setIsValidating(false);
      return result;
    }

    try {
      const content = await readFileAsText(fileToValidate);
      
      if (!content.startsWith('%PDF-')) {
        const result: ValidationResult = {
          isValid: false,
          message: 'Invalid PDF file. File does not have a valid PDF header',
          threats: [{
            name: 'Invalid PDF Format',
            severity: 'high',
            description: 'File does not contain a valid PDF header'
          }],
          severity: 'high'
        };
        setValidation(result);
        setIsValidating(false);
        return result;
      }

      const threats: Threat[] = [];
      let highestSeverity: Severity | null = null;

      SECURITY_PATTERNS.forEach(({ name, pattern, severity }) => {
        const matches = content.match(pattern);
        if (matches && matches.length > 0) {
          threats.push({
            name,
            severity,
            description: `Found ${matches.length} occurrence(s) of ${name}`,
            matchCount: matches.length
          });

          if (!highestSeverity || getSeverityLevel(severity) > getSeverityLevel(highestSeverity)) {
            highestSeverity = severity;
          }
        }
      });

      let result: ValidationResult;
      if (threats.length === 0) {
        result = {
          isValid: true,
          message: 'PDF is safe and contains no security threats',
          threats: [],
          severity: null
        };
      } else {
        const shouldBlock = options.strictMode 
          ? threats.length > 0 
          : threats.some(t => t.severity === 'high');

        if (shouldBlock) {
          const threatNames = threats.map(t => t.name).join(', ');
          result = {
            isValid: false,
            // message: `PDF contains security threats: ${threatNames}. Upload blocked for your safety`,
            message: `⚠️The file appears to be corrupted or contains malicious code. Please upload a valid file.`,
            threats,
            severity: highestSeverity
          };
        } else {
          result = {
            isValid: true,
            message: 'PDF contains low-risk elements but is approved for upload',
            threats,
            severity: highestSeverity
          };
        }
      }

      setValidation(result);
      setIsValidating(false);
      return result;

    } catch (error) {
      const result: ValidationResult = {
        isValid: false,
        message: `Error reading PDF file: ${(error as Error).message}`,
        threats: [{
          name: 'Read Error',
          severity: 'high',
          description: (error as Error).message
        }],
        severity: 'high'
      };
      setValidation(result);
      setIsValidating(false);
      return result;
    }
  }, [options.maxFileSizeMB, options.strictMode]);

  const reset = useCallback(() => {
    setFile(null);
    setValidation(null);
    setIsValidating(false);
  }, []);

  const handleFileChange = useCallback(async (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile && options.autoValidate) {
      await validateFile(selectedFile);
    } else if (selectedFile) {
      setFile(selectedFile);
    }
  }, [validateFile, options.autoValidate]);

  return {
    validateFile,
    validation,
    isValidating,
    reset,
    file,
    handleFileChange
  };
};