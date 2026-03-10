"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import localFont from "next/font/local";

const poppins = localFont({
  src: "../fonts/Poppins-ExtraBoldItalic.ttf",
  variable: "--font-poppins",
});

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
     <nav className="bg-amber-950 text-white px-4 h-[60px] flex items-center justify-between relative z-50">

       <Link href="/" className={`font-bold text-2xl md:text-3xl ${poppins.className}`}>
        BitLinks
      </Link>

       <button
        className="md:hidden text-3xl"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? '✕' : '☰'} 
      </button>

       <ul
        className={`${
          menuOpen ? "flex" : "hidden"
        } flex-col absolute top-[60px] left-0 w-full bg-amber-950 
        /* Added z-50 to ensure it floats OVER the content below */
        /* Added shadow-xl to give it depth so it doesn't blend into the page */
        md:static md:flex md:flex-row md:w-auto items-center gap-6 py-6 md:py-0 z-50 shadow-xl md:shadow-none`}
      >

        <li className="w-full text-center md:w-auto">
          <Link className="hover:text-amber-200 font-semibold block" href="/">
            HOME
          </Link>
        </li>

        

       

        <li className="w-full text-center md:w-auto">
          <Link className="hover:text-amber-200 font-semibold block" href="/about">
            ABOUT
          </Link>
        </li>

        <li className="w-full text-center md:w-auto">
          <Link
            className="bg-amber-50 text-amber-900 px-3 py-1 rounded-lg font-semibold inline-block"
           href="/shorten"
          >
            Try Now
          </Link>
        </li>

        <li className="w-full flex justify-center md:w-auto">
          <Link href="/github">
            <Image
              src="/git_logo.png"
              alt="Logo"
              width={35}
              height={35}
              className="invert"  
            />
          </Link>
        </li>

      </ul>
    </nav>
  )
}

export default Navbar