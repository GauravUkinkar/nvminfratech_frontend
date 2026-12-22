
import React, { useState, useEffect } from "react";
import "./Home.scss";

import slide1 from "../../assets/swiper/slider1.jpg";
import slide2 from "../../assets/swiper/slider2.jpg";
import slide3 from "../../assets/swiper/slider3.jpg";
import slide4 from "../../assets/swiper/slider4.jpg";
import slide5 from "../../assets/swiper/slider5.jpg";
import slide6 from "../../assets/swiper/slider6.jpg";
import gallary1 from "../../assets/gallary1.jpg";
import gallary2 from "../../assets/gallary2.jpg";
import gallary3 from "../../assets/gallary3.jpg";
import gallary4 from "../../assets/gallary4.jpg";
import gallary5 from "../../assets/gallary5.jpg";
import gallary6 from "../../assets/gallary6.jpg";
import Marque from "../../comp/Marque/Marque";


const slides = [
  {
    image: slide1,
    title: "Quality education in rural areas fosters knowledge and skill development.",
  },
  {
    image: slide2,
    title: "Economic opportunities to uplift local economies and create sustainable growth.",
  },
  {
    image: slide3,
    title: "Prioritise sports and recreational facilities for an active and engaging community.",
  },
  {
    image: slide4,
    title: "Top-notch healthcare facilities to promote well-being and a healthier lifestyle.",
  },
  {
    image: slide5,
    title: "Residentials that make life easier and more comfortable with careful planning.",
  },
  {
    image: slide6,
    title: "Preserve the rich cultural heritage of rural India to foster a sense of identity and pride.",
  },
];

const galleryItems = [
  { title: "Residential", image: gallary1 },
  { title: "Education", image: gallary2 },
  { title: "Business", image: gallary3 },
  { title: "Health", image: gallary4 },
  { title: "Sports", image: gallary5 },
  { title: "Culture", image: gallary6 },
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Automatic slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-parent parent">
      <Marque/>
      <section className="home-slider">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`slide ${currentSlide === index ? "active" : ""}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          />
        ))}
        <div className="slider-overlay"></div>
        <div className="slider-content" key={currentSlide}>
          <h1>{slides[currentSlide].title}</h1>
        </div>
        <button
          className="slider-arrow prev"
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          &#10094;
        </button>
        <button
          className="slider-arrow next"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          &#10095;
        </button>

      </section>
      <div className="home-cont cont">
        <div className="gallery">

          {galleryItems.map((item, index) => (
            <div
              className="gallery-card"
              key={index}
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <div className="gallery-overlay"></div>

              <h3>{item.title}</h3>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
};

export default Home;
