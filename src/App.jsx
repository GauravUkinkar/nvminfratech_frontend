import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.scss";
import Footer from "./comp/Footer/Footer";
import Header from "./comp/Header/Header";
import About from "./Pages/About/About";
import Home from "./Pages/Home/Home";
import Project from "./Pages/Project/Project";
import Aferfooter from "./comp/Afterfooter/Aferfooter";
import Career from "./Pages/Career/Career";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About/> } />
          <Route path="/project" element={<Project/> } />
          <Route path="/career" element={<Career/> } />

          
        
        </Routes>
        <Footer />
        <Aferfooter/>
      </BrowserRouter>
    </>
  );
}

export default App;
