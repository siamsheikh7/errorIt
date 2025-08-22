import React from 'react';
import './AboutHero.css';

function AboutHero() {
  return (
    <div>
         <section className="breadcrumb-section set-bg" data-setbg="img/breadcrumb.jpg">
        <div className="container">
            <div className="row">
                <div className="col-lg-12 text-center">
                    <div className="breadcrumb__text">
                        <h2>Our About</h2>
                        <div className="breadcrumb__option">
                            <a href="">Home</a>
                            <span>About</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    </div>
  )
}

export default AboutHero;