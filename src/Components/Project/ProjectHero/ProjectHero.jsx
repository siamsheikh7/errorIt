import React from 'react';
import './ProjectHero.css';

function ProjectHero() {
  return (
    <div>
    <section className="breadcrumb-section set-bg" data-setbg="img/breadcrumb.jpg">
        <div className="container">
            <div className="row">
                <div className="col-lg-12 text-center">
                    <div className="breadcrumb__text">
                        <h2>Our Project</h2>
                        <div className="breadcrumb__option">
                            <a href="">Home</a>
                            <span>Project</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    </div>
  )
}

export default ProjectHero;