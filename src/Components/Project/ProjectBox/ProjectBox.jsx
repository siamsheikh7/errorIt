import React from 'react';
import './ProjectBox.css';
import { FaStar } from "react-icons/fa6";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import Project_img_1 from '../../../assets/special_cource_1.png';
import Project_img_2 from '../../../assets/special_cource_2.png';
import Project_img_3 from '../../../assets/special_cource_3.png';


function ProjectBox() {
  return (
    <div>
        <section className='ProjectBox'>
            <div className="container">
                   <div className="ProjectInfo-header">
                    <div className="projectinfo-heading">
                      <p>Our Project</p>
                      <h1>Our All Project</h1>
                      <hr />
                      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eius harum ab iste nemo dolores voluptatum? Lorem, ipsum dolor sit amet consectetur adipisicing elit. Cupiditate</p></div>
                </div>
                <div className="row">                  
                    <div className="project-reviews">
                      <div className="projects-target">
                      <div className="project-box"> <h1 className='projects-header'>React</h1></div> 
                      <div className="project-box"><h1 className='projects-header'>PHP</h1></div>
                      <div className="project-box">  <h1 className='projects-header'>Wordpress</h1></div>
                      <div className="project-box"> <h1 className='projects-header'>SEO</h1></div>
                      <div className="project-box">  <h1 className='projects-header'>CMS</h1></div>
                      </div>
                    </div>
                  </div> 
                <div className="row">
                <div className="col-sm-6 col-lg-4">

                    <div className="single_special_cource">
                        <img src={Project_img_1} className="special_img" alt=""/>
                        <div className="special_cource_text">
                            <a href="course-details.html" className="btn_4">Web Development</a>
                            <h4>$1200.00</h4>
                            <a href="course-details.html"><h3>E-commerce Website</h3></a>
                            <p>Which whose darkness saying were life unto fish wherein all fish of together called</p>
                            <div className="author_info">
                               
                                <div className="author_rating">
                                    <div class="rating">
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaRegStarHalfStroke /></a>
                                    </div>
                                    <p>4.8 Ratings <span>(342)</span></p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="single_special_cource">
                        <img src={Project_img_1} className="special_img" alt=""/>
                        <div className="special_cource_text">
                            <a href="course-details.html" className="btn_4">Web Development</a>
                            <h4>$1200.00</h4>
                            <a href="course-details.html"><h3>E-commerce Website</h3></a>
                            <p>Which whose darkness saying were life unto fish wherein all fish of together called</p>
                            <div className="author_info">
                               
                                <div className="author_rating">
                                    <div class="rating">
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaRegStarHalfStroke /></a>
                                    </div>
                                    <p>4.8 Ratings <span>(56)</span></p>
                                </div>
                            </div>
                        </div>
                    </div>

                    
                    <div className="single_special_cource">
                        <img src={Project_img_3} className="special_img" alt=""/>
                        <div className="special_cource_text">
                            <a href="course-details.html" className="btn_4">Wordpress</a>
                            <h4>$800.00</h4>
                            <a href="course-details.html">  <h3>Wordpress e-commerce</h3> </a> 
                            <p>Which whose darkness saying were life unto fish wherein all fish of together called</p>
                            <div className="author_info">
                               
                                <div className="author_rating">
                                    <div className="rating">
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaRegStarHalfStroke /></a>
                                    </div>
                                    <p>4.8 Ratings <span>(10)</span></p>
                                </div>
                            </div>
                        </div>

                    </div>



                </div>
                <div className="col-sm-6 col-lg-4">

                    <div className="single_special_cource">
                        <img src={Project_img_2} className="special_img" alt=""/>
                        <div className="special_cource_text">
                            <a href="course-details.html" class="btn_4">design</a>
                            <h4>$540.00</h4>
                            <a href="course-details.html"> <h3>Restaurent Website design</h3></a>
                            <p>Which whose darkness saying were life unto fish wherein all fish of together called</p>
                            <div className="author_info">
                                
                                <div className="author_rating">
                                    <div className="rating">
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaRegStarHalfStroke /></a>
                                    </div>
                                    <p>4.8 Ratings <span>(130)</span></p>
                                </div>
                            </div>
                        </div>
                    </div>

                     

                      <div className="single_special_cource">
                        <img src={Project_img_2} className="special_img" alt=""/>
                        <div className="special_cource_text">
                            <a href="course-details.html" class="btn_4">design</a>
                            <h4>$540.00</h4>
                            <a href="course-details.html"> <h3>Restaurent Website design</h3></a>
                            <p>Which whose darkness saying were life unto fish wherein all fish of together called</p>
                            <div className="author_info">
                                
                                <div className="author_rating">
                                    <div className="rating">
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaRegStarHalfStroke /></a>
                                    </div>
                                    <p>4.8 Ratings <span>(23)</span></p>
                                </div>
                            </div>
                        </div>
                    </div>

                      <div className="single_special_cource">
                        <img src={Project_img_1} className="special_img" alt=""/>
                        <div className="special_cource_text">
                            <a href="course-details.html" className="btn_4">Wordpress</a>
                            <h4>$800.00</h4>
                            <a href="course-details.html">  <h3>Wordpress e-commerce</h3> </a> 
                            <p>Which whose darkness saying were life unto fish wherein all fish of together called</p>
                            <div className="author_info">
                               
                                <div className="author_rating">
                                    <div className="rating">
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaRegStarHalfStroke /></a>
                                    </div>
                                    <p>4.8 Ratings <span>(21)</span></p>
                                </div>
                            </div>
                        </div>
                    </div>
                    

                    

                </div>
                <div className="col-sm-6 col-lg-4">

                    <div className="single_special_cource">
                        <img src={Project_img_3} className="special_img" alt=""/>
                        <div className="special_cource_text">
                            <a href="course-details.html" className="btn_4">Wordpress</a>
                            <h4>$800.00</h4>
                            <a href="course-details.html">  <h3>Wordpress e-commerce</h3> </a> 
                            <p>Which whose darkness saying were life unto fish wherein all fish of together called</p>
                            <div className="author_info">
                               
                                <div className="author_rating">
                                    <div className="rating">
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaRegStarHalfStroke /></a>
                                    </div>
                                    <p>4.8 Ratings <span>(372)</span></p>
                                </div>
                            </div>
                        </div>
                    </div>

                      <div className="single_special_cource">
                        <img src={Project_img_2} className="special_img" alt=""/>
                        <div className="special_cource_text">
                            <a href="course-details.html" class="btn_4">design</a>
                            <h4>$540.00</h4>
                            <a href="course-details.html"> <h3>Restaurent Website design</h3></a>
                            <p>Which whose darkness saying were life unto fish wherein all fish of together called</p>
                            <div className="author_info">
                                
                                <div className="author_rating">
                                    <div className="rating">
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaRegStarHalfStroke /></a>
                                    </div>
                                    <p>4.8 Ratings <span>(1)</span></p>
                                </div>
                            </div>
                        </div>
                    </div>
                      <div className="single_special_cource">
                        <img src={Project_img_2} className="special_img" alt=""/>
                        <div className="special_cource_text">
                            <a href="course-details.html" className="btn_4">Wordpress</a>
                            <h4>$800.00</h4>
                            <a href="course-details.html">  <h3>Wordpress e-commerce</h3> </a> 
                            <p>Which whose darkness saying were life unto fish wherein all fish of together called</p>
                            <div className="author_info">
                               
                                <div className="author_rating">
                                    <div className="rating">
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaStar /></a>
                                        <a href="#"><FaRegStarHalfStroke /></a>
                                    </div>
                                    <p>4.8 Ratings <span>(321)</span></p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>




            <div className="ProjectBox-button-btn">
                <a href="#"><button>See More</button></a>
            </div>
          </div>
        </section>        
    </div>
  )
}

export default ProjectBox;