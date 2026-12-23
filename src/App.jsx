import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.scss";
import Footer from "./comp/Footer/Footer";
import Header from "./comp/Header/Header";
import Afterfooter from "./comp/Afterfooter/Aferfooter";
import About from "./Pages/About/About";
import Home from "./Pages/Home/Home";
import Project from "./Pages/Project/Project";
import Career from "./Pages/Career/Career";
import Contact from "./Pages/Contact/Contact";
import News from "./Pages/News/News";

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
          <Route path="/contact" element={<Contact/> } />
          <Route path="/news" element={<News/> } />




        </Routes>
        <Footer />
        <Afterfooter/>
      </BrowserRouter>
    </>
  );
}

export default App;
