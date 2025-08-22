import React from 'react';
import './ServicesAbout.css';
import services_about_1 from '../../../assets/Services_about_1.jpg';
import services_about_2 from '../../../assets/ProjectHome_1.jpg';


function ServicesAbout() {
  return (
    <div>
        <section className='ServicesAbout'>
            <div className="container">
                <div className="services-about-section">
                    <div className="services-about-part">
                        <div className="services-about-box">
                            <div className="row">
                                <div className="col-lg-6 col-sm-6 col-md-6 col-12">
                                    
                            <div className="services-about-img-section">
                                <div className="services-about-img">
                                    <div className="row">
                                        <div className="col-lg-6 col-12">
                                            <div className="services-about-img-box">
                                                <div className="services-about-first-img">
                                                 <img src={services_about_2} alt="" />
                                                </div>

                                            </div>

                                        </div>
                                         <div className="col-lg-6 col-12">
                                            <div className="services-about-img-box">
                                                <div className="services-about-first-img services-img">
                                                 <img src={services_about_1} alt="" />
                                                </div>

                                            </div>

                                        </div>
                                    </div>
                                    

                                 </div>
                                </div>

                                </div>
                                <div className="col-lg-6 col-sm-6 col-md-6 col-12">
                                    <div className="services-about-text">
                                        <div className="services-about-text-box">
                                            <p>Welcome Your errorIT <span>.</span></p>
                                            <h1>Your Trusted Partner for Software Development and Digital Transformation</h1>
                                            <div className="services-about-pera">
                                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat quasi iste esse voluptas, labore molestiae quia ab architecto.</p>
                                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam officiis quae ratione quasi, soluta nobis sed quod, quia voluptatibus, praesentium enim maxime sapiente incidunt assumenda ab nesciunt molestias!</p>
                                            </div>
                                            <div className="services-about-experience">
                                                <div className="row">
                                                    <div className="col-lg-6 col-12">
                                                        <div className="services-about-experience-box">
                                                            <h1>7+ <span> Years</span></h1>
                                                        </div>
                                                    </div>
                                                    <div className="col-lg-6 col-12">
                                                        <div className="services-about-experience-box">
                                                            <h1>36 <span> Developer</span></h1>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="services-about-btn">
                                                <button>Contact Us</button>
                                            </div>
                                        </div>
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

export default ServicesAbout;