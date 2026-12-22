
import React from "react";
import "./Career.scss";
import abouttitle from "../../assets/abouttitle.jpg";

const Career = () => {
    const jobs = [
        {
            designation: "Business Development Manager",
            experience: "5 yrs",
            file: "https://nvminfratech.com/wp-content/uploads/2024/02/Business-Development-Manager-JD.pdf",
        },
        {
            designation: "Business Development Executive",
            experience: "2 yrs",
            file: "https://nvminfratech.com/wp-content/uploads/2024/02/Business-Development-Executive-JD.pdf",
        },
    ];

    return (
        <div className="career-parent parent">

            {/* Title Banner */}
            <div className="title-banner">
                <img src={abouttitle} alt="Career" />
                <div className="title-overlay"></div>
                <h1>Career</h1>
            </div>

            {/* Open Positions */}
            <div className="career-cont cont">
                <h2>Browse Open Positions Now!</h2>

                <div className="career-table-wrapper">
                    <table className="career-table">
                        <thead>
                            <tr>
                                <th>Designation</th>
                                <th>Work Experience (min)</th>
                                <th>Job Description</th>
                            </tr>
                        </thead>

                        <tbody>
                            {jobs.map((job, index) => (
                                <tr key={index}>
                                    <td>{job.designation}</td>
                                    <td>{job.experience}</td>
                                    <td>
                                        <a
                                            href={job.file}
                                            download
                                            className="download-btn"
                                        >
                                            Download
                                        </a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Collaborate With Us */}
            <section className="collaborate-section">

                <div className="collaborate-cont cont">

                    <h2>Collaborate With Us</h2>

                    <p className="collaborate-info">
                        kindly send us an email at{" "}
                        <a href="mailto:info@nvminfratech.com">
                            info@nvminfratech.com
                        </a>{" "}
                        in case you have any queries
                    </p>

                    <form
                        className="collaborate-form"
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
            </section>

        </div>
    );
};

export default Career;
