// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { User, LogOut, Settings } from 'lucide-react'
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
//   DropdownMenuSeparator,
// } from '@/components/ui/dropdown-menu'
// import { Button } from '@/components/custom/button'
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
// import useIsCollapsed from '@/hooks/use-is-collapsed'

// interface HeaderProps {
//   className?: string
// }

// export default function Header({ className }: HeaderProps) {
//   const navigate = useNavigate()
//   const [isCollapsed] = useIsCollapsed()

//   const handleLogout = () => {
//     // Add logout logic here
//     console.log('Logout clicked')
//     // For now, just navigate to login
//     navigate('/bug-tracking/auth/login')
//   }

//   const handleProfileClick = () => {
//     navigate('/bug-tracking/dashboard/bug/profile')
//   }

//   return (
//     <header className={`fixed top-0 z-50 bg-white border-b border-gray-200 px-4 py-3 md:px-6 shadow-sm transition-all duration-300 ${isCollapsed ? 'md:left-14' : 'md:left-64'} left-0 right-0 ${className || ''}`}>
//       <div className="flex items-center justify-between">
//         {/* Left side - Department Info */}
//         <div className="flex flex-col">
//           <h1 className="text-lg md:text-xl font-bold text-gray-900">
//             Urban Development & Housing Department
//           </h1>
//           <p className="text-sm text-gray-600">
//             Government of Jharkhand
//           </p>
//         </div>

//         {/* Right side - Profile Dropdown */}
//         <div className="flex items-center space-x-4">
//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button variant="ghost" className="relative h-10 w-10 rounded-full">
//                 <Avatar className="h-10 w-10">
//                   <AvatarImage src="" alt="Profile" />
//                   <AvatarFallback className="bg-blue-100 text-blue-600">
//                     <User className="h-5 w-5" />
//                   </AvatarFallback>
//                 </Avatar>
//               </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent className="w-56" align="end" forceMount>
//               <DropdownMenuItem onClick={handleProfileClick} className="cursor-pointer">
//                 <Settings className="mr-2 h-4 w-4" />
//                 <span>Profile</span>
//               </DropdownMenuItem>
//               <DropdownMenuSeparator />
//               <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600">
//                 <LogOut className="mr-2 h-4 w-4" />
//                 <span>Logout</span>
//               </DropdownMenuItem>
//             </DropdownMenuContent>
//           </DropdownMenu>
//         </div>
//       </div>
//     </header>
//   )
// }