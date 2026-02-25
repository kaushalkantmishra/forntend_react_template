import { LifeBuoy, LogIn } from 'lucide-react'
import { Link } from 'react-router-dom'
import SidePanel from '@/components/side-panel/SidePanel'
import { CardTitle } from '@/components/ui/card'
import Recentpdates from '@/components/recent-updates'
import Accessibility from '@/components/accessibility'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/custom/button'
import { Image } from '@/components/image'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'

export default function TopBar() {
  return (
    <div className='flex h-auto space-x-4 bg-[#99B37C] px-6 py-2 text-sm text-white'>
      <div>
        <Link
          to={'/grievance/main'}
          className='flex h-full flex-initial items-center '
        >
          Government of Jharkhand
        </Link>
      </div>
      <div className='flex-initial border-l border-l-white'></div>
      <div>
        <TooltipProvider delayDuration={100}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                to={'https://maps.app.goo.gl/HFBxeoz9qYmKWE3z8'}
                target='_blank'
                className='flex h-full flex-initial items-center '
              >
                <Image className='w-5' src='/images/pin.svg' />
              </Link>
            </TooltipTrigger>
            <TooltipContent className='bg-black'>
              <p>Nearest Jan Seva Kendra</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <div>
        <Link
          to={'/grievance/main'}
          className='flex h-full flex-initial items-center '
        >
          Helpline No : <span className='font-semibold'>+91 9123254448 </span>
        </Link>
      </div>
      <div className='flex flex-1 justify-end space-x-2'>
        <Link
          className='link-underline link-underline-black flex items-center'
          to={'/grievance'}
        >
          <span className='cursor-pointer  px-2'>Home</span>
        </Link>
        <div className='flex-initial border-l border-l-white'></div>

        <div className='flex-initial border-l border-l-white'></div>

        <Link
          className='link-underline link-underline-black flex items-center'
          to={'/grievance/citizen/citizen-track-complaint'}
        >
          <span className='cursor-pointer  px-2 '>Track Complaint</span>
        </Link>
        <div className='flex-initial border-l border-l-white'></div>
        <div className='group relative'>
          <button className='link-underline link-underline-black flex h-full items-center px-4'>
            Quick Tools
          </button>
          <div className='absolute z-10 mt-0 hidden w-40 rounded-md bg-white text-black shadow-lg group-hover:block'>
            <ul className='py-2 text-left'>
              <Link to={'/grievance/citizen/tools?type=property'}>
                <li className='w-full px-4 py-2 text-left hover:bg-[#99B37C] hover:text-white'>
                  <span className='w-full cursor-pointer py-2 text-left'>
                    Property Tools
                  </span>
                </li>
              </Link>
              <Link to={'/grievance/citizen/tools?type=water'}>
                <li className='w-full px-4 py-2 hover:bg-[#99B37C] hover:text-white'>
                  <span className='w-full cursor-pointer py-2'>
                    Water Tools
                  </span>
                </li>
              </Link>
              <Link to={'/grievance/citizen/tools?type=trade'}>
                {' '}
                <li className='w-full px-4 py-2 hover:bg-[#99B37C] hover:text-white'>
                  <span className='w-full cursor-pointer py-2'>
                    Trade Tools
                  </span>
                </li>
              </Link>
            </ul>
          </div>
        </div>
        <div className='flex-initial border-l border-l-white'></div>
        <div className='group relative'>
          <button className='link-underline link-underline-black flex h-full items-center px-4'>
            Quick Actions
          </button>
          <div className='absolute z-10 mt-0 hidden w-40 rounded-md bg-white text-black shadow-lg group-hover:block'>
            <ul className='py-2 text-left'>
              <Link to={'/grievance/citizen/citizen-review'}>
                <li className='w-full px-4 py-2 text-left hover:bg-[#99B37C] hover:text-white'>
                  <span className='w-full cursor-pointer py-2 text-left'>
                    Give Feedback
                  </span>
                </li>
              </Link>
            </ul>
          </div>
        </div>
        <div className='flex-initial border-l border-l-white'></div>
        <div className='group relative'>
          <button className='link-underline link-underline-black flex h-full items-center px-4 '>
            Support
          </button>
          <div className='absolute z-10 mt-0 hidden w-40 rounded-md bg-white text-black shadow-lg group-hover:block'>
            <ul className='py-2 text-left'>
              <SidePanel
                trigger={
                  <Link to={'#'}>
                    <li className='w-full px-4 py-2 text-left hover:bg-[#99B37C] hover:text-white'>
                      <span className='w-full cursor-pointer py-2 text-left'>
                        Recent News
                      </span>
                    </li>
                  </Link>
                }
              >
                <CardTitle className='mb-4 text-lg text-[#0D7538]'>
                  Recent News
                </CardTitle>
                <Recentpdates notificationSide={1} notificationType={1} />
              </SidePanel>

              <Link to={'/grievance/citizen/zone-ward-list'}>
                <li className='w-full px-4 py-2 hover:bg-[#99B37C] hover:text-white'>
                  <span className='w-full cursor-pointer py-2'>
                    Zone Wise Ward List
                  </span>
                </li>
              </Link>
              <Link to={'/grievance/citizen/privacy-policy'}>
                {' '}
                <li className='w-full px-4 py-2 hover:bg-[#99B37C] hover:text-white'>
                  <span className='w-full cursor-pointer py-2'>
                    Privacy Policy
                  </span>
                </li>
              </Link>
              <Link to={'/grievance/citizen/citizen-faq'}>
                {' '}
                <li className='w-full px-4 py-2 hover:bg-[#99B37C] hover:text-white'>
                  <span className='w-full  cursor-pointer py-2'>FAQ</span>
                </li>
              </Link>
              <Link to={'/grievance/citizen/citizen-testimonials'}>
                {' '}
                <li className='w-full px-4 py-2 hover:bg-[#99B37C] hover:text-white'>
                  <span className='w-full  cursor-pointer py-2'>
                    Citizen Feedback
                  </span>
                </li>
              </Link>
            </ul>
          </div>
        </div>
        <div className='flex-initial border-l border-l-white'></div>

        <DropdownMenu>
          <DropdownMenuTrigger className='border-none'>
            <Button
              className='flex items-center justify-center'
              variant={'secondary'}
            >
              Login <LogIn size={15} className='inline' />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className='cursor-pointer'>
              {' '}
              <Link to={'/grievance/auth/citizen-login'}>
                <span className='cursor-pointer  px-2 '>Citizen Login</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem className='cursor-pointer'>
              <Link to={'/grievance/auth/login'}>
                <span className='cursor-pointer  px-2 '>Admin Login</span>
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <TooltipProvider delayDuration={100}>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className='flex items-center justify-center'>
                <SidePanel
                  trigger={
                    <LifeBuoy
                      size={25}
                      className='cursor-pointer hover:scale-110'
                    />
                  }
                >
                  <CardTitle className='mb-4 mt-10 text-lg text-[#0D7538]'>
                    Accessibility Options
                  </CardTitle>
                  <Accessibility />
                </SidePanel>
              </div>
            </TooltipTrigger>
            <TooltipContent className='bg-black'>
              <p>Click to see accessibility options.</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  )
}
