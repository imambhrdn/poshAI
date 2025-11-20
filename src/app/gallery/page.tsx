import { Suspense } from 'react';
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { GalleryPageClient } from './page-client';

export default async function GalleryPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect('/sign-in');
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Suspense fallback={<div>Loading gallery...</div>}>
        <GalleryPageClient userId={session.user.id} />
      </Suspense>
    </div>
  );
}