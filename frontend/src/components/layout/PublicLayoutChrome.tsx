'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import StitchHeader from '@/components/stitch/StitchHeader';
import StitchFooter from '@/components/stitch/StitchFooter';
import StickyMobileBar from '@/components/StickyMobileBar';
import LeadModal from '@/components/LeadModal';

export default function PublicLayoutChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) {
    return <div className="min-h-screen bg-slate-50 text-slate-800">{children}</div>;
  }

  return (
    <>
      <StitchHeader />
      <main className="flex-grow">{children}</main>
      <StitchFooter />
      <StickyMobileBar />
      <LeadModal />
    </>
  );
}
