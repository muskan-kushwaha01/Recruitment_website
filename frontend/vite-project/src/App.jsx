import React from 'react'
import LandingPage from './pages/Landingpage'
import AboutUs from './pages/AboutUs';
import Perks from './pages/perks';
import Domain from './pages/Domain';
import Faq from './pages/FAQ';
import DomainSelection from './pages/DomainSelect';



const App = () => {
  return (
    <div  className=''>
     {/* <LandingPage  />
      <AboutUs/>
      <Perks />
      <Domain />
      <Faq />
*/}
<DomainSelection/>

     
    </div>
  )
}

export default App
