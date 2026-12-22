
import React from "react";
import "./Contact.scss";
import abouttitle from "../../assets/abouttitle.jpg";
import contact from "../../assets/contact.jpeg";

const Contact = () => {
    return (
        <div className="contact-parent parent">

            {/* Title Banner */}
            <div className="title-banner">
                <img src={abouttitle} alt="Contact" />
                <div className="title-overlay"></div>
                <h1>Contact</h1>
            </div>

            {/* Contact Section */}
            <div className="contact-cont cont">

                {/* Left Contact Information */}
                <div
                    className="contact-info"
                    style={{ backgroundImage: `url(${contact})` }}
                >
                    <div className="contact-info-overlay"></div>

                    <div className="contact-details">

                        <div className="contact-item">
                            <span className="contact-icon">☎</span>
                            <a href="tel:+918007959248">
                                +91 80079 59248
                            </a>
                        </div>

                        <div className="contact-item">
                            <span className="contact-icon">✉</span>
                            <a href="mailto:info@nvminfratech.com">
                                info@nvminfratech.com
                            </a>
                        </div>

                        <div className="contact-item">
                            <span className="contact-icon">➤</span>
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=1016+Nyati+Empress+Viman+Nagar+Pune+411014"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                1016, Nyati Empress, Viman
                                Nagar, Pune 411014
                            </a>
                        </div>

                    </div>
                </div>

                {/* Right Contact Form */}
                <div className="contact-form-wrapper">

                    <form
                        className="contact-form"
                        onSubmit={(e) => e.preventDefault()}
                    >

                        <div className="form-group">
                            <label>Name <span>*</span></label>
                            <input type="text" required />
                        </div>

                        <div className="form-group">
                            <label>Company <span>*</span></label>
                            <input type="text" required />
                        </div>

                        <div className="form-group">
                            <label>Designation <span>*</span></label>
                            <input type="text" required />
                        </div>

                        <div className="form-group">
                            <label>Address <span>*</span></label>
                            <input type="text" required />
                        </div>

                        <div className="form-group">
                            <label>Email <span>*</span></label>
                            <input type="email" required />
                        </div>

                        <div className="form-group">
                            <label>Proposal</label>
                            <textarea rows="3"></textarea>
                        </div>

                        <button type="submit" className="send-btn">
                            Send
                        </button>

                    </form>

                </div>

            </div>
        </div>
    );
};

export default Contact;
