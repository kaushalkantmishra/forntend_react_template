import { VendorFormData } from './types'

export const validateVendorForm = (formData: VendorFormData, isEditMode: boolean) => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) newErrors.name = 'Vendor name is required'

    if (!formData.email.trim()) newErrors.email = 'Email address is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format'

    if (!formData.phoneNumber.trim()) {
        newErrors.phoneNumber = 'Phone number is required'
    } else if (!/^91[0-9]{10}$/.test(formData.phoneNumber)) {
        newErrors.phoneNumber = 'Phone number must be 10 digits (after 91)'
    }

    if (!formData.whatsappBusinessNumber.trim()) {
        newErrors.whatsappBusinessNumber = 'WhatsApp Business Number is required'
    } else if (!/^91[0-9]{10}$/.test(formData.whatsappBusinessNumber)) {
        newErrors.whatsappBusinessNumber = 'WhatsApp number must be 10 digits (after 91)'
    }

    if (!isEditMode && !formData.packageId) newErrors.packageId = 'Please select a package'

    return {
        isValid: Object.keys(newErrors).length === 0,
        errors: newErrors
    }
}
