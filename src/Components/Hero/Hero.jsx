import React from 'react';
import './Hero.css';
import header_img from '../../assets/header.png';
import hero_img from '../../assets/hero-2.png';
function hero() {
  return (
    <div>
    <section id="hero" className="hero section light-background">

      <div className="container">
        <div className="row gy-4 justify-content-center justify-content-lg-between">
          <div className="col-lg-5 order-2 order-lg-1 d-flex flex-column justify-content-center">
            <h1 data-aos="fade-up">Create your own<br/>Business website</h1>
            <p data-aos="fade-up" data-aos-delay="100">Our mission is to empower businesses through reliable, scalable, and secure technology solutions. Our success is measured by your success.</p>
            <div className="d-flex" data-aos="fade-up" data-aos-delay="200">
              <a href="#book-a-table" className="btn-get-started">Get Started</a>
              <a href="#" className="glightbox btn-watch-video d-flex align-items-center"><i class="bi bi-play-circle"></i><span>Watch Video</span></a>
            </div>
          </div>
          <div className="col-lg-5 order-1 order-lg-2 hero-img" data-aos="zoom-out">
            <img src={hero_img} className="img-fluid animated" alt=""/>
          </div>
        </div>
      </div>

    </section>


    </div>
  )
}

export default hero;