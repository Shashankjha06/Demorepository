
import Home from "./pages/Home";
// import Practice1 from "./pages/Practice1";
import Practice1 from "./pages/Practice1";

import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/home" element={<Practice1/>}/> */}
          <Route path="/page" element={<Practice1/>}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
