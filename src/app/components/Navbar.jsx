'use client'

import { Noto_Nastaliq_Urdu } from "next/font/google"
const urdu = Noto_Nastaliq_Urdu({ subsets: ["arabic"], weight: ["400", "700"] })
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Menu', href: '/menu' },
    { name: 'Contact', href: '/contact' },
]

export default function Navbar() {
    const pathname = usePathname()

    return (
        <nav className="bg-[#111] border-b border-[#222] px-6 py-4 flex items-center justify-between">

            {/* Logo */}
   <Link href="/" className="text-xl font-bold tracking-[0.1em]">
  <span className="text-white">DASTAR</span><span className="text-[#ff6b35]">KHAN</span>
</Link>

            {/* Links + Button */}
            <div className="flex items-center gap-6">

                {links.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className={`text-sm transition-colors duration-200 ${pathname === link.href
                            ? 'text-white font-medium'
                            : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        {link.name}
                    </Link>
                ))}

                {/* Order Now Button */}
                <Link
                    href="/contact"
                    className="bg-[#ff6b35] hover:bg-[#e55a25] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors duration-200"
                >
                    Order Now
                </Link>

            </div>
        </nav>
    )
}