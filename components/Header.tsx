"use client"


import Link from 'next/link'
import { cn } from "@/lib/utils";
import { usePathname } from 'next/navigation';
import Image from 'next/image';
const Header = () => {
    const pathname = usePathname();
  return (
    
<header className= "my-10 flex items-center justify-between gap-5">
  <Link href="/">
  <div className="flex items-center gap-2">
    <Image src='/icons/logo.svg' alt="Logo" width={40} height={40} />
    <p>Indexly</p>
  </div>
 </Link>
  <ul className= "flex flex-row item-center gap-8">
     <li > 
        <Link className= {cn("text-base cursor-pointer capitalize" ,  pathname === "/library" ? "text-light-200" : "text-light-400")} href="/library">Library</Link> </li>


  </ul>

</header>

  )
}

export default Header
