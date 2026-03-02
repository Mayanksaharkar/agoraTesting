import { ReactNode } from 'react';
import SellerSidebar from './SellerSidebar';

interface SellerLayoutProps {
  children: ReactNode;
}

export default function SellerLayout({ children }: SellerLayoutProps) {
  return (
    <div className="flex min-h-screen bg-background">
      <SellerSidebar />
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}
