'use client';
import { usePathname } from 'next/navigation';
import type { User } from '@/lib/types';
import { users } from '@/lib/mock-data';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { AppHeader } from '@/components/layout/app-header';
import { LocaleProvider } from '@/hooks/use-locale';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const role = pathname.startsWith('/dashboard/admin') ? 'admin' : 'student';
  const currentUser: User | undefined = users.find(u => u.role === role);

  return (
    <LocaleProvider>
      <SidebarProvider>
        <div className="flex min-h-screen w-full">
          <AppSidebar role={role} />
          <SidebarInset className="flex-1">
            <AppHeader user={currentUser} />
            <main className="p-4 sm:p-6 lg:p-8">{children}</main>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </LocaleProvider>
  );
}
