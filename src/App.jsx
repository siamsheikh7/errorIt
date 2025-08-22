import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Navbar from './Components/Navbar/Navbar';
import Home from './Pages/Home';
import Footer from './Components/Footer/Footer';
import { Route, Routes,BrowserRouter } from 'react-router-dom';
import Service from './Pages/Service';
import Project from './Pages/Project';
import About from './Pages/About';
import Message from './Pages/Message';
import Contact from './Pages/Contact';
import CheckOuts from './Pages/CheckOuts';

function App() {

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/Service' element={<Service />} />
      <Route path='/Project' element={<Project />} />
      <Route path='/About' element={<About />} />
      <Route path='/Message' element={<Message />} />
      
      <Route path='/Contact' element={<Contact />} />

       
    </Routes>
    <Footer/>
    </BrowserRouter>
  

    
    
   

    </>
  )
}

export default App;
