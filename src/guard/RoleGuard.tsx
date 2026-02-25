import { useStore } from '@/store'
import NotFound from '@/pages/errors/not-found-error'

type RoleGuardProps = {
    allowedRoles?: Array<string | number>
    children: React.ReactNode
}

export default function RoleGuard({ allowedRoles, children }: RoleGuardProps) {
    const { userRole } = useStore()

    if (!allowedRoles || allowedRoles.length === 0) {
        return <>{children}</>
    }

    if (!userRole || !allowedRoles.includes(userRole)) {
        return <NotFound />
    }

    return <>{children}</>
}
