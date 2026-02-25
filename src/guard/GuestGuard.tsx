import { Navigate } from 'react-router-dom'
import { useStore } from '@/store'
import { useEffect } from 'react'
import LoaderLine from '@/components/loaders/SuspenseLoader'

// ----------------------------------------------------------------------

export default function GuestGuard({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const { isAuthenticated, isInitialized, initialize, userRole } = useStore()
  useEffect(() => {
    if (!isInitialized) {
      initialize()
    }
  }, [])

  if (!isInitialized) {
    return (
      <div className='flex h-screen items-center justify-center'>
        <LoaderLine />
      </div>
    )
  }

  if (isAuthenticated) {
    if (userRole === 'SUPER_ADMIN') {
      return <Navigate to={'/sd-crm/admin-home'} replace />
    }
    return <Navigate to={'/sd-crm/home'} replace />
  }

  return <>{children}</>
}
