import Link from 'next/link'
import React from 'react'

const Navbar = () => {
    const links = [{
        link:'/',
        title:'Home'
    },{
        link:'/pricing',
        title:'Pricing'
    },{
        link:'/about',
        title:'About'
    }]
  return (
    <div className='w-[100vw] md:w-[50vw] my-6 p-2 mx-auto resume-nav rounded-2xl text-black flex items-center justify-around '>
        
    {links.map((link)=>(
        <div className='flex items-center justify-between' key={link.link}>
<Link href={link.link}>
{link.title}
</Link>
        </div>
    ))}
   
        </div>
  )
}

export default Navbar