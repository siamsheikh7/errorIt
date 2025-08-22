import React from 'react';
import './AboutNewletters.css';


function AboutNewletters() {
  return (
    <div>
        <section className='AboutNewletters'>
            <div className="AboutNewletters-sectoin">
                <div className="AboutNewletters-section-box">
                    <div className="AboutNewletters-section-part">
                        <div className="AboutNewletters-section-header">
                            <h1>Join Our Newsletter Now</h1>
                            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolores quis odio <br/> at! Suscipit incidunt repellendus architecto nam atque alias?</p>
                        </div>
                        <div className="AboutNewletters-section-from">
                            <input type="text" placeholder='Enter Your Email' />
                            <button>Subscribe</button>
                        </div>                        
                    </div>
                </div>
            </div>
        </section>
        

    </div>
  )
}

export default AboutNewletters;