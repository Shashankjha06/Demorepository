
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
function Home(){

let option = ["hi-tech", "sumsung", "India"];



    return (

 <>
   <Navbar />
 <section>
  
   <div className='first-box'>
        <h1  className="Frst-title">
            World-class <br/> eCommerce growth <br/>
         <span id="fstt-title2">For everyone.</span> 
        </h1>
        <p className='FrstP'>Most agencies
               sell services. We built a system 
               that actually runs <br/> growth. </p>
            {/* <span className='frstP'> <br/> growth.</span> */}

           <button className='fst-buttn'>
            Scale my Brand
           </button>
   </div>
  </section>
      
<section className="sec-main2">
  <div className="sec-main2-left">
    <h1 className="scnd-title">
      Here’s the reality <br />
      <span className="scnd-title2">
        98% of brands quietly <br />
        struggle with.
      </span>
    </h1>

    <p className="scnd-prgh1">
      Most D2C founders aren’t failing, the system
      <br />
      around them is.
    </p>

    <div className="analytics-card">
      <h3>Store Analytics</h3>
      <small>LAST 30 DAYS</small>

      <div className="cart-box">
        <small>CART ABANDONED</small>
        <h2>74.2%</h2>
      </div>

      <div className="analytics-info">
        <small>CONVERSION RATE</small>
        <h1>0.85%</h1>
        <small>Target: 2.5%</small>
      </div>

      <div className="analytics-bottom">
        <div>
          <small>AD SPEND</small>
          <h3>$124</h3>
        </div>
        <div>
          <small>NET MARGIN</small>
          <h3>-2.4%</h3>
        </div>
      </div>

      <div className="traffic-box">
        TRAFFIC RETURN
        <h3>Unprofitable</h3>
      </div>
    </div>
  </div>

  <div className="sec-main2-right">
    <ul className="reality-list">
      <li>You spend on ads, but returns never compound.</li>
      <li>Traffic comes in, but conversion stays stuck.</li>
      <li>Social looks active, revenue stays flat.</li>
      <li>You hire agencies, but nothing meaningfully changes.</li>
      <li>Growth feels expensive, slow, and unpredictable.</li>
      <li>Offline trust exists, but online systems fail to scale it.</li>
    </ul>

    <div className="reality-footer">
      <span>●</span>
      YOU'RE NOT ALONE. THIS IS THE DEFAULT REALITY.
    </div>
  </div>
</section>


{/* third section */}


<section className="growth-section">

  <div className="growth-heading">
    <span className="growth-label">THE REALITY</span>

    <h1>
      Marketplace growth is not linear.
      <br />
      <span>It’s layered.</span>
    </h1>
  </div>

  <div className="growth-container">

    <div className="growth-line"></div>

    <div className="growth-grid">

      <div className="growth-item">
        <div className="growth-icon">
          <i className="fa-solid fa-magnifying-glass"></i>
           <FileText  size={20} />
          <span className="number">1</span>
        </div>

        <h3>Visibility & Ranking</h3>
        <p>
          Growth starts with being seen. We
          optimize for category ranking and
          delivery speed.
        </p>
      </div>

      <div className="growth-item">
        <div className="growth-icon">
          <i className="fa-solid fa-arrow-pointer"></i>
          <Search size={20} />
          <span className="number">2</span>
        </div>

        <h3>Clicks & Discovery</h3>
        <p>
          Turning impressions into interest
          through high-impact imagery and
          optimized titles.
        </p>
      </div>

      <div className="growth-item">
        <div className="growth-icon">
          <i className="fa-solid fa-cart-shopping"></i>
          <Truck size={20} />
          <span className="number">3</span>
        </div>

        <h3>Conversion & Trust</h3>
        <p>
          Building confidence through A+
          content, review systems, and
          brand storytelling.
        </p>
      </div>

      <div className="growth-item">
        <div className="growth-icon">
          <i className="fa-solid fa-arrow-trend-up"></i>
           <TrendingUp size={20} />
          <span className="number">4</span>
        </div>

        <h3>Scale & Systems</h3>
        <p>
          Sustainable growth through
          budget optimization and
          structured operational systems.
        </p>
      </div>

    </div>

  </div>

  <div className="growth-button">
    <button>Get Early Access</button>
  </div>

</section>


{/* Fourth sectionnnnnnn */}
<section className="funnel-section">

  <div className="funnel-heading">
    <span>THE FUNNEL</span>

    <h1>
      How growth actually
      <br />
      <span>happens.</span>
    </h1>
  </div>

  <div className="funnel-container">

    <div className="funnel-line"></div>

    <div className="funnel-grid">

      {/* Stage 1 */}

      <div className="funnel-item">
        <div className="funnel-icon">
          <i className="fa-solid fa-bullseye"></i>
          <CalendarDays size={20}/>
          <span>1</span>
        </div>

        <small>STAGE 01 — TOP FUNNEL</small>

        <h3>Increase CTR from search</h3>

        <p>
          Main image optimization, variant visibility,
          and keyword alignment to drive traffic.
        </p>
      </div>

      {/* Stage 2 */}

      <div className="funnel-item">
        <div className="funnel-icon">
          <i className="fa-solid fa-bolt"></i>
          <Zap size={20}/>
          <span>2</span>
        </div>

        <small>STAGE 02 — MID FUNNEL</small>

        <h3>Turn clicks into purchases</h3>

        <p>
          A+ content, reviews, and trust signals to
          maximize conversion on listing pages.
        </p>
      </div>

      {/* Stage 3 */}

      <div className="funnel-item">
        <div className="funnel-icon">
          <i className="fa-solid fa-arrows-rotate"></i>
          <ExternalLink size={20}/>
          <span>3</span>
        </div>

        <small>STAGE 03 — BOTTOM FUNNEL</small>

        <h3>Drive repeat & LTV</h3>

        <p>
          Retargeting, subscription systems, and
          engagement to improve lifetime value.
        </p>
      </div>

    </div>
  </div>

</section>
       {/* <Component/> */}       
       <Framework/>
       <Practice/>
       <Masterclass/>
       <GrowthStages/>
        </>
    );
}
export default Home;