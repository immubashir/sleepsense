'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="bg-[#321842] text-white p-4 flex flex-col items-center justify-center gap-6 h-[calc(100vh-20px)] min-w-[200px] sticky top-3 left-3 rounded-3xl">
      <div className={pathname === '/' ? 'bg-[#973fce] py-2 w-full px-4 rounded-md transition-all duration-300' : 'py-2 w-full px-4 transition-all duration-300'}>
        <Link href="/" className={pathname === '/' ? 'font-bold transition-all duration-500' : 'transition-all duration-500'}><h1 className='text-lg'>Home</h1></Link>
      </div>
      <div className={pathname === '/dashboard' ? 'bg-[#973fce] py-2 w-full px-4 rounded-md transition-all duration-300' : 'py-2 w-full px-4 transition-all duration-300'}>
        {/* <Image src="/"/> */}
        <Link href="/dashboard" className={pathname === '/dashboard' ? 'font-bold transition-all duration-500' : 'transition-all duration-500'}> <h1 className='text-lg'>Dashboard</h1> </Link>
      </div>
      <div className={pathname === '/profile' ? 'bg-[#973fce] py-2 w-full px-4 rounded-md transition-all duration-300' : 'py-2 w-full px-4 transition-all duration-300'}>
        <Link href="/profile" className={pathname === '/profile' ? 'font-bold transition-all duration-500' : 'transition-all duration-500'}> <h1 className='text-lg'>Profile</h1></Link>
      </div>
      <div className={pathname === '/train' ? 'bg-[#973fce] py-2 w-full px-4 rounded-md transition-all duration-300' : 'py-2 w-full px-4 transition-all duration-300'}>
        <Link href="/train" className={pathname === '/train' ? 'font-bold transition-all duration-500' : 'transition-all duration-500'}> <h1 className='text-lg'>Inputs</h1></Link>
      </div>
      <Image src={"images/Logo.svg"} alt="logo" width={140} height={140} className="rounded-full absolute top-4" />
    </nav>
  );
}
