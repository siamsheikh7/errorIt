import React from 'react';
import './ProjectHome.css';
import Project_home_1 from '../../../assets/projecthome_1.jpg';
import Project_home_2 from '../../../assets/ProjectHome_2.jpg';
import project_about_1 from '../../../assets/ProjectAbout_1.jpg';
import project_about_2 from '../../../assets/ProjectAbout_2.jpg';
import project_about_3 from '../../../assets/ProjectAbout_3.jpg';
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

function ProjectHome() {
  return (
    <div>
        <section className='ProjectHome'>
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 col-sm-6 col-md-6 col-12">
                        <div className="project-home-section">
                            <div className="project-home-section-img">
                                <div className="row">
                                    <div className="col-lg-6 col-sm-6 col-md-6 col-12">
                                        
                                        <div className="project-imgs">
                                            <img src={Project_home_1} alt="" />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-sm-6 col-md-6 col-12">
                                        <div className="project-imgs second-img">
                                            <img src={Project_home_2} alt="" />
                                            
                                        </div>
                                       
                                    </div>
                                </div>
                                
                            </div>
                        </div>

                    </div>
                    <div className="col-lg-6 col-sm-6 col-md-6 col-12">
                        <div className="project-home-details">
                            <div className="project-home-details-section">
                                <h1>Your Professional Website, Built for Success</h1>
                                <div className="project-home-pera">
                                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Praesentium, corporis. Accusantium similique saepe cumque illum quibusdam, illo possimus.</p>
                                </div>
                                <div className="project-hemo-details">
                                    <p><i><FaGithub /></i> Visit Our Github: <a href="#">https://github.com/siamsheikh7</a></p>
                                    <p><i><FaLinkedin /></i> Visit Our Linkedin: <a href="#">https://www.linkedin.com/in/siam-sheikh-b04a862b9/</a></p>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-lg-4 col-sm-4 col-sm-4 col-12">
                                    <div className="project-home-side-img">
                                        <img src={project_about_1} alt="" />
                                    </div>
                                </div>
                                <div className="col-lg-4 col-sm-4 col-sm-4 col-12">
                                    <div className="project-home-side-img">
                                        <img src={project_about_2} alt="" />
                                    </div>
                                </div>
                                <div className="col-lg-4 col-sm-4 col-sm-4 col-12">
                                    <div className="project-home-side-img">
                                        <img src={project_about_3} alt="" />
                                    </div>
                                </div>
                            </div>
                        </div>                      
                    </div>
                </div>

            </div>
        </section>
    </div>
  )
}

export default ProjectHome;