import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/custom/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Confirm } from '@/components/confirm-box'
import { useStore } from '@/store'
import { LogOut, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'



export function UserNav() {
  const { user, logout, userRole } = useStore()
  const Logout = () => {
    Confirm('Are you sure?', 'Please confirm', async () => {
      logout()
    })
  }
  const navigate = useNavigate()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant='ghost' className='relative h-8 w-8 rounded-full'>
          <Avatar className='h-10 w-10'>
            <AvatarImage
              src={'/images/user.png'}
              alt='profile'
            />
            <AvatarFallback>SN</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className='w-56' align='end' forceMount>
        <DropdownMenuLabel className='font-normal'>
          <div className='flex flex-col space-y-1'>
            <p className='text-sm font-medium leading-none'>{user?.name}</p>
            <p className='text-xs leading-none text-muted-foreground'>
              {user?.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          {userRole === 'VENDOR' && (
            <DropdownMenuItem
              className='flex cursor-pointer items-center justify-start gap-1'
              onClick={() => navigate('/sd-crm/profile')}
            >
              <User size={'16'} />
              Profile
            </DropdownMenuItem>
          )}

        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => Logout()}
          className='flex cursor-pointer items-center justify-start gap-1'
        >
          <LogOut size={'16'} className='text-red-500' />
          <h1 className='text-red-500'>Log out</h1>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu >
  )
}
