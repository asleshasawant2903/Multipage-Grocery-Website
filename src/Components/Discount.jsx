import React from 'react'
import freshFruits from '../assets/fresh-fruits.png';

const Discount = () => {
  return (
    <>
      <div className='mt-20'>

        <div data-aos="fade-left"
          className='bg-zinc-200 rounded-xl flex items-center justify-between px-10 py-14 bg-no-repeat bg-contain bg-right'
          style={{
            backgroundImage: `url(${freshFruits})`,
          }}
        >
          {/* text side */}
   <div className='flex' >
    <div>
<h1 className='md:text-9xl text-3xl font-bold text-orange-500 hover:bg-orange-600  transform md:-rotate-90 md:mt-[100px] mt-[55px]'>20%</h1>
    </div>

    <div className='w-[650px] ml-[-60px]'>
<h1 className='md:text-7xl text-5xl font-bold'>First Oder Discount</h1>
<p className='md:text-2xl text-1xl text-zinc-500 md:mt-5 mt-[50px]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit recusandae enim debitis excepturi numquam autem voluptatum, tempora facere, sunt molestias, quisquam quas?

</p>
<button className='bg-orange-500  hover:bg-orange-600  md:px-8 md:py-3 py-2 px-6 md:mt-9 mt-3 rounded-full text-1xl text-white font-bold'>Oder Now</button>
    </div>
   </div>


        </div>

      </div>
    </>
  )
}

export default Discount;
