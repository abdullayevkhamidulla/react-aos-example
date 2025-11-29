import AOS from 'aos';
import { useEffect } from 'react';

import 'aos/dist/aos.css';
import './App.css'

function App() {
  useEffect(() => {
    AOS.init({
      duration: 2000, 
      once: true, 
    });
    AOS.refresh(); 
  }, []);
  // react 
  return (
    <>
        <div data-aos="zoom-in-left" style={{
          width: "200px",
          height: "100px",
          backgroundColor:"orange"

        }}>
        
          
        </div>
        <div data-aos="flip-left"
     data-aos-easing="ease-out-cubic"
     data-aos-duration="2000" style={{
          width: "200px",
          height: "100px",
          backgroundColor:"orange",
          marginTop:"20px"


        }}>
        
          
        </div>
        <div data-aos="zoom-in-right" style={{
          width: "200px",
          height: "100px",
          backgroundColor:"orange",
          marginTop:"20px"

        }}>
        
          
        </div>

    </>
  )
}

export default App
