export interface VendorFormData {
    name: string
    businessName: string
    email: string
    phoneNumber: string
    whatsappBusinessNumber: string
    businessDescription: string
    businessAddress: string
    address: string
    packageId: string
    isActive: boolean
}

export interface Package {
    id: number;
    name: string;
    messageLimit: number;
    validityDays: number;
}

export interface VendorDetails {
    id: number;
    userName: string;
    businessName: string;
    email: string;
    phoneNumber: string;
    whatsappBusinessNumber: string;
    businessDescription: string;
    businessAddress: string;
    address: string;
    packageId: number | null;
    status: 'ACTIVE' | 'DISABLED';
}

export interface CreateVendorResponse {
    status: boolean;
    message: string;
    data: {
        generatedPassword?: string;
        vendor: VendorDetails;
    }
}
