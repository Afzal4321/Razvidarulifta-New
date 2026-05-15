'use client';

import React, { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import { SessionProvider } from 'next-auth/react';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <SessionProvider>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </div>
    </SessionProvider>
  );
};

export default Layout;
