import React from 'react'
import ContactHero from '../Components/Contact/ContactHero/ContactHero'
import ContactInfo from '../Components/Contact/ContactInfo/ContactInfo';
import ContactFrom from '../Components/Contact/ContactFrom/ContactFrom';

function Contact() {
  return (
    <div>
      <ContactHero/>
      <ContactInfo/>
      <ContactFrom/>
    </div>
  )
}

export default Contact;