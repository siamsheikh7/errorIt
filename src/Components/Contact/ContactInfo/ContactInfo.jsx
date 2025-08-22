import React from 'react';
import './ContactInfo.css';
import { FaPhone } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { IoTime } from "react-icons/io5";
import { CgMail } from "react-icons/cg";

function ContactInfo() {
  return (
    <div>
    <section className="contact spad">
        <div className="container">
            <div className="row">
                <div className="col-lg-3 col-md-3 col-sm-6 text-center">
                    <div className="contact__widget">
                        <span className="icon_phone"><FaPhone /></span>
                        <h4>Phone</h4>
                        <p>+8801305-207045</p>
                    </div>
                </div>
                <div className="col-lg-3 col-md-3 col-sm-6 text-center">
                    <div className="contact__widget">
                        <span className="icon_pin_alt"><FaLocationDot /></span>
                        <h4>Address</h4>
                        <p>Dhaka, Bangladesh</p>
                    </div>
                </div>
                <div className="col-lg-3 col-md-3 col-sm-6 text-center">
                    <div className="contact__widget">
                        <span className="icon_clock_alt"><IoTime /></span>
                        <h4>Open time</h4>
                        <p>10:00 am to 23:00 pm</p>
                    </div>
                </div>
                <div className="col-lg-3 col-md-3 col-sm-6 text-center">
                    <div className="contact__widget">
                        <span className="icon_mail_alt"><CgMail /></span>
                        <h4>Email</h4>
                        <p>siamahmed363674@gmail.com</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    </div>
  )
}

export default ContactInfo;