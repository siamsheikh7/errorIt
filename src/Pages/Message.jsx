import React from 'react';
import MessageHero from '../Components/Message/MessageHero/MessageHero';
import MessageInfo from '../Components/Message/MessageInfo/MessageInfo';
import MessageBanner from '../Components/Message/MessageBanner/MessageBanner';
import MessageAbout from '../Components/Message/MessageAbout/MessageAbout';
import MessageBox from '../Components/Message/MessageBox/MessageBox';

function Message() {
  return (
    <div>
      <MessageHero/>
      <MessageAbout/>
      <MessageBox/>

    </div>
  )
}

export default Message;