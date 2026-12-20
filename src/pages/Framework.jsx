import "./Framework.css"

export default function Framework() {
  return (
    <section className="w-full min-h-screen bg-[#fafbfc] grid grid-cols-[1fr_1fr] gap-[100px] px-[3%] py-[45px] [font-family:Arial,sans-serif] max-[900px]:grid-cols-[1fr] max-[900px]:px-[6%] max-[900px]:py-[50px] max-[900px]:gap-[30px]">

      {/* LEFT SIDE */}
      <div className="max-w-[660px]">

        <span className="flex justify-start w-[220px] pl-[10px] bg-white border border-[#eee] rounded-[20px] text-[12px] font-bold tracking-[2px] text-[#c74a40]">
          FRAMEWORK IN PRACTICE
        </span>

        <h1 id="fst-title" className="text-[46px] leading-[1.05] font-bold text-[#111] text-start mt-[30px] mb-[12px] ml-0 pl-0 max-[500px]:text-[32px]">
          The Three Forces That
          <br />
          <span className="text-[#c94b40]">Drive Scale</span>
        </h1>

        <p className="text-[16px] leading-[1.5] text-[#777] mt-[16px] mb-[35px] text-left">
          Stop guessing. Start growing with our proven
          <br />
          framework that compounds outcomes.
        </p>

        {/* CARD 1 */}
        <div className="w-full min-h-[150px] flex items-start gap-[18px] p-[22px] mb-[10px] bg-white border border-[#c94b40] shadow-[0_5px_20px_rgba(0,0,0,0.04)] rounded-[20px] relative [transition:0.3s] hover:border-l-4 hover:border-[#c74a40] hover:rounded-[30px_20px_20px_30px] max-[500px]:p-[15px] max-[500px]:gap-[12px]">
          <div className="w-[45px] h-[45px] shrink-0 flex items-center justify-center bg-[#ff0000] hover:bg-[#c94b40] rounded-[12px] text-white text-[13px] font-bold">RoA</div>

          <div id="box-model" className="flex-1">
            <h3 className="text-[18px] text-[#252525] font-bold mt-[2px] mr-[10px] mb-[3px] ml-[6px] pr-0 relative right-0 max-[500px]:text-[16px]">Quality Demand</h3>
            <h5 className="text-[16px] text-[#c94b40] font-bold mt-0 mb-[9px] tracking-[0.5px] text-left relative left-[8px]">RATE OF ACQUISITION</h5>
            <p className="text-[14px] text-[#666] my-[14px] relative left-[5px]">Speed at which you get net new buyers.</p>

            <div className="flex flex-wrap gap-[2px] mb-[5px] mr-0 ml-0">
              <span className="text-[9px] font-bold text-[#777] border border-[#ddd] py-[5px] px-[7px]">CRO</span>
              <span className="text-[9px] font-bold text-[#777] border border-[#ddd] py-[5px] px-[7px]">SEO</span>
              <span className="text-[9px] font-bold text-[#777] border border-[#ddd] py-[5px] px-[7px]">ADS</span>
              <span className="text-[9px] font-bold text-[#777] border border-[#ddd] py-[5px] px-[7px]">INFLUENCER MARKETING</span>
            </div>

            <a href="#" className="text-[#c94b40] text-[12px] font-bold no-underline">Explore How to Get Better Buyers →</a>
          </div>

          {/* <small className="card-number">01</small> */}
        </div>

        {/* CARD 2 */}
        <div className="w-full min-h-[150px] flex items-start gap-[18px] p-[22px] mb-[10px] bg-white border border-[#e7e7e7] rounded-[20px] relative [transition:0.3s] hover:border-l-4 hover:border-[#c74a40] hover:rounded-[30px_20px_20px_30px] max-[500px]:p-[15px] max-[500px]:gap-[12px]">
          <div className="w-[45px] h-[45px] shrink-0 flex items-center justify-center bg-[#ff0000] hover:bg-[#c94b40] rounded-[12px] text-white text-[13px] font-bold">AOV</div>

          <div id="box-model">
            <h3 className="text-[18px] text-[#252525] font-bold mt-[2px] mr-[10px] mb-[3px] ml-[6px] pr-0">Value Capture</h3>
            <h5 className="text-[16px] text-[#c94b40] font-bold mt-0 mb-[10px] tracking-[0.5px] text-left relative left-[8px]">AVERAGE ORDER VALUE</h5>
            <p className="text-[14px] text-[#666] my-[14px] relative left-[5px]">Spend a customer makes per purchase.</p>

            <div className="flex flex-wrap gap-[2px] mb-[5px] mr-0 ml-0">
              <span className="text-[9px] font-bold text-[#777] border border-[#ddd] py-[5px] px-[7px]">UPSELL</span>
              <span className="text-[9px] font-bold text-[#777] border border-[#ddd] py-[5px] px-[7px]">CROSS SELL</span>
              <span className="text-[9px] font-bold text-[#777] border border-[#ddd] py-[5px] px-[7px]">FUNNELS</span>
              <span className="text-[9px] font-bold text-[#777] border border-[#ddd] py-[5px] px-[7px]">ANALYTICS</span>
            </div>

            <a href="#" className="text-[#c94b40] text-[12px] font-bold no-underline">Explore How to Increase Order Value →</a>
          </div>

          {/* <small className="card-number">02</small> */}
        </div>

        {/* CARD 3 */}
        <div className="w-full min-h-[150px] flex items-start gap-[18px] p-[22px] mb-[10px] bg-white border border-[#e7e7e7] rounded-[20px] relative [transition:0.3s] hover:border-l-4 hover:border-[#c74a40] hover:rounded-[30px_20px_20px_30px] max-[500px]:p-[15px] max-[500px]:gap-[12px]">
          <div className="w-[45px] h-[45px] shrink-0 flex items-center justify-center bg-[#ff0000] hover:bg-[#c94b40] rounded-[12px] text-white text-[13px] font-bold">PF</div>

          <div id="box-model">
            <h3 className="text-[18px] text-[#252525] font-bold mt-[2px] mr-[10px] mb-[3px] ml-[6px] pr-0">Compounding Growth</h3>
            <h5 className="text-[16px] text-[#c94b40] font-bold mt-0 mb-[10px] tracking-[0.5px] text-left relative left-[8px]">PURCHASE FREQUENCY</h5>
            <p className="text-[13px] text-[#666] my-[13px] relative left-[7px]">How frequently your existing customers buy from you.</p>

            <div className="flex flex-wrap gap-[2px] mb-[5px] mr-0 ml-0">
              <span className="text-[9px] font-bold text-[#777] border border-[#ddd] py-[5px] px-[7px]">RETARGETING</span>
              <span className="text-[9px] font-bold text-[#777] border border-[#ddd] py-[5px] px-[7px]">SEGMENTATION</span>
              <span className="text-[9px] font-bold text-[#777] border border-[#ddd] py-[5px] px-[7px]">EMAIL MARKETING</span>
              <span className="text-[9px] font-bold text-[#777] border border-[#ddd] py-[5px] px-[7px]">LOYALTY</span>
            </div>

            <a href="#" className="text-[#c94b40] text-[12px] font-bold no-underline relative left-[2px]">Explore How to Grow Repeat Revenue →</a>
          </div>

          {/* <small className="card-number">03</small> */}
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div id="fst-box" className="relative flex items-center justify-center min-w-0 pt-[50px] max-[900px]:min-h-[430px] max-[500px]:overflow-hidden">

        <div className="absolute top-[22%] right-0 z-[5] flex items-center gap-[15px] mr-[135px] bg-white border border-[#eee] rounded-[15px] py-0 px-[20px] shadow-[0_8px_25px_rgba(0,0,0,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#c94b40] hover:shadow-[0_12px_30px_rgba(0,0,0,0.1)] max-[900px]:right-[5%] max-[900px]:top-0">
          <span className="text-[22px]">📈</span>
          <div>
            <small className="text-[9px] font-bold text-[#999]">POTENTIAL IMPACT</small>
            <h4 className="mt-[5px] mb-0 text-[13px] font-bold text-[#222]">+26% New Users</h4>
          </div>
        </div>

        <div className="w-[420px] h-[420px] relative mt-[40px] max-[500px]:scale-75">

          <div className="w-[210px] h-[210px] rounded-full absolute flex items-center justify-center bg-[rgba(193,56,45,0.88)] text-white top-0 left-[105px]">
            <h3 className="text-[25px] font-bold m-0">RoA</h3>
          </div>

          <div className="w-[210px] h-[210px] rounded-full absolute flex items-center justify-center bg-[rgba(193,56,45,0.82)] text-white top-[125px] left-[35px]">
            <h3 className="text-[25px] font-bold m-0">AOV</h3>
          </div>

          <div className="w-[210px] h-[210px] rounded-full absolute flex items-center justify-center bg-[rgba(193,56,45,0.82)] text-white top-[125px] right-[35px]">
            <h3 className="text-[25px] font-bold m-0">PF</h3>
          </div>

          <span className="absolute text-white text-[13px] font-bold z-[4] top-[132px] left-[112px]">26%</span>
          <span className="absolute text-white text-[13px] font-bold z-[4] top-[132px] right-[112px]">26%</span>
          <span className="absolute text-white text-[13px] font-bold z-[4] top-[257px] left-[200px]">26%</span>

          <div className="w-[92px] h-[92px] bg-white rounded-full absolute top-[143px] left-[164px] z-[3] flex items-center justify-center">
            <h2 className="text-[38px] font-bold text-[#c94b40] m-0">2X</h2>
          </div>

        </div>

      </div>

    </section>
  );
}