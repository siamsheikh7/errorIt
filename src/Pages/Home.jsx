import React from 'react';
import Hero from '../Components/Hero/Hero';
import HAbout from '../Components/HAbout/HAbout';
import Services from '../Components/Services/Services';
import Banner from '../Components/Banner/Banner';
import ClientsReviews from '../Components/ClientsReviews/ClientsReviews';
import WorkPreviews from '../Components/WorkPreviews/WorkPreviews';
import Blog from '../Components/Blog/Blog';
import HomeNewLetters from '../Components/HomeNewletters/HomeNewLetters';


const Home=()=> {
  return (
    <div>
        <Hero/>
        <HAbout/>
        <Services />
        <Banner/>
        <ClientsReviews/>
        <WorkPreviews/>
        <HomeNewLetters/>        
        <Blog/>
        
    </div>
  )
}

export default Home;