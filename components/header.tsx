// Header Component

import Image from "next/image";
import Link from "next/link";

export default function Header(){
    return(
        <header className="flex items-center justify-between border-b px-4 h-15 bg-amber-50">
            <Link href="/" className="">
            <Image src="/next.svg" alt="" width={89} height={18} priority/>
            </Link>

            <nav className="flex items-center gap-4">
                <Link href="/" className="hover:text-red-600 text-black" >
                    Home
                </Link>
                <Link href="/posts" className="hover:text-red-600 text-black">
                Posts
                </Link>
            </nav>
        </header>
    )
}