"use client"
import { Button } from '@/components/ui/button'
import React from 'react'
import { useDispatch } from 'react-redux';
import { addItem } from '@/store/cartSlice';

function AddToCart({product}) {
  const dispatch=useDispatch();
  const addCartHandler=(product)=>dispatch(addItem(product));
  return (
    <Button className='mt-6' onClick={()=>{addCartHandler(product)}}>Add to Cart</Button>
  )
}

export default AddToCart