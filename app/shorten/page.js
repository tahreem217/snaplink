"use client"
import React,{useState} from 'react'
import Link from 'next/link';

const page = () => {
    const [shortUrl,setShortUrl]=useState("");
    const [ url,setUrl]=useState("");
    const [ Generate,setGenerate]=useState("");

    const handleOnChange = (e) => {
      const { name, value } = e.target
      if (name === "url") setUrl(value)
      if (name === "shortUrl") setShortUrl(value)
    }

    const generate=()=>{
      const myHeaders = new Headers();
      myHeaders.append("Content-Type", "application/json");

      const raw = JSON.stringify({
        "url": url,
        "shortUrl": shortUrl
      });

      const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow"
      };

      fetch( "/api/generate", requestOptions)
        .then((response) => response.json())
        .then((result) => 
          { 
           if(result.success) {
             setGenerate(`${process.env.NEXT_PUBLIC_HOST}/${shortUrl}`)
           }
           setUrl("");
           setShortUrl("");
           console.log(result)
           alert(result.message)
          })
        .catch((error) => console.error(error));
    }
    
  return (
    <div className='bg-amber-50 min-h-screen w-full flex justify-center items-center p-4'>
       
        <div className='min-h-[60vh] bg-amber-900/90 backdrop-blur-md
          flex flex-col items-center p-6 md:p-10 gap-4 w-full max-w-[500px] lg:max-w-none lg:w-[40vw] rounded-xl
          shadow-[0_40px_80px_-10px_rgba(0,0,0,0.6)]
          transform translate-y-2 rotate-x-6
          transition-all duration-300
          border border-white/20'>
      
     
      <h1 className='font-bold text-2xl md:text-4xl my-7 text-white text-center'>Generate your short URLS</h1>
      
      <div className='flex flex-col gap-6 w-full justify-center items-center'>
        <input name="url" value={url} type="text" placeholder="Enter your URL" className='focus:outline-amber-900 p-2 bg-white rounded-lg w-full md:w-[90%]' onChange={handleOnChange}/>
        <input name="shortUrl" value={shortUrl} type="text" placeholder="Enter your preffered URL" className='focus:outline-amber-900 p-2 bg-white rounded-lg w-full md:w-[90%]' onChange={handleOnChange}/>
        
        <button onClick={generate} className='my-4 shadow-[0_40px_80px_-10px_rgba(0,0,0,0.6)] backdrop-blur-md
          transform translate-y-1 rotate-x-2
          transition-all duration-300 bg-amber-600 text-white py-2 px-6 w-fit rounded-xl active:scale-95'>
          Generate
        </button>
      </div>

      {Generate && (
        <div className='flex flex-col items-center gap-2 mt-4 w-full'>
          <span className='font-bold text-xl md:text-2xl text-white'>Your Link:</span> 
          <code className='w-full text-center overflow-hidden text-ellipsis'>
            <Link className='text-white underline break-all text-sm md:text-base' href={Generate} target="_blank"> 
              {Generate}
            </Link>
          </code>
        </div>
      )}
      </div>
    </div>
  )
}

export default page