import React from 'react'
import LandingPage from './pages/Landingpage'
import AboutUs from './pages/AboutUs';
import Perks from './pages/perks';


const App = () => {
  return (
    <div  className=''>
      <LandingPage  />
      <AboutUs/>
      <Perks />
      {/* <Domain/> */}
    </div>
  )
}

export default App
