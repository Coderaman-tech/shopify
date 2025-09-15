'use client'
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'
import { Button } from '../ui/button';
import { ShoppingBag } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '@/store/cartSlice';

function ProductCard({product}) {
    const num=Math.round(product.rating.rate);
    const dispatch=useDispatch();
    // const items=useSelector((state)=>state.cart.items)
    // console.log(items)
    const addToCartHandler=(product)=>{
        dispatch(addItem(product));
    }
  return (
    <div className='p-4'>
        <div className='w-[200px] h-[150px]'>
            <Image src={product.image} alt={product.title} width={100} height={100} className='w-[80%] h-[80%] object-contain '/>
        </div>
        <p className='mt-5 text-xs capitalize text-gray-600'>{product.category}</p>
        <Link href={`
            product/product-details/${product.id}`}>
            <h1 className='text-lg cursor-pointer hover:text-blue-900 transition-all hover:underline sm:w-full sm:truncate mt-2 text-black font-semibold'>{product.title}</h1>
        </Link>
        <div className='flex mt-2 items-center space-x-2'>
            <p className='text-black text-base line-through font-semibold opacity-50'>{`$${(product.price+10).toFixed(2)}`}</p>
            <p className='text-black text-lg font-bold opacity-80'>${product.price}</p>
        </div>
        <div className='mt-4 flex items-center space-x-2'>
            <Button  onClick={()=>{addToCartHandler(product)}} size={"icon"}><ShoppingBag size={18}/></Button>
        </div>
    </div>
  )
}   

export default ProductCard