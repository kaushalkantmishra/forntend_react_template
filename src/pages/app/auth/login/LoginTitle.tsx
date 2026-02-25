export default function LoginTitle() {
  return (
    <div className='mx-auto max-w-sm px-6 py-6 lg:px-0'>
      {/* logo */}
      <div className='flex justify-center'>
        {/* <Image
          src="https://images.unsplash.com/photo-1620288627223-53302f4e8c74?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          width={100}
          height={100}
          alt="Logo"
          className="rounded-full"
        /> */}
      </div>

      <h1 className='mt-4 text-center text-3xl font-bold text-primary'>
        WhatsApp CRM
      </h1>

      {/* subtitle */}
      <p className='mt-2 text-center text-muted-foreground'>
        Login to your account
      </p>
    </div>
  )
}
