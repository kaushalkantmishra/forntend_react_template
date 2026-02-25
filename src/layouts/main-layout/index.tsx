import { Image } from '@/components/image'
import { Button } from '@/components/ui/button'
import { Gavel, LogIn } from 'lucide-react'
import { Outlet, useNavigate } from 'react-router-dom'

export default function () {
  const navigate = useNavigate()
  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header */}
      <div className='border-b bg-white shadow-sm'>
        <div className='mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8'>
          <div>
            <Image src='/images/jlogo.png' alt='logo' width={80} height={80} />
          </div>
          <div className='container mx-auto max-w-6xl px-4 py-6'>
            <div className='text-center'>
              <h1 className='mb-2 text-3xl font-bold text-gray-900'>
                URBAN DEVELOPMET & HOUSING DEPARTMENT
              </h1>
              <p className='text-gray-600'>Goverment of Jharkhand</p>
            </div>
          </div>
        </div>
      </div>
      <div className='bg-[#99B37C] py-3 text-white'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <div className='flex items-center justify-between space-x-3'>
            <div>
              <h1 className='text-xl font-bold'>UD&HD</h1>
              {/* <p className='text-blue-200'>
                Government Bug Tracking System
              </p> */}
            </div>
            <div>
              <Button
                variant={'secondary'}
                className='flex items-center space-x-2'
                onClick={() => {
                  navigate('/legal/auth/login')
                }}
              >
                <LogIn className='h-4 w-4' /> Admin Login
              </Button>
            </div>
          </div>
        </div>
      </div>
      <Outlet />
    </div>
  )
}
