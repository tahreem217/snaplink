"use client"
import React,{useState} from 'react'
import Link from 'next/link';

const page = () => {
    const [shortUrl,setShortUrl]=useState("");
    const [ url,setUrl]=useState("");
    const [ Generate,setGenerate]=useState("");

    const handleOnChange = (e) => {
      const { name, value } = e.target
    
      if (name === "url") {
        setUrl(value)
      }
    
      if (name === "shortUrl") {
        setShortUrl(value)
      }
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
    { setUrl("");
     setShortUrl("");
     if(result.success )
     {
     setGenerate(`${process.env.NEXT_PUBLIC_HOST}/${shortUrl}`)
     }
      console.log(result)
        alert(result.message)
    })

  .catch((error) => console.error(error));
    }
    
  return (
    <div className='bg-amber-50 w-screen h-screen flex justify-center items-center'>
        <div className='h-[60vh] bg-amber-900/90 backdrop-blur-md
  flex flex-col items-center p-7 gap-4 w-[40vw] rounded-xl
  shadow-[0_40px_80px_-10px_rgba(0,0,0,0.6)]
  transform translate-y-2 rotate-x-6
  transition-all duration-300
  border border-white/20'>
      <h1 className='font-bold text-4xl my-7 text-white'>Generate your short URLS</h1>
      <div className='flex flex-col gap-6 w-full justify-center items-center '>
        <input   name="url" value={url} type="text" placeholder="Enter your URL" className='focus:outline-amber-900 p-2 bg-white rounded-lg  w-[90%]' onChange={handleOnChange}/>
        <input   name="shortUrl" value={shortUrl } type="text" placeholder="Enter your preffered URL"className='focus:outline-amber-900 p-2 bg-white rounded-lg  w-[90%]' onChange={handleOnChange}/>
         <button onClick={generate} className='my-4  shadow-[0_40px_80px_-10px_rgba(0,0,0,0.6)] backdrop-blur-md
  transform translate-y-1 rotate-x-2
  transition-all duration-300 bg-amber-600 text-white py-2 px-4 w-fit   rounded-xl'>Generate</button>
        
      </div>
      {Generate && <>
       <span className='font-bold text-2xl text-white'>Your Link:</span> <code><Link className='text-white underline' href={Generate} target="_blank"> {Generate}</Link>
        </code>
        
        </>
}
      </div>
      
    </div>
  )
}

export default page
