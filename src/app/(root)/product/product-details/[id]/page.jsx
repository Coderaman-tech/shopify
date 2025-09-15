import React from "react";
import {
  getProductByCategory,
  getSingleProduct,
} from "../../../../../../request/request";
import Image from "next/image";
import AddToCart from "./add-cart";
import ProductCard from "@/components/Home/ProductCard";

async function ProductDetails({ params }) {
  const id = params.id;
  const singleProduct = await getSingleProduct(id);
  const relatedProduct = await getProductByCategory(singleProduct.category);
  return (
    <div className="mt-20">
      <div className="w-4/5 mx-auto grid grid-cols-1 lg:grid-cols-7 items-center gap-4">
        <div className="col-span-3 mb-6 lg:mb-0">
          <Image
            src={singleProduct.image}
            alt={singleProduct.title}
            width={400}
            height={400}
          />
        </div>
        <div className="col-span-4">
          <h1 className="lg:text-3xl text-2xl font-bold text-black">
            {singleProduct.title}
          </h1>

          <span className="w-1/4 h-[1.6px] bg-gray-400 rounded-lg block mt-4 opacity-20 mb-4"></span>
          <h1 className="lg:text-6xl text-3xl md:text-4xl text-blue-950 font-bold">
            ${singleProduct?.price.toFixed(2)}
          </h1>
          <p className="mt-4 text-base text-black opacity-70">{singleProduct?.description}</p>
          <p className="mt-4 text-sm text-black text-opacity-70 font-semibold uppercase">Category : {singleProduct?.category}</p>
          <p className="mt-2 text-sm text-black text-opacity-70 font-semibold ">Tag : Shop,Now</p>
          <AddToCart product={singleProduct}/>
        </div>
      </div>
      <div className="w-4/5 mt-16 mx-auto">
            <h1 className="text-2xl text-black font-semibold">Related Product</h1>
            <div className="mt-16 grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12">
                {relatedProduct.map((product)=>{
                    return <ProductCard key={product.id} product={product}/>
                })}
            </div>
      </div>
    </div>
  );
}

export default ProductDetails;
