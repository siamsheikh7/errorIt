import React from 'react';
import './MessageBox.css';
import { IoIosSettings } from "react-icons/io";
import clients_img from '../../../assets/client_1.png';
import { BsExclamationLg } from "react-icons/bs";

function MessageBox() {
  return (
    <div>
        <section className='MessageBox'>
            <div className="container">
                
                        <div className="clients-details">
                            <div className="clients-details-chat">
                                <div className="clients-details-chat-header">
                                <h1>Chat Box</h1>
                            </div>
                       </div>
                    </div>
                <div className="clients-inbox-details">
                    <div className="clients-inbox-details-navbar-header">
                        <div className="clients-inbox-details-navber-pic">
                            <div className="clients-inbox-details-pic">
                                <img src={clients_img} alt="" />
                            </div>
                            <div className="clients-inbox-details-name">
                                <h1>Admin</h1>
                                <p>Active now</p>
                            </div>

                             <div className="clients-inbox-details-setting">
                            <div className="clients-inbox-details-setting-part">
                                <a href="#"><IoIosSettings /></a>
                                <a href="#"><BsExclamationLg /></a>
                            </div>
                           </div>
                         
                        </div>

                          
                        
                    </div>


                </div>
            </div>
        </section>
        

    </div>
  )
}

export default MessageBox;