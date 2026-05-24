"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="flex flex-col md:flex-row justify-between md:items-center px-8 py-4 bg-white shadow-sm w-full sticky top-0 z-50">
            <div className="flex justify-between items-center w-full md:w-auto">
                {/* Mao ni akong title */}
                <div className="flex items-center gap-3">
                    {/* Replace logo.png with your actual logo filename in /public/Images/ */}
                    <img src="/Images/logo.jpg" alt="Logo" className="w-12 h-12 object-contain" />
                    <h1 className="font-bold text-xl text-black">Pamasoul Tackle Shop</h1>
                </div>

                {/* Burger Button - Only visible on mobile/celphone screen */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-black focus:outline-none p-1"
                >
                    {isOpen ? (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    )}
                </button>
            </div>

            {/*Navbar nako */}
            <nav className={`${isOpen ? 'block' : 'hidden'} md:block mt-4 mr-10 md:mt-0`}>
                <ul className="flex flex-col md:flex-row gap-4 md:gap-8 font-bold text-black items-start md:items-center">
                    <li><Link href="/" className="hover:text-blue-900 transition-colors">Home</Link></li>
                    <li><Link href="/about" className="hover:text-blue-900 transition-colors">About Us</Link></li>
                    <li><Link href="/sell" className="hover:text-blue-900 transition-colors">Sell Product</Link></li>
                    <li><Link href="/contact" className="hover:text-blue-900 transition-colors">Contact Us</Link></li>
                    <li><Link href="/login" className="hover:text-blue-900 transition-colors">Login</Link></li>
                    <li><Link href="/signup" className="hover:text-blue-900 transition-colors">Sign Up</Link></li>

                </ul>
            </nav>
        </header>
    );
}