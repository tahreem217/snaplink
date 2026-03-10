import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import localFont from "next/font/local";

const poppins = localFont({
  src: "../fonts/Poppins-ExtraBoldItalic.ttf",
  variable: "--font-poppins",
});

const About = () => {
  return (
    <div className="bg-amber-50 min-h-screen">
     
      <section className="bg-amber-950 text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className={`${poppins.className} text-5xl md:text-7xl mb-6 text-amber-200 tracking-tight`}>
            More Than Just A Link.
          </h1>
          <p className="text-lg md:text-xl text-amber-100 max-w-2xl mx-auto leading-relaxed">
            BitLinks was built for the modern web—where long, messy URLs don't belong. 
            We turn your digital clutter into clean, trackable, and powerful shortcuts.
          </p>
        </div>
      </section>

      
      <section className="max-w-6xl mx-auto py-20 px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="relative group">
         
          <div className="absolute -inset-4 bg-amber-200 rounded-2xl rotate-3 group-hover:rotate-1 transition duration-300 -z-10"></div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-amber-100">
            <h2 className={`${poppins.className} text-3xl text-amber-950 mb-4`}>
              Our Mission
            </h2>
            <p className="text-amber-900/80 leading-7 mb-6 text-lg">
              In a world of information overload, simplicity is a superpower. BitLinks 
              provides a seamless way to share content, grow your brand, and analyze 
              your audience without the complexity of traditional enterprise tools.
            </p>
            <div className="flex gap-4">
               <div className="h-1 w-12 bg-amber-600 rounded-full"></div>
               <div className="h-1 w-4 bg-amber-400 rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="flex gap-6">
            <div className="bg-amber-950 text-amber-50 w-12 h-12 flex items-center justify-center rounded-lg shrink-0 font-bold text-xl">1</div>
            <div>
              <h3 className="font-bold text-xl text-amber-950">Fast as Lightning</h3>
              <p className="text-amber-900/70">Redirection happens in milliseconds. Your users won't even notice we're there.</p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="bg-amber-600 text-amber-50 w-12 h-12 flex items-center justify-center rounded-lg shrink-0 font-bold text-xl">2</div>
            <div>
              <h3 className="font-bold text-xl text-amber-950">Privacy Focused</h3>
              <p className="text-amber-900/70">We don't sell your data. We provide the analytics, you keep the control.</p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="bg-amber-200 text-amber-950 w-12 h-12 flex items-center justify-center rounded-lg shrink-0 font-bold text-xl">3</div>
            <div>
              <h3 className="font-bold text-xl text-amber-950">Free Forever</h3>
              <p className="text-amber-900/70">Our core shortening service will always be free for individual creators.</p>
            </div>
          </div>
        </div>
      </section>

     
      <section className="bg-amber-100 py-16 px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-10 text-center shadow-lg border border-amber-200">
          <h2 className={`${poppins.className} text-3xl text-amber-950 mb-6 uppercase tracking-wider`}>
            Ready to shorten?
          </h2>
          <Link 
            href="/generate" 
            className="inline-block bg-amber-950 text-amber-50 px-8 py-4 rounded-full font-bold text-lg hover:bg-amber-900 hover:scale-105 transition active:scale-95 shadow-md"
          >
            Create Your BitLink Now
          </Link>
        </div>
      </section>

     
      <footer className="py-10 text-center text-amber-900/50 text-sm">
        &copy; {new Date().getFullYear()} BitLinks. Made for the curious.
      </footer>
    </div>
  )
}

export default About