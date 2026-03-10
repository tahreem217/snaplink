import Image from "next/image";

import localFont from "next/font/local";
 import Link from "next/link";
const poppins = localFont({
  src:"./fonts/Poppins-ExtraBoldItalic.ttf",

  variable: "--font-poppins",
  
});

export default function Home() {
  return (
    <>
   
    <main>
      <section className="grid md:grid-cols-2 grid-rows-2  bg-amber-50  h-screen  ">
      <div className="  bg-amber-50 flex flex-col gap-2  h-[50vh] justify-center items-center text-center  ">
        <h1 className={`font-bold  md:text-3xl  text-2xl text-amber-950 ${poppins.className} `}>The best Url shortener in the market</h1>
        <p>The most straight forward url shortener in the world</p>
        <div className="flex gap-4 my-3">
      <Link href="/shorten" className="bg-amber-800 rounded-xl px-4 py-2  text-white font-semibold">Try now</Link>
      <Link href="/github" className="bg-amber-800 rounded-xl  px-4 py-2 text-white font-semibold">Github</Link>
      </div>
      </div>
      <div className="  bg-amber-50 md:h-[50vh] mb-[20px] h-[40vh] relative " >
        <Image  className="mix-blend-darken" src="/office.avif"   
              alt="Logo"
              fill={true} /> 
      </div>
      <footer className="py-10 w-screen  fixed bottom-0 text-center text-amber-700  text-sm">
        &copy; {new Date().getFullYear()} BitLinks. Made for the curious.
      </footer>
      </section>
    </main>
    </>
  );
}
