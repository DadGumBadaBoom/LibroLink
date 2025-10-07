'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Search,
  History,
  BookCheck,
  BookCopy,
  LogOut,
} from 'lucide-react';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';

const studentLinks = [
  { href: '/dashboard/student', label: 'Dashboard', icon: Home },
  { href: '/dashboard/student/search', label: 'Search Books', icon: Search },
  { href: '/dashboard/student/history', label: 'My History', icon: History },
];

const adminLinks = [
  { href: '/dashboard/admin', label: 'Loan Requests', icon: BookCheck },
  { href: '/dashboard/admin/books', label: 'Manage Books', icon: BookCopy },
];

export function AppSidebar({ role }: { role: 'student' | 'admin' }) {
  const pathname = usePathname();
  const links = role === 'admin' ? adminLinks : studentLinks;

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {links.map((link) => (
            <SidebarMenuItem key={link.href}>
              <Link href={link.href} legacyBehavior passHref>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === link.href}
                  tooltip={link.label}
                >
                  <a>
                    <link.icon />
                    <span>{link.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarSeparator />
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/" legacyBehavior passHref>
              <SidebarMenuButton asChild tooltip="Logout">
                <a>
                  <LogOut />
                  <span>Logout</span>
                </a>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
