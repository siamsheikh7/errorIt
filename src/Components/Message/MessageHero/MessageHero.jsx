import React from 'react';
import './MessageHero.css';

function MessageHero() {
  return (
    <div>
    <section className="breadcrumb-section set-bg" data-setbg="img/breadcrumb.jpg">
        <div className="container">
            <div className="row">
                <div className="col-lg-12 text-center">
                    <div className="breadcrumb__text">
                        <h2>Send Message</h2>
                        <div className="breadcrumb__option">
                            <a href="">Home</a>
                            <span>Message</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
        
    </div>
  )
}

export default MessageHero;