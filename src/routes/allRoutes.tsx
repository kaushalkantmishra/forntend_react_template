import { LazyExoticComponent, Suspense, lazy, ElementType } from 'react'
import SuspenseLoader from '@/components/loaders/SuspenseLoader'

// ----------------------------------------------------------------------
const Loadable =
  (Component: LazyExoticComponent<() => JSX.Element>) =>
    (props: JSX.IntrinsicAttributes) => {
      return (
        <Suspense fallback={<SuspenseLoader />}>
          <Component {...props} />
        </Suspense>
      )
    }

const lazyWithRetries = (importer: () => Promise<{ default: ElementType }>) => {
  const retryImport = async () => {
    try {
      return await importer()
    } catch (error) {
      console.error('Lazy import failed:', error)
      // window.location.reload();
      throw error
    }
  }
  return Loadable(lazy(retryImport as any))
}

// // -------------------------------Before auth routes--------------------------------
const Login = lazyWithRetries(() => import('@/pages/app/auth/login'))

const VendorManagement = lazyWithRetries(() => import('@/pages/app/admin/vendor-management/index'))
const VendorView = lazyWithRetries(() => import('@/pages/app/admin/vendor-management/view'))


// -------------------------------End Main Routes--------------------------------
export type Route = {
  layout: string
  pages: {
    id: string
    name: string
    path: string
    element: JSX.Element
    exact?: boolean
    userTypes?: Array<string | number>
  }[]
}

const routes: Route[] = [
  {
    layout: 'auth', // before Auth
    pages: [
      {
        id: '1',
        name: 'Login',
        path: 'login',
        element: <Login />,
      },
    ],
  },

  // dashboard routes
  {
    layout: 'dashboard', // after Auth
    pages: [
      
      {
        id: '1c',
        name: 'Vendor Management',
        path: 'admin/vendor-management',
        element: <VendorManagement />,
        userTypes: ['SUPER_ADMIN'],
      },
      {
        id: '1c-view',
        name: 'Vendor View',
        path: 'admin/vendor-management/view/:id',
        element: <VendorView />,
        userTypes: ['SUPER_ADMIN'],
      },
    ],
  },

  // citizen before auth routes
  {
    layout: 'citizen',
    pages: [],
  },
]

export default routes
