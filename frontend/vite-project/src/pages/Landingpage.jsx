import React from 'react'

const LandingPage = () => {
  return (
    
    <div className='fade-in'>
        <nav className='flex justify-center items-center pt-8 pb-8 '>
            <div className='flex w-[17%] ml-[6vw]'>
                <h3 className=' text-3xl font1 '>Internware</h3>
            </div>
           <div className='w-[80%]'>
                <ul className='flex font1 text-[20px] items-center justify-center ml-[5vw]'>
                    <li className='ml-[3vw]'>Home</li>
                    <li className='ml-[3vw]'>About us</li>
                    <li className='ml-[3vw]'>Perks</li>
                    <li className='ml-[3vw]'>Domain</li>
                    <li className='ml-[3vw]'>FAQ</li>
                </ul>

            </div>
            <div className='w-[20%] '>
                <h3 className='w-[9vw] h-[5vh] font1 rounded-md border-2 border-black-500 text-center text-[20px]' >get in touch</h3>

            </div>
            
        </nav>
        
        
        
        <div className="flex items-center justify-center h-screen">
        <main className='mt-[15vh] '>
            <div className='flex justify-center items-center'>
                <img src='/src/assets/lines.png' className='absolute top-45 left-80 text-center h-[12vh] comma'></img>
                <h1 className='text-5xl font-bold mr-9 font2'>Find</h1>
                <div>
                    <img src='/src/assets/cp.png' className='h-[15vh] rounded-full  animation1'></img>
                </div>
                <h1 className='text-5xl font-bold ml-9 font2'>Opportunity</h1>
            </div>
            <div className='flex justify-center items-center'>
                <h1 className='text-5xl font-bold mr-9 font2'>Learn , Build </h1>
                <img src='/src/assets/books.png'className='h-[13vh]'></img>
                
                <h1 className='text-5xl font-bold mr-9 font2 ml-7'>Grow</h1>
                <img src='/src/assets/s1.png' className='h-[11vh] w-[12vw] rounded-full animation1'></img>
                <img src='/src/assets/line2.png' className='absolute top-105 left-67 text-center h-[20vh] comma'></img>
            </div>
            <div className='pt-5'>
                <p className='text-center font2 font-medium text-2xl'>Do you want to learn techniques that will make your</p>
                <p className='text-center font2 font-medium text-2xl'>day job or starting a new position easier?</p>
            
            </div>
            <div className='flex justify-center items-center mt-[8vh]'>
                <button className='w-[9vw] h-[5vh] font1 rounded-md border-2 border-black-500 text-center mr-8 btn-primary'  >Login</button>
                <button className='w-[9vw] h-[5vh] font1 rounded-md border-2 border-black-500 text-center btn-primary' >Sign up</button>
            </div>
            <div className='flex justify-center items-center'>
                <img src='/src/assets/btimg.png' className='absolute top-90 right-0  text-center floating '></img>
            </div>
        </main>
        </div>
    </div>
  )
}


export default LandingPage
