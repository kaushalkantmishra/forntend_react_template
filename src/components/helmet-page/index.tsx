import React, { forwardRef, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import UseTitle from '@/hooks/useTitle'
import { Layout } from '@/components/custom/layout'
// import Notification from '@/components/notification'
// import Recentpdates from '@/components/recent-updates'
import ThemeSwitch from '@/components/theme-switch'
import { UserNav } from '@/components/user-nav'
// import SidePanel from '../side-panel/SidePanel'
// import { Bell, Clock4 } from 'lucide-react'
// import { CardTitle } from '../ui/card'
import { Link } from 'react-router-dom'
import { useStore } from '@/store'

type PageProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  children: React.ReactNode
  title?: string
  subTitle?: string
  searchLink?: string
  rightElement?: React.ReactNode
  meta?: any
}

const Page = forwardRef(
  (
    {
      children,
      title = '',
      subTitle = '',
      searchLink = '',
      rightElement,
      meta,
      ...other
    }: PageProps,
    ref?: React.LegacyRef<HTMLDivElement> | undefined
  ) => {
    UseTitle(title)
    const { user } = useStore()

    const user_role = user?.role || ''

    useEffect(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth',
      })
    }, [title])

    return (
      <>
        <Helmet>
          <title>WhatsApp CRM System</title>
          {meta}
        </Helmet>
        <div ref={ref} className='h-full' {...other}>
          <Layout fixed>
            {/* ===== Top Heading ===== */}
            <Layout.Header
              sticky
              className='border-b border-r-2 border-r-muted'
            >
              <div className='flex w-full items-center justify-between space-x-4'>
                <div />

                <div className='flex flex-1 justify-center'>
                  <h1 className='bg-gradient-to-r from-slate-500 to-slate-600 bg-clip-text text-2xl font-bold tracking-tight text-transparent'>
                    WhatsApp CRM System
                  </h1>
                </div>

                {/* <Search /> */}

                <div className='flex items-center space-x-6'>
                  <ThemeSwitch />

                  <div className='flex min-w-0 flex-col items-end space-y-1'>
                    <span className='truncate rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-800'>
                      {user?.role || ''}
                    </span>
                  </div>

                  <div className='flex-shrink-0'>
                    <UserNav />
                  </div>
                </div>
              </div>
            </Layout.Header>

            <Layout.Body>
              <div className='mb-2 flex items-center justify-between space-y-2'>
                <div>
                  <h2 className='text-2xl font-bold tracking-tight'>{title}</h2>
                  <p className='text-muted-foreground'>{subTitle}</p>
                </div>

                {rightElement ? (
                  rightElement
                ) : searchLink ? (
                  <Link
                    className='font-semibold text-blue-800 hover:underline'
                    to={searchLink}
                    target='_blank'
                  >
                    <div>Search Details</div>
                  </Link>
                ) : null}
              </div>
              <div className='-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-x-12 lg:space-y-0 '>
                {children}
              </div>
            </Layout.Body>
          </Layout>
        </div>
      </>
    )
  }
)

export default Page
