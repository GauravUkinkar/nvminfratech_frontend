import React from "react";
import "./About.scss";
import abouttitle from "../../assets/abouttitle.jpg";
import about from "../../assets/SliderH2.jpg";
import about1 from "../../assets/SliderH1.jpeg";

import about2 from "../../assets/about2.jpg";

const About = () => {
  return (
    <div className="about-parent parent">
      <div className="title-banner">
        <img src={abouttitle} alt="title" />
        <div className="title-overlay"></div>
        <h1>About</h1>
      </div>

      <div className="about-cont">
        {/* Card 1 */}
        <div className="card1">
          <div className="card-inner">
            <div className="image-side">
              <img src={about} alt="NVM Smart Cities" />
            </div>

            <div className="text-side">
              <p>
                NVM Infratech Pvt. Ltd. is a pioneer in developing sustainable,
                secure, and smart cities to transform the lives of the people
                residing in developing cities and rural towns across India.
              </p>

              <p>
                Through our novel concept of NVM Smart Cities, we commit
                ourselves to planned and scalable city development with regular
                power supply, clean water and sanitation, high-speed broadband
                access, and a safe and secure surveillance-based gated
                community. These cities enable residents to enjoy a high
                standard of living for themselves and their families in an
                eco-friendly environment with lots of greenery and open spaces
                to live as close as possible to mother nature.
              </p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="card2">
          <div className="card-inner">
            <div className="text-side">
              <p>
                These Smart Cities provide an excellent platform to engage in
                commercial activities based on local and national economy and
                provides ample opportunities for employment and
                entrepreneurship, thereby acting as an engine of growth for that
                area.
              </p>

              <p>
                We employ the best-in-industry professionals with years of
                experience in management, technology and effectively
                implementing large and complex projects in various sectors. We
                boast of a high-delivery culture that excels in partnering with
                and acquiring capabilities for strategic implementations.
              </p>
            </div>

            <div className="image-side">
              <img src={about1} alt="Smart City Development" />
            </div>
          </div>
        </div>

        {/* Vision Section */}
        <div className="vision-wrapper">
          <section className="vision-section">
            <img
              src={about2}
              alt="Our Vision"
              className="vision-bg"
            />

            <div className="vision-overlay"></div>

            <div className="vision-content">
              <h2>Our Vision</h2>
              <p>
                To build sustainable world-class cities that improve people’s
                quality of life and standard of living.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;