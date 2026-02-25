import { Outlet } from 'react-router-dom'
export default function AuthLayout() {
  return (
    <div className='flex h-screen w-full flex-col justify-center'>
      <main>
        <Outlet />
      </main>
      <footer className='absolute bottom-0 w-full py-6 text-center'></footer>
    </div>
  )
}
