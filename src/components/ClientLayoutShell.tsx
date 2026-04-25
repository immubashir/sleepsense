'use client';

import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { AnimatePresence, motion } from 'framer-motion';

export default function ClientLayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data: session, status } = useSession();

  const showSidebar = pathname.startsWith('/dashboard') && pathname !== '/dashboard/custom' || pathname.startsWith('/profile');
  const isHome = pathname === '/';
  const isLoggedIn = !!session;

  return (
    <div className="flex w-full min-h-screen gap-5 relative">
      {/* Navbar Logic */}
      <AnimatePresence>
        {(!isHome || isLoggedIn) && (
          <motion.div
            key="navbar"
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full absolute top-0 left-0 right-0 z-50"
          >
            <Navbar />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {showSidebar && (
          <motion.div
            key="sidebar"
            initial={{ x: -80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -80, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Sidebar />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Content */}
      <main className={`flex-1 pt-16`}>{children}</main>
    </div>
  );
}
