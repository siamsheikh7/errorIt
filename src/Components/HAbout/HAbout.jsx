import React from 'react';
import './HAbout.css';
import count_img from '../../assets/Count.jpg'

function HAbout() {
  return (
    <div>
      <div className="HAbout">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-sm-6 col-md-6 col-12 ">
              <div className="habout-img">
                <img src={count_img} alt="" />

              </div>
            </div>

            <div className="col-lg-6 col-sm-6 col-md-6 col-12 ">
             <div className="habout-text">
              <div className="habout-conatiner-text">
                <div className="habout-header">
                  <h1>Why Our Agency</h1>
                   <hr />
                </div>
                <div className="habout-pera">
                  <p>dolorem eius quae aliquid, quibusdam accusantium tempora voluptatem harum voluptatibus autem id, consequuntur sequi nulla incidunt! Corrupti nisi iusto, eius voluptate quibusdam molestias. Sapiente nobis earum aut assumenda.</p>
                  <p>reiciendis officia tempora neque sed fugit eveniet? Quae consequatur similique incidunt aliquam esse totam velit mollitia iure.</p>
                </div>
                <div className="habout-count-offer">
                  <div className="row">
                    <div className="col-lg-4 col-sm-4 col-md-4 col-12">
                      <div className="habout-clients">
                        <div className="habout-box">
                        <h1>9875</h1>
                        <p>Satisfied Clients</p>
                        </div>
                        <div className="habout-box">
                        <h1>9875</h1>
                        <p>Satisfied Clients</p>
                        </div>
                      </div>

                    </div>
                    <div className="col-lg-4 col-sm-4 col-md-4 col-12">
                       <div className="habout-clients">
                        <div className="habout-box">
                        <h1>7894</h1>
                        <p>project Lunched</p>
                        </div>
                        <div className="habout-box">
                        <h1>7894</h1>
                        <p>project Lunched</p>
                        </div>
                      </div>
                      
                    </div>
                    <div className="col-lg-4 col-sm-4 col-md-4 col-12">
                       <div className="habout-clients">
                        <div className="habout-box">
                        <h1>65</h1>
                        <p>Years Completed</p>
                        </div>
                         <div className="habout-box">
                        <h1>65</h1>
                        <p>Years Completed</p>
                        </div>
                      </div>
                      
                    </div>
                  </div>
                </div>
              </div>
             </div>
            </div>

          </div>
        </div>
      </div>
        

    </div>
  )
}

export default HAbout;