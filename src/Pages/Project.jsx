import React from 'react';
import ProjectHero from '../Components/Project/ProjectHero/ProjectHero';
import ProjectInfo from '../Components/Project/ProjectInfo/Projectinfo';
import ProjectShowBox from '../Components/Project/ProjectShowBox/ProjectShowBox';
import LeastedProject from '../Components/Project/LeastedProject/LeastedProject';
import ProjectBox from '../Components/Project/ProjectBox/ProjectBox';
import ProjectBanner from '../Components/Project/ProjectBanner/ProjectBanner';
import ProjectList from '../Components/Project/ProjectList/ProjectList';
import ProjectHome from '../Components/Project/ProjectHome/ProjectHome';


function Project() {
  return (
    <div>
      <ProjectHero />
      <ProjectHome/>
      <ProjectBox/>
      <ProjectBanner/>
      <ProjectList/>
    </div>
  )
}

export default Project;