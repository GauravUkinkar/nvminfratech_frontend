import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.scss";
import Aferfooter from "./comp/Afterfooter/Aferfooter";
import Footer from "./comp/Footer/Footer";
import Header from "./comp/Header/Header";
import About from "./Pages/About/About";
import Home from "./Pages/Home/Home";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About/> } />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
