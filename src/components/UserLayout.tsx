import { ReactNode } from 'react';
import UserHeader from './UserHeader';

interface UserLayoutProps {
  children: ReactNode;
}

export default function UserLayout({ children }: UserLayoutProps) {
  return (
    <div className="min-h-screen bg-emerald-50/30">
      <UserHeader />
      <main className="max-w-7xl mx-auto">
        {children}
      </main>
    </div>
  );
}
