import React from "react";
import "./Footer.scss";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer-parent parent">
      <div className="footer-cont cont">
        <h1 className="footer-title">NVM Infratech Pvt. Ltd.</h1>

        <div className="footer-content">
          {/* Contact Section */}
          <div className="footer-box contact-box">
            <h3>Contact</h3>

            <a href="mailto:info@nvminfratech.com" className="footer-email">
              info@nvminfratech.com
            </a>

            <div className="social-links">
              <a
                href="https://www.facebook.com/NVMSmartCities"
                className="facebook"
              >
                <FaFacebookF />
              </a>
              <a href="https://x.com/NvmSmartCities" className="twitter">
                <FaXTwitter />
              </a>
              <a
                href="https://www.linkedin.com/company/nvm-smart-cities/"
                className="linkedin"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="https://www.youtube.com/@NVMSmartCities"
                className="youtube"
              >
                <FaYoutube />
              </a>
              <a
                href="https://www.instagram.com/nvmsmartcities/"
                className="instagram"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Head Office */}

          {/* Head Office Pune */}
          <div className="footer-box">
            <h3>Head Office</h3>
            <h4>Pune</h4>

            <a
              href="google.com/maps/place/Nyati+Empress/@18.5639572,73.9158014,17z/data=!3m1!4b1!4m6!3m5!1s0x3bc2c1df6f9ed4d7:0x2d74719d6307d899!8m2!3d18.5639521!4d73.9183763!16s%2Fg%2F11j005yddp?entry=tts"
              target="_blank"
              rel="noopener noreferrer"
              className="map-link"
            >
              1016-1018, Nyati Empress, Viman Nagar, Pune – 411014
            </a>
          </div>

          {/* Regional Office Delhi */}
          <div className="footer-box">
            <h3>Regional Office</h3>
            <h4>New Delhi</h4>

            <a
              href="https://www.google.com/maps/search/?api=1&query=318+3rd+Floor+DLF+Tower+B+Jasola+New+Delhi"
              target="_blank"
              rel="noopener noreferrer"
              className="map-link"
            >
              318, 3rd Floor, DLF Tower B, Jasola, New Delhi – 110025
            </a>
          </div>

          {/* Regional Office Mumbai */}
          <div className="footer-box">
            <h3>Regional Office</h3>
            <h4>Mumbai</h4>

            <a
              href="https://www.google.com/maps/place/210,+Marg+Marg,+Marg,+Nariman+Point,+Mumbai,+Maharashtra+400021/@18.9363563,72.8147543,35785m/data=!3m1!1e3!4m6!3m5!1s0x3be7d1e95df67023:0xa30f607753cd281b!8m2!3d18.9253057!4d72.8232989!16s%2Fg%2F11lsngrd2w?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="map-link"
            >
              141/142 A, 14th floor, Mittal Court, Nariman Point, Mumbai –
              400021
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
