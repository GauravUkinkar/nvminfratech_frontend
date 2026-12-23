import React from 'react'
import "./Project.scss";
import projecttitle from "../../assets/abouttitle.jpg";
import project from "../../assets/project.jpeg";
const Project = () => {
    return (
        <>
            <div class="project-parent parent">
                <div class="title-banner">
                    <img src={projecttitle} alt="title" />
                    <div class="title-overlay"></div>
                    <h1>Project</h1>
                </div>
                <div class="project-cont cont">
                    <div class="card1">
                        <div class="left">
                            <img src={project} alt="project" />
                        </div>
                        <div class="right">
                            <h2>
                                Shri. Swami Samarth Smart City – Nilanga
                            </h2>
                            <p>
                                Built across more than 50 acres of land, Shri. Swami Samarth Smart City – Nilanga is the first planned Smart City of rural India. It is being developed in the city of Nilanga in Latur district of Maharashtra. The city is planned in a high growth corridor having direct access to National Highway NH 752K and is approximately 5 kms from the Nilanga Bus station. The city boasts of a world-class infrastructure and amenities and is an ideal destination for residential as well as commercial/industrial investments.
                            </p>

                            <a
                                href="https://smartcitynilanga.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="back-btn"
                            >
                                Visit Site
                            </a>

                        </div>
                    </div>

                </div>
            </div>

        </>
    )
}

export default Project
