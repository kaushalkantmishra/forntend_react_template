
import React from 'react'
import {
  IconLayoutDashboard,
  IconUsers,
  IconUserPlus,
  IconSend,
  IconHistory,
  IconPackage,
  IconCalendar,
  IconReceipt,
  IconUser,
  IconDiamond,
  IconTemplate,
} from '@tabler/icons-react'

export interface SideLink {
  title: string
  label: string
  href: string
  icon: React.ReactNode
  sub?: SideLink[]
  roles?: string[] // 'SUPER_ADMIN' | 'VENDOR'
}

// Vendor menu configuration
export const vendorLinks: SideLink[] = [
  {
    title: 'Dashboard',
    label: '',
    href: '/sd-crm/home',
    icon: <IconLayoutDashboard size={18} />,
    roles: ['VENDOR'],
  },
  {
    title: 'Customer List',
    label: '',
    href: '/sd-crm/customers',
    icon: <IconUsers size={18} />,
    roles: ['VENDOR'],
  },
  {
    title: 'Add Customer',
    label: '',
    href: '/sd-crm/add-customer',
    icon: <IconUserPlus size={18} />,
    roles: ['VENDOR'],
  },
  {
    title: 'Send Message',
    label: '',
    href: '/sd-crm/send-message',
    icon: <IconSend size={18} />,
    roles: ['VENDOR'],
  },
  {
    title: 'Message History',
    label: '',
    href: '/sd-crm/message-history',
    icon: <IconHistory size={18} />,
    roles: ['VENDOR'],
  },
  {
    title: 'Message Recharge',
    label: '',
    href: '/sd-crm/recharge',
    icon: <IconPackage size={18} />,
    roles: ['VENDOR'],
  },
  {
    title: 'Current Package',
    label: '',
    href: '/sd-crm/current-package',
    icon: <IconDiamond size={18} />,
    roles: ['VENDOR'],
  },
  {
    title: 'Scheduler',
    label: '',
    href: '/sd-crm/scheduler',
    icon: <IconCalendar size={18} />,
    roles: ['VENDOR'],
  },
  {
    title: 'Transactions',
    label: '',
    href: '/sd-crm/transactions',
    icon: <IconReceipt size={18} />,
    roles: ['VENDOR'],
  },
  {
    title: 'Profile',
    label: '',
    href: '/sd-crm/profile',
    icon: <IconUser size={18} />,
    roles: ['VENDOR'],
  },
]

// SuperAdmin menu configuration
export const superAdminLinks: SideLink[] = [
  {
    title: 'Admin Dashboard',
    label: '',
    href: '/sd-crm/admin-home',
    icon: <IconLayoutDashboard size={18} />,
    roles: ['SUPER_ADMIN'],
  },
  {
    title: 'Vendor List',
    label: '',
    href: '/sd-crm/admin/vendors',
    icon: <IconUsers size={18} />,
    roles: ['SUPER_ADMIN'],
  },
  {
    title: 'Vendor Management',
    label: '',
    href: '/sd-crm/admin/vendor-management',
    icon: <IconUserPlus size={18} />,
    roles: ['SUPER_ADMIN'],
  },
  {
    title: 'Package Creation',
    label: '',
    href: '/sd-crm/admin/packages',
    icon: <IconPackage size={18} />,
    roles: ['SUPER_ADMIN'],
  },
  {
    title: 'Vendor Transactions',
    label: '',
    href: '/sd-crm/admin/transactions',
    icon: <IconReceipt size={18} />,
    roles: ['SUPER_ADMIN'],
  },
  {
    title: 'Templates',
    label: '',
    href: '/sd-crm/admin/templates',
    icon: <IconTemplate size={18} />,
    roles: ['SUPER_ADMIN'],
  },
]

// Default export for backward compatibility (vendor links)
export const sidelinks: SideLink[] = vendorLinks

// Helper function to get sidelinks based on user role
export const getSidelinksForRole = (role: string): SideLink[] => {
  if (role === 'SUPER_ADMIN') {
    return superAdminLinks
  }
  return vendorLinks
}

// Helper function to get all menu items including sub-items
export const getAllMenuItems = (role?: string): SideLink[] => {
  const allItems: SideLink[] = []
  const links = role ? getSidelinksForRole(role) : sidelinks

  links.forEach((link) => {
    allItems.push(link)
    if (link.sub) {
      allItems.push(...link.sub)
    }
  })

  return allItems
}

// Helper function to find a menu item by href
export const findMenuItemByHref = (href: string): SideLink | undefined => {
  return getAllMenuItems().find((item) => item.href === href)
}

// Helper function to get parent menu item
export const getParentMenuItem = (childHref: string): SideLink | undefined => {
  return sidelinks.find((link) =>
    link.sub?.some((subItem) => subItem.href === childHref)
  )
}
