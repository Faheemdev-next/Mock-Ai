"use client"
import React, { useState } from 'react'
import Navbar from './Navbar'
import { FileUpload } from './ui/file-upload'

const Create = () => {
  const [files, setFiles] = useState([]);
  const [value, setValue] = useState('');
  const handleFileUpload = (files) => {
    setFiles(files);
    console.log(files);
  };
  const [open, setOpen] = useState(false);

  const options = ["Profile", "Settings", "Logout"];
  return (
    <div className='w-full'>
      <Navbar/>
      <h1 className='text-bold text-2xl md:text-6xl text-white text-center pt-2'>
            CREATE MOCKUPS SEAMLESSLY
        </h1>
        <h2 className='text-bold text-2xl text-center'>
            Just Upload A design And Get High-Definition Mockups
        </h2>
        <div className='md:flex md:gap-10'>

      <div
      className="w-full md:w-[50vh] mt-3 max-w-4xl md:flex md:items-start md:ml-15 md:justify-between min-h-96 border border-dashed bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 rounded-lg">
      <FileUpload onChange={handleFileUpload} />
      
    </div>
    <div className='w-[70vh]  md:mt-30'>
      <input type="text" placeholder='Enter The Prompt' />
      <button className='primary-button mt-5'>Begin Craft</button>
      
 
      
      

    </div>
    <div className='bg-black mt-10 w-84 rounded-2xl gradient-border'>

      </div>
        </div>
   
    </div>
  )
}

export default Create