import React from 'react';
import './ProjectBanner.css';

function ProjectBanner() {
  return (
    <div>
        <section className='ProjectBanner'>
            <div className="container">
                <div className="ProjectBanner-header">
                    <div className="ProjectBanner-section">
                        <div className="ProjectBanner-box">
                            <div className="projectbanner-box-text">                          
                            <h1>Get 25% Discount on your first purchase</h1>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt fugiat<br/> accusamus itaque, ipsa enim porro.Lorem</p>
                            </div>
                            <div className="projectbanner-box-button">
                                <input type="text" placeholder='Enter Your Email' />
                                <button>Purchase</button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>      
    </div>
  )
}

export default ProjectBanner;