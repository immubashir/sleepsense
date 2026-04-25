'use client';

import { useSession, signIn } from 'next-auth/react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === 'loading') {
    return <div className="h-screen w-full flex items-center justify-center text-white">Loading...</div>;
  }

  return (
    <div className="text-center flex flex-col items-center justify-center w-full py-5 h-screen px-6">
      <Image src={"images/Logo.svg"} alt="logo" width={250} height={250} className="rounded-full absolute top-10" />
      <h1 className="text-6xl font-black text-amber-200">Welcome to SleepSense</h1>
      <p className="text-purple-200 mt-4 font-bold text-lg">Snoozing Smarter, Scoring Higher!</p>

      {!session ? (
        <div className="mt-6 flex items-center justify-center flex-col">
          <p className="text-white mb-4 text-xl font-bold">
            Hey there! Sign in with your Google account to get started.
          </p>
          <button
            onClick={() => signIn('google')}
            className="bg-white text-black px-6 py-2 rounded shadow hover:bg--700 flex items-center justify-center cursor-pointer font-bold gap-1"
          >
            <Image src={"images/google-icon.svg"} height={25} width={25} alt='Google'/>
            Sign in with Google
          </button>
        </div>
      ) : (
        <div className="mt-6">
          <p className="text-white mb-4 text-xl">
            Hey {session.user?.name}, welcome back! Hit the button to go to your dashboard.
          </p>
          <button
            onClick={() => router.push('/dashboard')}
            className="bg-purple-600 text-white px-6 py-2 rounded shadow hover:bg-purple-700 cursor-pointer"
          >
            Go to Dashboard
          </button>
        </div>
      )}
    </div>
  );
}
