import React from 'react';
import './Banner.css';
import Banner_img from '../../assets/project.png';

const Banner=()=> {
  return (
    <div>
        <section className='Banner'>
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 col-sm-6 col-md-6 col-12">
                        <div className="banner-text">
                            <div className="banner-h">
                                <h1>Makings Business Website Accesible to All</h1>
                                <hr />
                            </div>
                            <div className="banner-pera">
                                <p>adipisicing elit. Magni saepe, assumenda ad impedit deleniti necessitatibus.</p>
                                <p className="2nd-text">
                                    praesentium assumenda blanditiis modi recusandae, corrupti alias deserunt cumque magni, vel fugit tempora iure. Quae provident error hic. Eligendi, error aut?
                                </p>
                            </div>
                            <div className="banner-btn">
                                <a href="#"><button>Get Started</button></a>
                            </div>
                        </div>

                    </div>
                     <div className="col-lg-6 col-sm-6 col-md-6 col-12">
                        <div className="Banner-img">
                            <img src={Banner_img} alt="" />

                        </div>
                        
                    </div>

                </div>
            </div>
        </section>


    </div>
  )
}

export default Banner;