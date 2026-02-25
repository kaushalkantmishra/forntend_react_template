import { Button } from './custom/button'
import { useAuth } from '@/store/useAuth'
import { IconSwitch } from '@tabler/icons-react'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export default function RoleSwitcher() {
    const { userRole, setUserRole } = useAuth()

    const handleRoleSwitch = (role: 'superadmin' | 'vendor') => {
        setUserRole(role)
        // Optionally refresh the page to apply changes
        window.location.reload()
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant='outline' size='sm'>
                    <IconSwitch className='mr-2 h-4 w-4' />
                    {userRole === 'superadmin' ? 'SuperAdmin' : 'Vendor'}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end'>
                <DropdownMenuLabel>Switch Role</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => handleRoleSwitch('vendor')}>
                    Vendor
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleRoleSwitch('superadmin')}>
                    SuperAdmin
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
