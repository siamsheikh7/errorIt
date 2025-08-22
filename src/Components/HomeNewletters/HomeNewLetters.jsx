import React from 'react';
import './HomeNewLetters.css';

function HomeNewLetters() {
  return (
    <div>
          <section className='HomeNewletters'>
            <div className="HomeNewletters-sectoin">
                <div className="HomeNewletters-section-box">
                    <div className="HomeNewletters-section-part">
                        <div className="HomeNewletters-section-header">
                            <h1>Join Our Newsletter Now</h1>
                            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolores quis odio <br/> at! Suscipit incidunt repellendus architecto nam atque alias?</p>
                        </div>
                        <div className="HomeNewletters-section-from">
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

export default HomeNewLetters;