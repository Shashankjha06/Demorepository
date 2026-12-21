import { useState } from 'react';
import {
  FileText, Search, Truck, TrendingUp,
  CalendarDays, Zap, ExternalLink
} from 'lucide-react';
import Component from './Component';
import Framework from './Framework';
import Masterclass from './Masterclass';
import GrowthStages from './GrowthStages';
import Practice from "./Practice";
import Navbar from './Navbar';
import './Home.css'
import KpiOwnership from './KpiOwnership';
import Footer from './Footer';
import Practice1 from './Practice1';
function Home(){

let option = ["hi-tech", "sumsung", "India"];



    return (

 <>
   <Navbar />

 {/* ================= FIRST SECTION ================= */}
 <section>

   <div className='bg-[rgb(250,247,244)] px-4 pb-14'>
        <h1 className="text-black text-center font-extrabold leading-none text-[38px] min-[450px]:text-5xl md:text-6xl lg:text-[70px] pt-14 md:pt-20">
            World-class <br/> eCommerce growth <br/>
         <span id="fstt-title2" className="text-red-600 font-extrabold tracking-[2px] leading-none">For everyone.</span> 
        </h1>
        <p className='font-normal text-base md:text-2xl text-black text-center leading-snug md:leading-tight mt-5 pb-[45px]'>Most agencies
               sell services. We built a system 
               that actually runs <br className="hidden md:block" /> growth. </p>
            {/* <span className='frstP'> <br/> growth.</span> */}

           <button id="fst-button" className='flex justify-center items-center w-[200px] h-[55px] mx-auto bg-[#d94b3d] text-white rounded-[15px] text-base font-semibold cursor-pointer transition duration-300 hover:bg-[#a92925] hover:-translate-y-[3px]'>
            Scale my Brand
           </button>
   </div>
  </section>

{/* ================= SECOND SECTION ================= */}
<section className="bg-[rgb(255,246,245)] w-full min-h-[610px] px-[7%] py-[45px] md:px-[11%] md:py-[60px] box-border flex flex-col md:flex-row justify-between items-start md:items-center gap-9 md:gap-[70px] overflow-hidden">
  <div className="w-full md:w-1/2 relative">
    <h1 className="text-[28px] md:text-[42px] leading-[1.12] text-[#171b2b] font-bold text-left m-0">
      Here’s the reality <br />
      <span className="text-[#c94b40]">
        98% of brands quietly <br />
        struggle with.
      </span>
    </h1>

    <p className="text-sm leading-normal text-[#39343a] mt-[10px] text-left">
      Most D2C founders aren’t failing, the system
      <br />
      around them is.
    </p>

    <div className="w-[285px] min-h-[245px] bg-white rounded-[15px] p-[15px] mt-[10px] ml-[15px] mb-5 md:ml-0 md:mb-0 relative shadow-[0_12px_35px_rgba(190,110,100,0.12)] -rotate-2 box-border">
      <h3 className="text-[15px] font-bold mt-0 mb-[5px] text-[#202536]">Store Analytics</h3>
      <small className="text-[9px] text-[#888895]">LAST 30 DAYS</small>

      <div className="absolute top-5 -right-[35px] bg-white p-3 rounded-xl shadow-[0_5px_15px_#00000015] rotate-[7deg] transition duration-300 hover:rotate-0">
        <small className="text-[9px] text-[#888895]">CART ABANDONED</small>
        <h2 className="text-[22px] font-bold mt-[5px] mb-0">74.2%</h2>
      </div>

      <div className="border-b border-[#eee] py-5">
        <small className="text-[9px] text-[#888895]">CONVERSION RATE</small>
        <h1 className="text-[30px] font-bold my-[5px]">0.85%</h1>
        <small className="text-[9px] text-[#888895]">Target: 2.5%</small>
      </div>

      <div className="flex gap-3 mt-3">
        <div className="bg-[#fafafa] p-3 flex-1">
          <small className="text-[9px] text-[#888895]">AD SPEND</small>
          <h3 className="text-[15px] font-bold mt-[5px] mb-[5px] text-[#202536]">$124</h3>
        </div>
        <div className="bg-[#fafafa] p-3 flex-1">
          <small className="text-[9px] text-[#888895]">NET MARGIN</small>
          <h3 className="text-[15px] font-bold mt-[5px] mb-[5px] text-[#202536]">-2.4%</h3>
        </div>
      </div>

      <div id="box-01" className="absolute bottom-[35px] -left-5 bg-[#c9473b] text-white p-[13px] rounded-[10px] text-[10px] -rotate-[5deg] shadow-[0_5px_15px_#00000020] animate-[moveBox_8s_infinite] hover:[animation-direction:alternate-reverse]">
        TRAFFIC RETURN
        <h3 className="text-[15px] font-bold text-white mt-[5px] mb-[5px]">Unprofitable</h3>
      </div>
    </div>
  </div>

  <div className="w-full md:w-1/2 pt-[15px]">
    <ul className="list-none p-0 m-0">
      <li className="relative pl-[42px] mb-6 text-[13px] md:text-sm leading-normal text-[#171b2b] before:content-['×'] before:absolute before:left-0 before:top-0 before:w-[17px] before:h-[17px] before:border before:border-[#cf5148] before:rounded-full before:text-[#cf5148] before:flex before:items-center before:justify-center before:text-[13px]">You spend on ads, but returns never compound.</li>
      <li className="relative pl-[42px] mb-6 text-[13px] md:text-sm leading-normal text-[#171b2b] before:content-['×'] before:absolute before:left-0 before:top-0 before:w-[17px] before:h-[17px] before:border before:border-[#cf5148] before:rounded-full before:text-[#cf5148] before:flex before:items-center before:justify-center before:text-[13px]">Traffic comes in, but conversion stays stuck.</li>
      <li className="relative pl-[42px] mb-6 text-[13px] md:text-sm leading-normal text-[#171b2b] before:content-['×'] before:absolute before:left-0 before:top-0 before:w-[17px] before:h-[17px] before:border before:border-[#cf5148] before:rounded-full before:text-[#cf5148] before:flex before:items-center before:justify-center before:text-[13px]">Social looks active, revenue stays flat.</li>
      <li className="relative pl-[42px] mb-6 text-[13px] md:text-sm leading-normal text-[#171b2b] before:content-['×'] before:absolute before:left-0 before:top-0 before:w-[17px] before:h-[17px] before:border before:border-[#cf5148] before:rounded-full before:text-[#cf5148] before:flex before:items-center before:justify-center before:text-[13px]">You hire agencies, but nothing meaningfully changes.</li>
      <li className="relative pl-[42px] mb-6 text-[13px] md:text-sm leading-normal text-[#171b2b] before:content-['×'] before:absolute before:left-0 before:top-0 before:w-[17px] before:h-[17px] before:border before:border-[#cf5148] before:rounded-full before:text-[#cf5148] before:flex before:items-center before:justify-center before:text-[13px]">Growth feels expensive, slow, and unpredictable.</li>
      <li className="relative pl-[42px] mb-6 text-[13px] md:text-sm leading-normal text-[#171b2b] before:content-['×'] before:absolute before:left-0 before:top-0 before:w-[17px] before:h-[17px] before:border before:border-[#cf5148] before:rounded-full before:text-[#cf5148] before:flex before:items-center before:justify-center before:text-[13px]">Offline trust exists, but online systems fail to scale it.</li>
    </ul>

    <div className="border-t border-[#eadfdd] pt-[25px] mt-[30px] text-[10px] font-bold text-[#c94b40]">
      <span className="mr-2 text-[15px]">●</span>
      YOU'RE NOT ALONE. THIS IS THE DEFAULT REALITY.
    </div>
  </div>
</section>


{/* ================= THIRD SECTION ================= */}


<section className="w-full min-h-[600px] bg-white px-[7%] py-[50px] md:px-[8%] md:py-[65px] box-border">

  <div className="text-center">
    <span className="text-[#b93e38] text-xs font-extrabold tracking-[4px]">THE REALITY</span>

    <h1 className="text-[25px] min-[451px]:text-[29px] md:text-[42px] leading-[1.15] font-extrabold text-[#171717] mt-[15px]">
      Marketplace growth is not linear.
      <br />
      <span className="text-[#bd3835]">It’s layered.</span>
    </h1>
  </div>

  <div className="max-w-[1180px] mx-auto mt-12 md:mt-[70px] relative">

    <div className="grid grid-cols-1 min-[451px]:grid-cols-2 lg:grid-cols-4 gap-[35px] min-[451px]:gap-x-5 min-[451px]:gap-y-10 lg:gap-[30px] relative">

      <div className="relative z-[1] bg-white">
        <div className="w-14 h-14 border border-[#dedede] rounded-2xl bg-white flex items-center justify-center relative text-[#bd3935] text-[21px] mb-[23px]">
          {/* <i className="fa-solid fa-magnifying-glass"></i> */}
           <FileText  size={20} />
          <span className="absolute -top-[10px] -right-[10px] w-6 h-6 rounded-full bg-[#bd3935] text-white text-xs font-bold flex items-center justify-center">1</span>
        </div>

        <h3 className="text-sm md:text-base font-bold text-[#252525] mb-[10px]">Visibility & Ranking</h3>
        <p className="text-[13px] md:text-sm leading-[1.6] text-[#666666] m-0">
          Growth starts with being seen. We
          optimize for category ranking and
          delivery speed.
        </p>
      </div>

      <div className="relative z-[1] bg-white">
        <div className="w-14 h-14 border border-[#dedede] rounded-2xl bg-white flex items-center justify-center relative text-[#bd3935] text-[21px] mb-[23px]">
          {/* <i className="fa-solid fa-arrow-pointer"></i> */}
          <Search size={20} />
          <span className="absolute -top-[10px] -right-[10px] w-6 h-6 rounded-full bg-[#bd3935] text-white text-xs font-bold flex items-center justify-center">2</span>
        </div>

        <h3 className="text-sm md:text-base font-bold text-[#252525] mb-[10px]">Clicks & Discovery</h3>
        <p className="text-[13px] md:text-sm leading-[1.6] text-[#666666] m-0">
          Turning impressions into interest
          through high-impact imagery and
          optimized titles.
        </p>
      </div>

      <div className="relative z-[1] bg-white">
        <div className="w-14 h-14 border border-[#dedede] rounded-2xl bg-white flex items-center justify-center relative text-[#bd3935] text-[21px] mb-[23px]">
          {/* <i className="fa-solid fa-cart-shopping"></i> */}
          <Truck size={20} />
          <span className="absolute -top-[10px] -right-[10px] w-6 h-6 rounded-full bg-[#bd3935] text-white text-xs font-bold flex items-center justify-center">3</span>
        </div>

        <h3 className="text-sm md:text-base font-bold text-[#252525] mb-[10px]">Conversion & Trust</h3>
        <p className="text-[13px] md:text-sm leading-[1.6] text-[#666666] m-0">
          Building confidence through A+
          content, review systems, and
          brand storytelling.
        </p>
      </div>

      <div className="relative z-[1] bg-white">
        <div className="w-14 h-14 border border-[#dedede] rounded-2xl bg-white flex items-center justify-center relative text-[#bd3935] text-[21px] mb-[23px]">
          {/* <i className="fa-solid fa-arrow-trend-up"></i> */}
           <TrendingUp size={20} />
          <span className="absolute -top-[10px] -right-[10px] w-6 h-6 rounded-full bg-[#bd3935] text-white text-xs font-bold flex items-center justify-center">4</span>
        </div>

        <h3 className="text-sm md:text-base font-bold text-[#252525] mb-[10px]">Scale & Systems</h3>
        <p className="text-[13px] md:text-sm leading-[1.6] text-[#666666] m-0">
          Sustainable growth through
          budget optimization and
          structured operational systems.
        </p>
      </div>

    </div>

  </div>

  <div className="text-center mt-[45px] md:mt-[65px]">
    <button id="fst-button" className="bg-[#c73530] text-white border-none py-[17px] px-[37px] rounded-xl text-[15px] font-bold cursor-pointer transition duration-300 hover:bg-[#a92925] hover:-translate-y-[3px]">Get Early Access</button>
  </div>

</section>


{/* ================= FOURTH SECTION ================= */}
<section className="w-full min-h-[550px] bg-[rgb(249,249,249)] px-[7%] py-[50px] md:px-[8%] md:py-[65px] box-border">

  <div className="text-center">
    <span className="text-[#bd3935] text-xs font-extrabold tracking-[4px]">THE FUNNEL</span>

    <h1 className="text-[#171717] text-[30px] md:text-[42px] font-extrabold leading-[1.15] mt-4">
      How growth actually
      <br />
      <span className="text-[#bd3935]">happens.</span>
    </h1>
  </div>

  <div className="max-w-[1185px] mx-auto mt-12 md:mt-[70px] relative">

    <div className="grid grid-cols-1 md:grid-cols-3 gap-[35px]">

      {/* Stage 1 */}

      <div className="relative z-[1] bg-[rgb(249,249,249)]">
        <div className="w-14 h-14 bg-white border border-[#dedede] rounded-2xl flex items-center justify-center relative text-[#bd3935] text-[22px] mb-[26px]">
          {/* <i className="fa-solid fa-bullseye"></i> */}
          <CalendarDays size={20}/>
          <span className="absolute -right-[10px] -top-[10px] w-6 h-6 bg-[#bd3935] text-white rounded-full text-xs font-bold flex items-center justify-center">1</span>
        </div>

        <small className="block text-[#bd3935] text-[10px] font-bold mb-[9px]">STAGE 01 — TOP FUNNEL</small>

        <h3 className="text-base md:text-[17px] font-bold text-[#222] mb-[10px]">Increase CTR from search</h3>

        <p className="text-[13px] md:text-sm leading-[1.6] text-[#666] m-0">
          Main image optimization, variant visibility,
          and keyword alignment to drive traffic.
        </p>
      </div>

      {/* Stage 2 */}

      <div className="relative z-[1] bg-[rgb(249,249,249)]">
        <div className="w-14 h-14 bg-white border border-[#dedede] rounded-2xl flex items-center justify-center relative text-[#bd3935] text-[22px] mb-[26px]">
          {/* <i className="fa-solid fa-bolt"></i> */}
          <Zap size={20}/>
          <span className="absolute -right-[10px] -top-[10px] w-6 h-6 bg-[#bd3935] text-white rounded-full text-xs font-bold flex items-center justify-center">2</span>
        </div>

        <small className="block text-[#bd3935] text-[10px] font-bold mb-[9px]">STAGE 02 — MID FUNNEL</small>

        <h3 className="text-base md:text-[17px] font-bold text-[#222] mb-[10px]">Turn clicks into purchases</h3>

        <p className="text-[13px] md:text-sm leading-[1.6] text-[#666] m-0">
          A+ content, reviews, and trust signals to
          maximize conversion on listing pages.
        </p>
      </div>

      {/* Stage 3 */}

      <div className="relative z-[1] bg-[rgb(249,249,249)]">
        <div className="w-14 h-14 bg-white border border-[#dedede] rounded-2xl flex items-center justify-center relative text-[#bd3935] text-[22px] mb-[26px]">
          {/* <i className="fa-solid fa-arrows-rotate"></i> */}
          <ExternalLink size={20}/>
          <span className="absolute -right-[10px] -top-[10px] w-6 h-6 bg-[#bd3935] text-white rounded-full text-xs font-bold flex items-center justify-center">3</span>
        </div>

        <small className="block text-[#bd3935] text-[10px] font-bold mb-[9px]">STAGE 03 — BOTTOM FUNNEL</small>

        <h3 className="text-base md:text-[17px] font-bold text-[#222] mb-[10px]">Drive repeat & LTV</h3>

        <p className="text-[13px] md:text-sm leading-[1.6] text-[#666] m-0">
          Retargeting, subscription systems, and
          engagement to improve lifetime value.
        </p>
      </div>

    </div>
  </div>

</section>
       {/* <Component/> */}       
       <Practice1/>
       <Practice/>
       <Masterclass/>
       <GrowthStages/>
       <KpiOwnership/>
       <Footer/>
       
        </>
    );
}
export default Home;