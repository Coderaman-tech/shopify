import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import logo from '../../../public/images/logo.png'
import Cart from '../Helper/Cart';
function Navbar() {
  return (
    <div className='h-[12vh] sticky top-0 z-[1] bg-white shadow-md'>
        <div className='flex items-center justify-between w-[95%] md:w-4/5 mx-auto h-full'>
        <Link href="/">
            <Image src={logo} alt='logo' width={65} height={65}/>
        </Link>

        <div className='flex items-center space-x-6'>
            <Cart/>
            </div>
        </div>
    </div>
  )
}

export default Navbar