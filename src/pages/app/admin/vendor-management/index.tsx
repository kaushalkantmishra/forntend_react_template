import { useState, useEffect } from 'react'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/custom/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog"
import { IconArrowLeft, IconDeviceFloppy, IconCopy, IconCheck } from '@tabler/icons-react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Page from '@/components/helmet-page'
import { useApi, usePostMutation, usePutMutation } from '@/hooks/useCustomQuery'
import { vendorApi, packageApi } from '@/lib/apis'
import toast from 'react-hot-toast'
import { validateVendorForm } from './validation'
import { VendorFormData, Package, VendorDetails, CreateVendorResponse } from './types'

export default function VendorManagement() {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const vendorId = searchParams.get('id')
    const isEditMode = !!vendorId

    const [formData, setFormData] = useState<VendorFormData>({
        name: '',
        businessName: '',
        email: '',
        phoneNumber: '',
        whatsappBusinessNumber: '',
        businessDescription: '',
        businessAddress: '',
        address: '',
        packageId: '',
        isActive: true,
    })

    const [errors, setErrors] = useState<Record<string, string>>({})

    // Credentials Modal State
    const [credentialsModalOpen, setCredentialsModalOpen] = useState(false)
    const [createdCredentials, setCreatedCredentials] = useState<{ email: string, password: string } | null>(null)
    const [copiedField, setCopiedField] = useState<string | null>(null)



    // Fetch Packages
    const { data: packagesData } = useApi<{ data: Package[] }>({
        api: packageApi.packages,
        key: 'packages',
        options: {
            enabled: true,
        },
    })
    const packages = packagesData?.data || (Array.isArray(packagesData) ? packagesData : []) || []

    // Fetch Vendor Details
    const { data: vendorDetails, isLoading: isLoadingDetails } = useApi<{ data: VendorDetails }>({
        api: `${vendorApi.getById}/${vendorId}`,
        key: 'vendorDetails',
        value: [vendorId],
        options: {
            enabled: isEditMode,
        },
    })

    // Mutations
    const createVendorMutation = usePostMutation({})
    const updateVendorMutation = usePutMutation({})

    useEffect(() => {
        if (isEditMode && vendorDetails) {
            const data = vendorDetails.data || vendorDetails as unknown as VendorDetails
            if (data) {
                setFormData({
                    name: data.userName || '',
                    businessName: data.businessName || '',
                    email: data.email || '',
                    phoneNumber: data.phoneNumber || '',
                    whatsappBusinessNumber: data.whatsappBusinessNumber || '',
                    businessDescription: data.businessDescription || '',
                    businessAddress: data.businessAddress || '',
                    address: data.address || '',
                    packageId: data.packageId ? String(data.packageId) : '',
                    isActive: data.status === 'ACTIVE',
                })
            }
        }
        setErrors({})
    }, [isEditMode, vendorDetails])

    const validateForm = () => {
        const result = validateVendorForm(formData, isEditMode)
        setErrors(result.errors)
        return result.isValid
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!validateForm()) return

        try {
            const payload = {
                name: formData.name,
                email: formData.email,
                businessName: formData.businessName,
                phoneNumber: formData.phoneNumber,
                whatsappBusinessNumber: formData.whatsappBusinessNumber,
                businessAddress: formData.businessAddress,
                businessDescription: formData.businessDescription,
                packageId: formData.packageId ? parseInt(formData.packageId) : undefined,
                address: formData.address,
                status: formData.isActive ? 'ACTIVE' : 'DISABLED'
            }

            if (isEditMode) {
                await updateVendorMutation.mutateAsync({
                    api: `${vendorApi.update}/${vendorId}`,
                    data: {
                        ...payload,
                        id: vendorId
                    }
                })
                toast.success('Vendor updated successfully')
                setTimeout(() => {
                    navigate('/sd-crm/admin/vendors')
                }, 1000)
            } else {
                const response = await createVendorMutation.mutateAsync({
                    api: vendorApi.create,
                    data: payload
                })
                toast.success('Vendor created successfully')

                // Show credentials modal
                const responseData = response?.data as CreateVendorResponse | undefined
                if (responseData?.data?.generatedPassword) {
                    setCreatedCredentials({
                        email: formData.email,
                        password: responseData.data.generatedPassword
                    })
                    setCredentialsModalOpen(true)
                } else {
                    // Fallback if no password returned (should not happen based on controller)
                    setTimeout(() => {
                        navigate('/sd-crm/admin/vendors')
                    }, 1000)
                }
            }

        } catch (error: any) {
            console.error('Error submitting form:', error)
            const errorMessage = error?.response?.data?.message || 'Failed to submit form'
            toast.error(errorMessage)
        }
    }

    const handleCopyCredentials = (text: string, field: string) => {
        navigator.clipboard.writeText(text)
        setCopiedField(field)
        toast.success(`${field} copied to clipboard`)

        setTimeout(() => {
            setCopiedField(null)
        }, 2000)
    }

    const handleCloseModal = () => {
        setCredentialsModalOpen(false)
        navigate('/sd-crm/admin/vendors')
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        let finalValue = value

        // Apply '91' prefix to phone numbers
        if (name === 'phoneNumber' || name === 'whatsappBusinessNumber') {
            // Remove non-numeric characters
            finalValue = value.replace(/\D/g, '')

            if (finalValue && !finalValue.startsWith('91')) {
                finalValue = '91' + finalValue
            }
        }

        setFormData((prev) => ({
            ...prev,
            [name]: finalValue,
        }))
        if (errors[name]) {
            setErrors((prev) => {
                const newErrors = { ...prev }
                delete newErrors[name]
                return newErrors
            })
        }
    }

    const loading = isLoadingDetails || createVendorMutation.isPending || updateVendorMutation.isPending

    return (
        <Page title={isEditMode ? 'Edit Vendor' : 'Add Vendor'} subTitle={isEditMode ? 'Update vendor details' : 'Add or edit vendor details'}>
            <div className='flex flex-col gap-6 p-4 md:p-8 pt-6'>
                <div className='flex items-center gap-2'>
                    <Button
                        variant='ghost'
                        size='sm'
                        onClick={() => navigate('/sd-crm/admin/vendors')}
                    >
                        <IconArrowLeft className='mr-2 h-4 w-4' />
                        Back to List
                    </Button>
                </div>

                <Card className='shadow-sm dark:bg-slate-950'>
                    <CardHeader>
                        <CardTitle className='dark:text-gray-100'>{isEditMode ? 'Edit Vendor' : 'Vendor Details'}</CardTitle>
                        <CardDescription className='dark:text-gray-400'>
                            {isEditMode ? 'Update vendor information' : 'Enter vendor information and initial package assignment'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className='space-y-6'>
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                <div className='space-y-2'>
                                    <Label htmlFor='name'>Vendor Name <span className="text-red-500">*</span></Label>
                                    <Input
                                        id='name'
                                        name='name'
                                        placeholder='vendor name'
                                        value={formData.name}
                                        onChange={(e) => {
                                            const value = e.target.value
                                                .toLowerCase()
                                                .replace(/\b\w/g, (char) => char.toUpperCase()) // Capitalize each word

                                            setFormData((prev) => ({
                                                ...prev,
                                                name: value,
                                            }))

                                            if (errors.name) {
                                                setErrors((prev) => {
                                                    const newErrors = { ...prev }
                                                    delete newErrors.name
                                                    return newErrors
                                                })
                                            }
                                        }}
                                        className={`dark:bg-slate-900 dark:border-slate-800 dark:text-gray-100 ${errors.name ? 'border-red-500' : ''}`}
                                    />
                                    {errors.name && <p className='text-xs text-red-500'>{errors.name}</p>}
                                </div>

                                <div className='space-y-2'>
                                    <Label htmlFor='businessName'>Business Name</Label>
                                    <Input
                                        id='businessName'
                                        name='businessName'
                                        placeholder='business name'
                                        value={formData.businessName}
                                        onChange={(e) => {
                                            const value = e.target.value
                                                .toLowerCase()
                                                .replace(/\b\w/g, (char) => char.toUpperCase()) // Capitalize each word

                                            setFormData((prev) => ({
                                                ...prev,
                                                businessName: value,
                                            }))

                                            if (errors.businessName) {
                                                setErrors((prev) => {
                                                    const newErrors = { ...prev }
                                                    delete newErrors.businessName
                                                    return newErrors
                                                })
                                            }
                                        }}
                                        className='dark:bg-slate-900 dark:border-slate-800 dark:text-gray-100'
                                    />
                                </div>

                                <div className='space-y-2'>
                                    <Label htmlFor='email'>Email Address <span className="text-red-500">*</span></Label>
                                    <Input
                                        id='email'
                                        name='email'
                                        type='email'
                                        placeholder='email'
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className={`dark:bg-slate-900 dark:border-slate-800 dark:text-gray-100 ${errors.email ? 'border-red-500' : ''}`}
                                    />
                                    {errors.email && <p className='text-xs text-red-500'>{errors.email}</p>}
                                </div>

                                <div className='space-y-2'>
                                    <Label htmlFor='phoneNumber'>Phone Number <span className="text-red-500">*</span></Label>
                                    <Input
                                        id='phoneNumber'
                                        name='phoneNumber'
                                        placeholder='phone number'
                                        value={formData.phoneNumber}
                                        maxLength={12}
                                        onChange={handleInputChange}
                                        className={`dark:bg-slate-900 dark:border-slate-800 dark:text-gray-100 ${errors.phoneNumber ? 'border-red-500' : ''}`}
                                    />
                                    {errors.phoneNumber && <p className='text-xs text-red-500'>{errors.phoneNumber}</p>}
                                </div>

                                <div className='space-y-2'>
                                    <Label htmlFor='whatsappBusinessNumber'>WhatsApp Business Number <span className="text-red-500">*</span></Label>
                                    <Input
                                        id='whatsappBusinessNumber'
                                        name='whatsappBusinessNumber'
                                        placeholder='whatsapp business number'
                                        value={formData.whatsappBusinessNumber}
                                        maxLength={12}
                                        onChange={handleInputChange}
                                        className={`dark:bg-slate-900 dark:border-slate-800 dark:text-gray-100 ${errors.whatsappBusinessNumber ? 'border-red-500' : ''}`}
                                    />
                                    {errors.whatsappBusinessNumber && <p className='text-xs text-red-500'>{errors.whatsappBusinessNumber}</p>}
                                </div>

                                <div className='space-y-2'>
                                    <Label htmlFor='package'>Initial Package <span className="text-red-500">*</span></Label>
                                    <Select
                                        value={formData.packageId}
                                        onValueChange={(value) => {
                                            setFormData(prev => ({ ...prev, packageId: value }))
                                            if (errors.packageId) setErrors(prev => ({ ...prev, packageId: '' }))
                                        }}
                                    >
                                        <SelectTrigger className={`dark:bg-slate-900 dark:border-slate-800 dark:text-gray-100 ${errors.packageId ? 'border-red-500' : ''}`}>
                                            <SelectValue placeholder='Select package' />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {packages.map((pkg: any) => (
                                                <SelectItem key={pkg.id} value={String(pkg.id)}>
                                                    {pkg.name} ({pkg.messageLimit} msgs - {pkg.validityDays} days)
                                                </SelectItem>
                                            ))}
                                            {packages.length === 0 && (
                                                <SelectItem value="no_packages" disabled>No packages available</SelectItem>
                                            )}
                                        </SelectContent>
                                    </Select>
                                    {errors.packageId && <p className='text-xs text-red-500'>{errors.packageId}</p>}
                                </div>
                            </div>

                            <div className='space-y-2'>
                                <Label htmlFor='address'>Personal Address</Label>
                                <Input
                                    id='address'
                                    name='address'
                                    placeholder='Vendor personal address'
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    className='dark:bg-slate-900 dark:border-slate-800 dark:text-gray-100'
                                />
                            </div>

                            <div className='space-y-2'>
                                <Label htmlFor='businessAddress'>Business Address</Label>
                                <Input
                                    id='businessAddress'
                                    name='businessAddress'
                                    placeholder='Registered business address'
                                    value={formData.businessAddress}
                                    onChange={handleInputChange}
                                    className='dark:bg-slate-900 dark:border-slate-800 dark:text-gray-100'
                                />
                            </div>

                            <div className='space-y-2'>
                                <Label htmlFor='businessDescription'>Business Description</Label>
                                <Input
                                    id='businessDescription'
                                    name='businessDescription'
                                    placeholder='Short description of the business'
                                    value={formData.businessDescription}
                                    onChange={handleInputChange}
                                    className='dark:bg-slate-900 dark:border-slate-800 dark:text-gray-100'
                                />
                            </div>

                            <div className='space-y-2'>
                                <Label htmlFor='isActive'>Status</Label>
                                <Select
                                    value={formData.isActive ? 'active' : 'disabled'}
                                    onValueChange={(value) => setFormData(prev => ({ ...prev, isActive: value === 'active' }))}
                                >
                                    <SelectTrigger className='dark:bg-slate-900 dark:border-slate-800 dark:text-gray-100'>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value='active'>Active</SelectItem>
                                        <SelectItem value='disabled'>Disabled</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className='flex items-center gap-2 justify-end'>
                                <Button
                                    type='button'
                                    variant='outline'
                                    onClick={() => navigate('/sd-crm/admin/vendors')}
                                    className='dark:border-slate-800 dark:text-gray-300 dark:hover:bg-slate-900'
                                >
                                    Cancel
                                </Button>
                                <Button type='submit' disabled={loading}>
                                    <IconDeviceFloppy className='mr-2 h-4 w-4' />
                                    {loading ? 'Saving...' : (isEditMode ? 'Update Vendor' : 'Save Vendor')}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>

            <Dialog open={credentialsModalOpen} onOpenChange={(open) => !open && handleCloseModal()}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Vendor Created Successfully</DialogTitle>
                        <DialogDescription>
                            Please copy these credentials. The password will not be shown again.
                        </DialogDescription>
                    </DialogHeader>
                    {createdCredentials && (
                        <div className="flex flex-col space-y-4 py-4">
                            <div className="space-y-2">
                                <Label>Email Address</Label>
                                <div className="flex items-center space-x-2">
                                    <div className="flex-1 p-2 bg-slate-100 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 font-mono text-sm">
                                        {createdCredentials.email}
                                    </div>
                                    <Button
                                        size="icon"
                                        variant="outline"
                                        className="h-9 w-9"
                                        onClick={() => handleCopyCredentials(createdCredentials.email, 'Email')}
                                    >
                                        {copiedField === 'Email' ? <IconCheck className="h-4 w-4 text-green-500" /> : <IconCopy className="h-4 w-4" />}
                                    </Button>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Password</Label>
                                <div className="flex items-center space-x-2">
                                    <div className="flex-1 p-2 bg-slate-100 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 font-mono text-sm">
                                        {createdCredentials.password}
                                    </div>
                                    <Button
                                        size="icon"
                                        variant="outline"
                                        className="h-9 w-9"
                                        onClick={() => handleCopyCredentials(createdCredentials.password, 'Password')}
                                    >
                                        {copiedField === 'Password' ? <IconCheck className="h-4 w-4 text-green-500" /> : <IconCopy className="h-4 w-4" />}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )}
                    <DialogFooter className="sm:justify-end">
                        <Button type="button" onClick={handleCloseModal}>
                            Close & Go to List
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </Page>
    )
}
