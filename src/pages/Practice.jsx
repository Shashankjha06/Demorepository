import "./Practice.css"
import { useState } from "react";
import * as Icon from "lucide-react";
export default function Practice(){
 
const[setActive, setActiveTab] = useState(0);
   const tabs = [
         
         {     
               tittle:"Listing",
              icon: Icon.FileText,
               discription:"A+ content, titles, images",
                
                main:[
                        
                      {
                        tittle:"TARGET OUTCOME", 
                        discription:"maximize conversion through visual and textual excellence." 
                      },
                ],

                content1:[
                       
                      {
                        tittle:"A+ Content Design",
                        discription:"Crafting immersive product stories that drive higher conversion rates.",
                        logic:"MODULE LOGIC",
                        icon: Icon.ChartSpline,
                      },
                     {
                        tittle:"Title Optimazation",
                        discription:"Crafting immersive product stories that drive higher conversion rates.",
                        logic:"MODULE LOGIC",
                        icon: Icon.ChartSpline,
                      },
                      {
                        tittle:"Image Stack Strategy",
                        discription:"Crafting immersive product stories that drive higher conversion rates.",
                        logic:"MODULE LOGIC",
                       icon: Icon.ChartSpline,
                      },
                      {
                        tittle:"Bullet Point Persuasion",
                        discription:"Crafting immersive product stories that drive higher conversion rates.",
                        logic:"MODULE LOGIC",
                        icon: Icon.MessageSquareShare,
                      },

                       
                ],
         },
     
        {     
               icon:Icon.Search,
               tittle:"Discovery",
               discription:"Search ranking, keyword positioning",

                main:[
                        
                      {
                        tittle:"TARGET OUTCOME", 
                        discription:"dominate search results and capture high-intent traffic" 
                      },
                ],

                content1:[
                      
                      {
                        tittle:"Platform intergation",
                        discription:"Seamless connection with Blinkit,Zepto, and instamart for rapid growth",
                        logic:"MODULE LOGIC",
                       icon: Icon.ChartSpline,
                      },
                     {
                        tittle:"Hyper-local Demand",
                        discription:"Analyzing neighborhood-level data to optimize local inventory levels.",
                        logic:"MODULE LOGIC",
                        icon: Icon.ChartSpline,
                      },
                      {
                        tittle:"Flash Sales",
                        discription:"High-Velocity promotions designed for the quick commerce shopping habit",
                        logic:"MODULE LOGIC",
                         icon: Icon.ChartSpline,
                      },
                      {
                        tittle:"Rapid Restocking",
                        discription:"Agile supply chain systems to keep up with high-frequency demand cycles",
                        logic:"MODULE LOGIC",
                       icon: Icon.ChartSpline,
                      },
                ],
         },
          {     
               tittle:"Operation",
               icon:Icon.Van,
               discription:"Warehouse placement delivery speed",

                main:[
                        
                      {
                        tittle:"TARGET OUTCOME", 
                        discription:"ensure seamless fulfillment and lightning-fast delivery." 
                      },
                ],

                content1:[
                     
                      {
                        tittle:"Warehouse Placement",
                        discription:"Strategic inventory distribution to minimize shipping times and costs",
                        logic:"MODULE LOGIC",
                       icon: Icon.ChartSpline,
                      },
                     {
                        tittle:"Delivery Speed Optimization",
                        discription:"Crafting immersive product stories that drive higher conversion rates.",
                        logic:"MODULE LOGIC",
                        icon: Icon.ChartSpline,
                      },
                      {
                        tittle:"Inventory Health ",
                        discription:"Real-time monitoring to prevent stockouts and manage againg inventory.",
                        logic:"MODULE LOGIC",
                         icon: Icon.ChartSpline,
                      },
                      {
                        tittle:"Competitor Conquest",
                        discription:"Crafting immersive product stories that drive higher conversion rates.",
                        logic:"MODULE LOGIC",
                       icon: Icon.ChartSpline,
                      },
                ],
         },
         {     
               tittle:"Budget",
               icon:Icon.Van,
               discription:"Ad allocation, campaign structure",


                main:[
                        
                      {
                        tittle:"TARGET OUTCOME", 
                        discription:"deploy capital with surgical precision for maximum ROAS." 
                      },
                ],

                content1:[
                     
                      {
                        tittle:"Ad Allocation",
                        discription:"Dynamic budget shifting to the highest-performing campaigns and products",
                        logic:"MODULE LOGIC",
                       icon: Icon.ChartSpline,
                      },
                     {
                        tittle:"Campaign Structure",
                        discription:"Organized account hierarchy for better control and performance tracking",
                        logic:"MODULE LOGIC",
                        icon: Icon.ChartSpline,
                      },
                      {
                        tittle:"Category Placement",
                        discription:"Crafting immersive product stories that drive higher conversion rates.",
                        logic:"MODULE LOGIC",
                         icon: Icon.ChartSpline,
                      },
                      {
                        tittle:"Performance Analytics",
                        discription:"Crafting immersive product stories that drive higher conversion rates.",
                        logic:"MODULE LOGIC",
                       icon: Icon.ChartSpline,
                      },
                ],
         },
         
         {     
               tittle:"Seasonal",
               icon:Icon.Van,
               discription:"capitalize on marketplace events and peak demand periods.",

                main:[
                        
                      {
                        tittle:"TARGET OUTCOME", 
                        discription:"dominate search results and capture high-intent traffic" 
                      },
                ],

                content1:[
                     
                      {
                        tittle:"Event Promotions",
                        discription:"Comprehensive strategies for major marketplace sales like Day or BBD.",
                        logic:"MODULE LOGIC",
                       icon: Icon.ChartSpline,
                      },
                     {
                        tittle:"Deal Strategy",
                        discription:"Optimizing coupons, lighning deals, and bundle offers for maximum impact",
                        logic:"MODULE LOGIC",
                        icon: Icon.ChartSpline,
                      },
                      {
                        tittle:"Seasonal Creative",
                        discription:"Refreshing listings and to match seasonal trends and buyer moods",
                        logic:"MODULE LOGIC",
                         icon: Icon.ChartSpline,
                      },
                      {
                        tittle:"Peak Inventory Planning",
                        discription:"Ensuring stock availability for high-volume periods without overstocking ",
                        logic:"MODULE LOGIC",
                       icon: Icon.ChartSpline,
                      },
                ],
         },
    
         {     
               tittle:"Budget",
               icon:Icon.Van,
               discription:"win the 10-minute delivery race on high-frequency platforms.",
                main:[
                        
                      {
                        tittle:"TARGET OUTCOME", 
                        discription:"dominate search results and capture high-intent traffic" 
                      },
                ],

                content1:[
                     
                      {
                        tittle:"Platform Interation",
                        discription:"Seamless connection with Blinkit,Zepto, and Instamart for rapid growth",
                        logic:"MODULE LOGIC",
                        icon: Icon.ChartSpline,
                      },
                     {
                        tittle:"Hyper-local Demand",
                        discription:"Analyzing neighborhood-levels data to optimize local inventory levels.",
                        logic:"MODULE LOGIC",
                        icon: Icon.ChartSpline,
                      },
                      {
                        tittle:"Flash Sales",
                        discription:"High-velocity promotions designed for the quick commerce shopping habit.",
                        logic:"MODULE LOGIC",
                         icon: Icon.ChartSpline,
                      },
                      {
                        tittle:"Competitor Conquest",
                        discription:"Crafting immersive product stories that drive higher conversion rates.",
                        logic:"MODULE LOGIC",
                       icon: Icon.ChartSpline,
                      },
                ],
         },
    ];
const currentStage = tabs[setActive];
    return (

    <>
    <section>
      <div className="main-title">
      <h1>How we execute for  </h1>
      <h1 id="colr-01">Performance.</h1>
      <h2>The Operating System </h2>
      <p>Different Modules. One Operating System.</p>
      </div>
    
    <section  className="fist-section">
        

      <div className="frst-main-box">
      {tabs.map((item, index) => {
       const TabIcon = item.icon;

        return (
        <div key={index}>
            <div className="fst-lft-title" onClick={()=>(setActiveTab(index))}>
             <TabIcon className={ ` Tab-icon ${setActive === index ? "Active":""} `} size={10}   />
            <div className={ ` fst-title-contnt ${setActive === index ? "Active":""} `} >
             <h2>{item.tittle}</h2>
             <p>{item.discription}</p>
             </div>
             </div>
        </div>
        
       );
       })}
   </div>
{/* right side box */}
   <div  className="main-box" >
    {
      currentStage.main.map((item, index) => {
           return (
            
              <div className={`secnd-frst-title ${setActive === index ? "Active":"" }`} key={index}>
                  
                   <p>{item.tittle}</p>
                   <h2>{item.discription}</h2>
              </div>
           );
      }) 
    }
    {currentStage.content1.map((item, index) => {
      const TabIcon = item.icon;
        return (
            <div className="scnd-ttle" key={index}>
                <h2>{item.tittle}</h2>
                 <p>{item.discription}</p>
              <div className="scnd-icon">
                 <h3>{item.logic}</h3>
                {/* {TabIcon && <TabIcon size={20} />} */}
                <TabIcon className="icon-02" size={15}/>
                </div>
            </div>
        );

    })}
    </div>
   
       </section>
   </section>
    </>
    );

}