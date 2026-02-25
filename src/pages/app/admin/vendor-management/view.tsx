import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from '@/components/ui/card'
import { Button } from '@/components/custom/button'
import { IconArrowLeft, IconPencil } from '@tabler/icons-react'
import Page from '@/components/helmet-page'
import axiosInstance from '@/lib/axios'
import { vendorApi } from '@/lib/apis'
import { useToast } from '@/components/ui/use-toast'
import { Badge } from '@/components/ui/badge'

export default function VendorView() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { toast } = useToast()
    const [vendor, setVendor] = useState<any>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (id) {
            fetchVendorDetails()
        }
    }, [id])

    const fetchVendorDetails = async () => {
        setLoading(true)
        try {
            const res = await axiosInstance.get(`${vendorApi.getById}/${id}`)
            if (res.data?.data) {
                setVendor(res.data.data)
            } else {
                setVendor(res.data)
            }
        } catch (error) {
            console.error('Failed to fetch vendor details:', error)
            toast({
                title: "Error",
                description: "Failed to fetch vendor details",
                variant: "destructive",
            })
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <Page title='Vendor Details' subTitle='View vendor information'>
                <div className='p-8'>Loading...</div>
            </Page>
        )
    }

    if (!vendor) {
        return (
            <Page title='Vendor Details' subTitle='View vendor information'>
                <div className='p-8'>Vendor not found</div>
            </Page>
        )
    }

    return (
        <Page title='Vendor Details' subTitle={`Details for ${vendor.businessName || vendor.userName}`}>
            <div className='flex flex-col gap-6 p-4 md:p-8 pt-6'>
                <div className='flex items-center justify-between'>
                    <Button
                        variant='ghost'
                        size='sm'
                        onClick={() => navigate('/sd-crm/admin/vendors')}
                    >
                        <IconArrowLeft className='mr-2 h-4 w-4' />
                        Back to List
                    </Button>
                    <Button
                        variant='outline'
                        size='sm'
                        onClick={() => navigate(`/sd-crm/admin/vendor-management?id=${vendor.id}`)}
                    >
                        <IconPencil className='mr-2 h-4 w-4' />
                        Edit Vendor
                    </Button>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <Card className='shadow-sm dark:bg-slate-950 md:col-span-2'>
                        <CardHeader>
                            <CardTitle className='dark:text-gray-100 flex justify-between items-center'>
                                <span>Basic Information</span>
                                <Badge variant={vendor.status === 'ACTIVE' ? 'default' : 'destructive'}>
                                    {vendor.status}
                                </Badge>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            <div>
                                <h4 className="text-sm font-medium text-muted-foreground mb-1">Business Name</h4>
                                <p className="text-base font-medium">{vendor.businessName || '-'}</p>
                            </div>
                            <div>
                                <h4 className="text-sm font-medium text-muted-foreground mb-1">Contact Name</h4>
                                <p className="text-base font-medium">{vendor.userName}</p>
                            </div>
                            <div>
                                <h4 className="text-sm font-medium text-muted-foreground mb-1">Email</h4>
                                <p className="text-base font-medium">{vendor.email}</p>
                            </div>
                            <div>
                                <h4 className="text-sm font-medium text-muted-foreground mb-1">Phone</h4>
                                <p className="text-base font-medium">{vendor.phoneNumber || '-'}</p>
                            </div>
                            <div>
                                <h4 className="text-sm font-medium text-muted-foreground mb-1">WhatsApp Business</h4>
                                <p className="text-base font-medium">{vendor.whatsappBusinessNumber || '-'}</p>
                            </div>
                            <div>
                                <h4 className="text-sm font-medium text-muted-foreground mb-1">Business Description</h4>
                                <p className="text-base font-medium">{vendor.businessDescription || '-'}</p>
                            </div>
                            <div>
                                <h4 className="text-sm font-medium text-muted-foreground mb-1">Business Address</h4>
                                <p className="text-base font-medium">{vendor.businessAddress || '-'}</p>
                            </div>
                            <div>
                                <h4 className="text-sm font-medium text-muted-foreground mb-1">Address</h4>
                                <p className="text-base font-medium">{vendor.address || '-'}</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className='shadow-sm dark:bg-slate-950'>
                        <CardHeader>
                            <CardTitle className='dark:text-gray-100'>Package Details</CardTitle>
                            <CardDescription>Current active package information</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-sm font-medium text-muted-foreground">Package Name</span>
                                <span className="font-medium">{vendor.packageName || 'N/A'}</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-sm font-medium text-muted-foreground">Validity (Days)</span>
                                <span className="font-medium">{vendor.validityDays || 0} Days</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-sm font-medium text-muted-foreground">Messages Used</span>
                                <span className="font-medium">{vendor.messagesUsed ?? 0}</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-sm font-medium text-muted-foreground">Messages Remaining</span>
                                <span className="font-medium">{vendor.messagesRemaining ?? 0}</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-sm font-medium text-muted-foreground">Start Date</span>
                                <span className="font-medium">{vendor.packageStartDate ? new Date(vendor.packageStartDate).toLocaleDateString() : '-'}</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-sm font-medium text-muted-foreground">Valid Until</span>
                                <span className="font-medium">{vendor.packageEndDate ? new Date(vendor.packageEndDate).toLocaleDateString() : '-'}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className='shadow-sm dark:bg-slate-950'>
                        <CardHeader>
                            <CardTitle className='dark:text-gray-100'>Account Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-sm font-medium text-muted-foreground">User ID</span>
                                <span className="font-medium">{vendor.userId}</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-sm font-medium text-muted-foreground">Registered On</span>
                                <span className="font-medium">{new Date(vendor.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-sm font-medium text-muted-foreground">User Status</span>
                                <span className={vendor.userIsActive ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                                    {vendor.userIsActive ? 'Active' : 'Inactive'}
                                </span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </Page>
    )
}
