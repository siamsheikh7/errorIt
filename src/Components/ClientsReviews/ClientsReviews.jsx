import React from 'react';
import './ClientsReviews.css';
import clients_img from '../../assets/client_1.png';
import { AiOutlineLike } from "react-icons/ai";
import { BsReply } from "react-icons/bs";
import { IoMdTime } from "react-icons/io";

const ClientsReviews=()=> {
  return (
    <div>
        <section className='ClientsReviews'>
            <div className="container">
                <div className="Reviews-header">
                    <div className="reviews-sub-header">
                        <p>Our Clients</p>
                    </div>
                    <div className="revieews-main-header">
                        <h1>Our Trusted Clients Review's</h1>
                        <hr />
                    </div>
                    <div className="reviews-pera">
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi obcaecati fugit amet, eum dolorem excepturi earum sint repellat omnis ipsam!</p>
                    </div>
                </div>
              <div className="leasted-clients">              
                    <div className="leasted-reviews">
                    <h1>Leasted Reviews</h1>
                    <hr />
                   </div>                      
                </div>   
                <div className="row">
                    <div className="clients-comments">
                        <div className="clients-reviews-comments">
                            <div className="clients-img">
                                <img src={clients_img} alt="" />
                            </div>
                            <div className="clients-information">
                                <h1>Jhon Walk</h1>
                                <div className="clients-com">
                                    <p>Nice work, Really good experience Lorem ipsum dolor sit amet consectetur, adipisicing elit. Assumenda dicta vero neque molestiae dolore ipsam.</p>
                                </div> 
                                <div className="clients-feedback">
                                    <div className="clients-reviews-feedback">
                                        <div className="clients-post-time">
                                            <p><IoMdTime /> 1H</p>
                                        </div>
                                        <div className="clints-like-option">
                                           <i><AiOutlineLike /></i> 
                                        </div>
                                        <div className="clients-reply-option">
                                           <i> <BsReply /></i>
                                        </div>
                                        <div className="total-like">
                                            <p>3212</p>
                                        </div>
                                    </div>                                   
                                </div>  
                                 <div className="admin-reply">
                                <div className="admin-reply-part">
                                    <div className="admin-img">
                                        <img src={clients_img} alt="" />
                                    </div>
                                    <div className="admin-information">
                                        <h1>Admin</h1>
                                         <div className="admin-com">
                                         <p>Thannks You</p>
                                         </div> 
                                    </div>
                                </div>
                              </div> 
                            </div>
                        </div>
                    </div>                  
                </div> 

                   <div className="row">
                    <div className="clients-comments">
                        <div className="clients-reviews-comments">
                            <div className="clients-img">
                                <img src={clients_img} alt="" />
                            </div>
                            <div className="clients-information">
                                <h1>Jhon Walk</h1>
                                <div className="clients-com">
                                    <p>Nice work, Really good experience Lorem ipsum dolor sit amet consectetur, adipisicing elit. Assumenda dicta vero neque molestiae dolore ipsam.</p>
                                </div> 
                                <div className="clients-feedback">
                                    <div className="clients-reviews-feedback">
                                        <div className="clients-post-time">
                                            <p><IoMdTime /> 1H</p>
                                        </div>
                                        <div className="clints-like-option">
                                           <i><AiOutlineLike /></i> 
                                        </div>
                                        <div className="clients-reply-option">
                                           <i> <BsReply /></i>
                                        </div>
                                        <div className="total-like">
                                            <p>3212</p>
                                        </div>
                                    </div>                                   
                                </div>  
                                 <div className="admin-reply">
                                <div className="admin-reply-part">
                                    <div className="admin-img">
                                        <img src={clients_img} alt="" />
                                    </div>
                                    <div className="admin-information">
                                        <h1>Admin</h1>
                                         <div className="admin-com">
                                         <p>Thannks You</p>
                                         </div> 
                                    </div>
                                </div>
                              </div> 
                            </div>
                        </div>
                    </div>                  
                </div> 



             <div className="clients-reviews-btn">
                <div className="clients-btn">
                    <a href="#"><button>See More Reviews</button></a>
                </div>
             </div>

            </div>
        </section>

    </div>
  )
}

export default ClientsReviews;