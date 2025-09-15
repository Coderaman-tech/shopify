import React from "react";
import { Button } from "../ui/button";
import Image from "next/image";
import hero from "../../../public/images/hero.png"
function Hero() {
  return (
    <div className="w-full h-[calc(100vh-12vh)] flex justify-center flex-col">
      <div className="w-4/5 mx-auto grid items-center grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h1 className="text-xl sm:text-1xl md:text-2xl lg:text-3xl xl:text-4xl text-black font-bold uppercase">
            hurray sale sale <span className="text-rose-600">Special{" "}</span>Offer up to{" "}
            <span className="text-orange-500">60%</span>off
          </h1>
          <p className="text-sm md:text-base lg:text-lg text-black text-opacity-70 mt-4">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Autem
            laborum officia commodi tempore dicta. Voluptatem quae, velit
            repudiandae commodi nam aspernatur quos quidem, odio illum, suscipit
            et quo vitae. Quisquam!
          </p>
          <div className="flex mt-6 items-center space-x-4">
            <Button size={"lg"} className="bg-blue-700">Shop Now</Button>
            <Button size={"lg"}>Explore Now</Button>
          </div>
        </div>
        <div className="hidden lg:block">
            <Image src={hero} alt="hero" width={600} height={600} className="lg:h-[50%] lg:w-[50%] xl:w-[80%] xl:h-[80%] "/>
        </div>
      </div>
    </div>
  );
}

export default Hero;
