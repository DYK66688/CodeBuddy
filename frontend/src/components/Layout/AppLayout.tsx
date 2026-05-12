import { Outlet, Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  GraduationCap,
  Briefcase,
  FileText,
  Menu,
  X,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

const navItems = [
  { path: '/dashboard', label: '仪表盘', icon: LayoutDashboard },
  { path: '/activities', label: '活动统筹', icon: CalendarDays },
  { path: '/academic', label: '学业助手', icon: BookOpen },
  { path: '/exam', label: '备考规划', icon: GraduationCap },
  { path: '/career', label: '实习就业', icon: Briefcase },
  { path: '/thesis', label: '毕设管家', icon: FileText },
];

export function AppLayout() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2" style={{ padding: 'var(--spacing-lg)' }}>
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
          <Zap className="w-4 h-4 text-primary-foreground" />
        </div>
        <span className="font-semibold" style={{ fontSize: 'var(--font-size-body)' }}>CampusFlow</span>
      </div>
      <Separator />
      <nav className="flex-1" style={{ padding: 'var(--spacing-sm)' }}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 rounded-lg transition-colors cursor-pointer',
                isActive
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'
              )}
              style={{ padding: 'var(--spacing-sm) var(--spacing-md)', marginBottom: '2px' }}
            >
              <item.icon className="w-5 h-5" />
              <span style={{ fontSize: 'var(--font-size-label)' }}>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <Separator />
      <div style={{ padding: 'var(--spacing-md)' }}>
        <div className="rounded-lg bg-primary/5" style={{ padding: 'var(--spacing-md)' }}>
          <p className="font-medium text-foreground" style={{ fontSize: 'var(--font-size-label)' }}>自动化流程</p>
          <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)', marginTop: '4px' }}>
            已运行 12 个流程，节省 8.5 小时
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 border-r border-border bg-sidebar flex-shrink-0">
        <ScrollArea className="flex-1">
          <SidebarContent />
        </ScrollArea>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-64 bg-sidebar border-r border-border">
            <div className="flex items-center justify-end" style={{ padding: 'var(--spacing-sm)' }}>
              <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center gap-3 border-b border-border" style={{ padding: 'var(--spacing-sm) var(--spacing-md)' }}>
          <Button variant="ghost" size="icon" onClick={() => setMobileOpen(true)}>
            <Menu className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-7 h-7 rounded-md bg-primary">
              <Zap className="w-3.5 h-3.5 text-primary-foreground" />
            </div>
            <span className="font-semibold" style={{ fontSize: 'var(--font-size-label)' }}>CampusFlow</span>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
