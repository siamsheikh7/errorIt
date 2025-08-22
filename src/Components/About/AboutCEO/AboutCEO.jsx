import React from 'react';
import './AboutCEO.css';
import { FaFacebook } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { FaLinkedin } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaSquareUpwork } from "react-icons/fa6";
import { SiFreelancer } from "react-icons/si";
import { TbBrandFiverr } from "react-icons/tb";
import { FaFirefoxBrowser } from "react-icons/fa";
import man_img from '../../../assets/man.jpg';

function AboutCEO() {
  return (
    <div>
        <section className='AboutSeo'>
            <div className="container">,
                <div className="aboutseo-header">
                    <div className="aboutseo-header-part">
                        <div className="aboutseo-header-box">
                            <div className="aboutseo-header-heading">
                                <p>Our Company Details</p>
                                <h1>Company Information</h1>
                                <hr />
                                <div className="aboutseo-header-pera">
                                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Blanditiis, obcaecati. Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum dolorum veritatis esse? Incidunt, a eaque!</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-6 col-sm-6 col-md-6 col-12 aboutseo">
                        <div className="aboutseo">
                            <div className="aboutseo-img">
                            <img src={man_img} alt="" />
                            <div className="aboutseo-icons">
                                <div className="aboutseo-icons-part">
                                    <div className="aboutseo-icons-box">
                                        <button><i><FaFacebook /></i></button>
                                        <button><i><AiFillInstagram /></i></button> 
                                        <button><i><FaLinkedin /></i></button>
                                        <button><i><FaGithub /></i></button> 
                                        <button><i><FaTwitter /></i></button>  
                                    </div>
                                </div>    
                            </div>
                            </div>
                        </div>
                    </div>
                     <div className="col-lg-6 col-sm-6 col-md-6 col-12 aboutseo">
                        <div className="aboutseo">
                            <div className="aboutseo-details">
                                <h1>Siam Sheikh</h1>
                                <p>SEO errorIT<span>.</span></p>
                                <div className="aboutseo-pera">
                                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Distinctio sint molestiae, qui exercitationem id veritatis provident at harum possimus voluptate obcaecati earum dolores in cumque quos quis quibusdam error ex explicabo officia? Fuga, rerum voluptates!</p>
                                </div>
                                <div className="aboutseo-work-icons">
                                    <div className="row">
                                        <div className="col-lg-6 col-sm-6 col-md-6-12">
                                             <div className="aboutseo-icon-1st">
                                                <a href=""><i><FaSquareUpwork /></i> Upwork</a>                                               
                                            </div>
                                        </div>
                                         <div className="col-lg-6 col-sm-6 col-md-6-12">
                                             <div className="aboutseo-icon-1st">                                                
                                                <a href=""><i><TbBrandFiverr /></i> Fiverr</a>
                                            </div>
                                        </div>

                                    </div>
                                 <div className="row">
                                    <div className="col-lg-6 col-sm-6 col-md-6 col-12">
                                        <div className="aboutseo-icon-2nd">
                                            <a href=""><i><SiFreelancer /></i> Freelancer</a>                                            
                                        </div>  
                                    </div>

                                    <div className="col-lg-6 col-sm-6 col-md-6 col-12">
                                        <div className="aboutseo-icon-2nd">
                                            <a href=""><i><FaFirefoxBrowser /></i> Our Website</a>
                                        </div>  
                                    </div>
                                 </div>                                
                                </div>
                                <div className="aboutseo-button">
                                    <a href="#"><button>Message Me</button></a>
                                    <a href="#" className='aboutseo-2nd'><button>Order Now</button></a>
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

export default AboutCEO;