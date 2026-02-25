import { useEffect, useState, useRef } from 'react'
import { Navigate, useLocation, useParams } from 'react-router-dom'
import { useStore } from '@/store'
import LoaderLine from '@/components/loaders/SuspenseLoader'

export default function AuthGuard({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { isInitialized, isAuthenticated, initialize, menuItems } = useStore()
  const { pathname } = useLocation()
  const searchParam = useParams()
  const [requestedLocation, setRequestedLocation] = useState<string | null>(
    null
  )
  const documentHiddenRef = useRef(false)
  const { logout } = useStore()
  const flattenedMenu = menuItems?.permission.flatMap((item) => [
    { ...item, children: item.children.map((c) => c.id) },
    ...item.children,
  ])
  console.log('pt', flattenedMenu)

  const path = flattenedMenu
    ?.map((item) => {
      if (item?.path?.includes(':id')) {
        return item?.path.replace(':id', searchParam.id as string)
      }
      return item?.path
    })
    .flat(1)

  useEffect(() => {
    if (!isInitialized) {
      initialize()
    }
  }, [])

  // Refetch on window focus (only when actually switching tabs, not file picker)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        // Only refetch if the document was actually hidden (tab switch)
        if (documentHiddenRef.current) {
          initialize()
          documentHiddenRef.current = false
        }
      } else {
        documentHiddenRef.current = true
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [initialize])

  if (!isInitialized) {
    return (
      <div className='flex h-screen items-center justify-center'>
        <LoaderLine />
      </div>
    )
  }

  if (!isAuthenticated) {
    if (pathname !== requestedLocation) {
      setRequestedLocation(pathname)
    }
    return <Navigate to='/sd-crm/auth/login' />
  }

  // if (
  //   isAuthenticated
  //   && !path?.includes(pathname)
  // ) {
  //   return (
  //     <div className='flex h-screen flex-col'>
  //       <div className='flex flex-1 flex-col items-center justify-center'>
  //         <div className='flex flex-col items-center'>
  //           <h1 className='text-lg font-bold text-gray-600'>
  //             403
  //             <span className='text-lg font-medium text-gray-400'> | </span>
  //             Unauthorized
  //           </h1>
  //           {/* Log out Buttons */}
  //           <button
  //             onClick={logout}
  //             className='mt-4 rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700'
  //           >
  //             Log Out
  //           </button>
  //         </div>
  //       </div>
  //     </div>
  //   )
  // }

  if (requestedLocation && pathname !== requestedLocation) {
    setRequestedLocation(null)
    return <Navigate to={requestedLocation} />
  }

  return <>{children}</>
}
