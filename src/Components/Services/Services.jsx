import React from 'react';
import './Services.css';
import services_1 from '../../assets/About-2.png';
import services_2 from '../../assets/About-3.png';
import services_3 from '../../assets/About-4.png';
import services_4 from '../../assets/About-5.png';


const Services=()=> {
  return (
    <div>
        <section className='Services'>
            <div className="container">
                <div className="Services-header">
                    <div className="Services-p">
                        <p>Our Sevices</p>
                    </div>
                    <div className="services-header-h1">
                        <h1>Services We Offers</h1>
                        <hr />
                    </div>
                    <div className="services-pera">
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa, praesentium. Eveniet fugit ipsa, porro saepe nemo necessitatibus corporis molestias quis iste aliquid, obcaecati unde harum.</p>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-4 col-sm-6 col-md-6 col-12">
                        <div className="Services-box">
                            <div className="Services-box-size">
                                <div className="services-img">
                                    <img src={services_1} alt="" />                                   
                                </div>
                                <div className="services-box-text">
                                    <div className="services-h">
                                    <h1>Website Design</h1>  
                                    </div> 
                                    <div className="services-pera">
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea praesentium dolor magni at eius nobis!</p>                         
                                    </div> 
                                    <div className="services-btn">
                                        <a href="#"><button>See More</button></a>
                                    
                                    </div>                                
                                </div>
                            </div>
                        </div>

                           <div className="Services-box">
                            <div className="Services-box-size">
                                <div className="services-img">
                                    <img src={services_1} alt="" />                                   
                                </div>
                                <div className="services-box-text">
                                    <div className="services-h">
                                    <h1>Web Development</h1>  
                                    </div> 
                                    <div className="services-pera">
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea praesentium dolor magni at eius nobis!</p>                         
                                    </div>   
                                     <div className="services-btn">
                                        <a href="#"><button>See More</button></a>
                                    
                                    </div>                                
                                </div>
                            </div>
                        </div>

                    </div>

                      <div className="col-lg-4 col-sm-6 col-md-6 col-12">
                        <div className="Services-box">
                            <div className="Services-box-size">
                                <div className="services-img">
                                    <img src={services_1} alt="" />                                   
                                </div>
                                <div className="services-box-text">
                                    <div className="services-h">
                                    <h1>CMS</h1>  
                                    </div> 
                                    <div className="services-pera">
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea praesentium dolor magni at eius nobis!</p>                         
                                    </div>  
                                     <div className="services-btn">
                                        <a href="#"><button>See More</button></a>
                                    
                                    </div>                                 
                                </div>
                            </div>
                        </div>

                         <div className="Services-box">
                            <div className="Services-box-size">
                                <div className="services-img">
                                    <img src={services_1} alt="" />                                   
                                </div>
                                <div className="services-box-text">
                                    <div className="services-h">
                                    <h1>SEO</h1>  
                                    </div> 
                                    <div className="services-pera">
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea praesentium dolor magni at eius nobis!</p>                         
                                    </div> 
                                     <div className="services-btn">
                                        <a href="#"><button>See More</button></a>
                                    
                                    </div>                                  
                                </div>
                            </div>
                        </div>

                    </div>

                      <div className="col-lg-4 col-sm-6 col-md-6 col-12">
                        <div className="Services-box">
                            <div className="Services-box-size">
                                <div className="services-img">
                                    <img src={services_1} alt="" />                                   
                                </div>
                                <div className="services-box-text">
                                    <div className="services-h">
                                    <h1>Hosting</h1>  
                                    </div> 
                                    <div className="services-pera">
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea praesentium dolor magni at eius nobis!</p>                         
                                    </div> 
                                     <div className="services-btn">
                                        <a href="#"><button>See More</button></a>
                                    
                                    </div>                                  
                                </div>
                            </div>
                        </div>
                                <div className="Services-box">
                            <div className="Services-box-size">
                                <div className="services-img">
                                    <img src={services_1} alt="" />                                   
                                </div>
                                <div className="services-box-text">
                                    <div className="services-h">
                                    <h1>App Development</h1>  
                                    </div> 
                                    <div className="services-pera">
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea praesentium dolor magni at eius nobis!</p>                         
                                    </div>  
                                     <div className="services-btn">
                                        <a href="#"><button>See More</button></a>
                                    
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

export default Services;