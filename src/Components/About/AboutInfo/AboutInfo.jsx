import React from 'react';
import './AboutInfo.css';
import about_1 from '../../../assets/About_img_1.jpg';
import about_2 from '../../../assets/About_img_2.jpg';
import about_side_1 from '../../../assets/about_side_1.jpg';
import about_side_2 from '../../../assets/about_side_2.png';
import about_side_3 from '../../../assets/about_side_3.jpg';



function AboutInfo() {
  return (
    <div>
      <section className='AboutInfo'>
        <div className="container">
          <div className="row fff">
        <div className="col-lg-6 col-sm-6 col-md-6 col-12 about-section">            
          <div className="About-part-1">
            <div className="about-part-img">
               <div className="row">
                <div className="col-lg-6 col-sm-6 col-md-6 col-12">
                    <div className="about-img">
                <div className="about-img-1">
                  <img src={about_1} alt="" />
                </div>              
              </div>                  
                </div>
                <div className="col-lg-6 col-sm-6 col-md-6 col-12">
                <div className="about-img">              
                <div className="about-img-2">
                  <img src={about_2} alt="" />
                </div>
              </div>                  
                </div>
               </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-sm-6 col-md-6 col-12 project-years-expericence">
              <div className="project-years-details">
                <div className="projects-years">
                  <h1>2+ Years</h1>
                  <p>Our Expericence Years</p>
                </div>
              </div>
            </div>

              <div className="col-lg-4 col-sm-6 col-md-6 col-12 project-years-expericence">
              <div className="project-years-details">
                <div className="projects-years">
                  <h1>4598+</h1>
                  <p>Our Complete Project</p>
                </div>
              </div>
            </div>

              <div className="col-lg-4 col-sm-6 col-md-6 col-12 project-years-expericence">
              <div className="project-years-details">
                <div className="projects-years">
                  <h1>256+</h1>
                  <p>Our Total Clients</p>
                </div>
              </div>
            </div>


          </div>




          </div>

          <div className="col-lg-6 col-sm-6 col-md-6 col-12 about-section">            
          <div className="About-part-2">
            <div className="about-details">
              <div className="about-box">
                <p>Our Company History</p>
                <h1>errorIT, Solve Your Business Idea in Online Base</h1>
                <hr />
                <div className="about-pera">
                  <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. A asperiores cum voluptates sit harum libero? Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repellat, veritatis iure aut magnam dolorem eos?                    
                  </p>
                </div>
                <div className="about-button">
                  <a href="#"><button>Contact Us</button></a>
                </div>
              </div>
            </div> 
            <div className="row">
              <div className="col-lg-4 col-sm-4 col-md-6 col-12">
                 <div className="about-side-img">
                  <img src={about_side_1} alt="" />
                 </div>
              </div>
              <div className="col-lg-4 col-sm-4 col-md-6 col-12">
                 <div className="about-side-img">
                  <img src={about_side_2} alt="" />                  
                 </div>
              </div>
              <div className="col-lg-4 col-sm-4 col-md-6 col-12">
                 <div className="about-side-img">
                  <img src={about_side_3} alt="" />                  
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

export default AboutInfo;