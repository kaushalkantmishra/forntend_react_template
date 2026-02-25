import { useLocation } from 'react-router-dom'

export default function useCheckActiveNav() {
  const { pathname } = useLocation()

  const checkActiveNav = (nav: string) => {
    const pathArray = pathname.split('/').filter((item) => item !== '')

    if (nav === '/' && pathArray.length < 1) return true

    // Exact match
    if (pathname === nav) return true

    // Check if it's a sub-route (e.g., /users should be active for /users/1)
    if (pathname.startsWith(nav + '/')) return true

    return false
  }

  return { checkActiveNav }
}
