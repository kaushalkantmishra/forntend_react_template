import { Routes, Route, Navigate } from 'react-router-dom'
import { DashboardLayout, AuthLayout } from '@/layouts'
import { AuthGuard, GuestGuard, RoleGuard } from '@/guard'
import NotFound from '@/pages/errors/not-found-error'
import routes from './allRoutes'

export default function AllRoutes() {
  return (
    <Routes>
      <Route
        path='/sd-crm'
        element={<Navigate to='/sd-crm/auth/login' />}
        index={true}
      />

      {/*************************************Auth Routes********************************************/}
      <Route
        path='/sd-crm/auth'
        element={
          <GuestGuard>
            <AuthLayout />
          </GuestGuard>
        }
      >
        {routes?.map(
          ({ layout, pages }) =>
            layout === 'auth' &&
            pages?.map(({ path, element, id }) => (
              <Route key={id} path={path} element={element} />
            ))
        )}
      </Route>

      {/*************************************Dashboard Routes*******************************************/}
      <Route
        path='/sd-crm'
        element={
          <AuthGuard>
            <DashboardLayout />
          </AuthGuard>
        }
      >
        {routes?.map(
          ({ layout, pages }) =>
            layout === 'dashboard' &&
            pages?.map(({ id, path, element, userTypes }) => (
              <Route
                key={id}
                path={path}
                element={
                  <RoleGuard allowedRoles={userTypes}>{element}</RoleGuard>
                }
              />
            ))
        )}
      </Route>
      {/***************************************404 Routes****************************************************/}
      <Route path='*' element={<NotFound />} />
      <Route path='' element={<Navigate to='/sd-crm' replace />} />
    </Routes>
  )
}
