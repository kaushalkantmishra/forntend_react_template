import { Outlet } from 'react-router-dom'
import Sidebar from '@/components/sidebar'
import useIsCollapsed from '@/hooks/use-is-collapsed'

export default function AppShell() {
  const [isCollapsed, setIsCollapsed] = useIsCollapsed()
  return (
    <div className='relative min-h-screen overflow-x-hidden bg-background'>
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      <div
        className={`transition-[margin] ${isCollapsed ? 'md:ml-14' : 'md:ml-64'}`}
      >
        <main
          id='content'
          className='h-screen overflow-hidden bg-secondary'
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}
