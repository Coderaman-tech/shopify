"use client";
import { ShoppingBagIcon } from 'lucide-react'
import React from 'react'
import { useSelector } from 'react-redux';
import { Sheet, SheetContent, SheetTrigger,SheetHeader,SheetDescription,SheetTitle } from '../ui/sheet';
import CartSidebar from './CartSidebar';

function Cart() {
  const items=useSelector((state)=>state.cart.items)
  const totalQuantity=items.reduce((total,item)=>total+item.quantity,0);
  return (
    <Sheet>
      <SheetTrigger>
    <div className='relative'>
        <span className='absolute -top-3 -right-2 w-6 h-6 bg-red-500 text-center flex items-center justify-center flex-col text-xs text-white rounded-full'>
          {totalQuantity}
        </span>
        <ShoppingBagIcon cursor={"pointer"} size={26}/>
    </div>
    </SheetTrigger>
    <SheetContent className="overflow-auto h-full">
    <SheetHeader className="sr-only">
      <SheetTitle>Title for Sheet</SheetTitle>
      <SheetDescription>
       Using Sheet UI from ShadeCdn
      </SheetDescription>
    </SheetHeader>
      <CartSidebar items={items}/>
    </SheetContent>
    </Sheet>
  );
}

export default Cart