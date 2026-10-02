import { useState } from 'react'
import {motion} from 'framer-motion'
import { useEffect,useRef } from 'react'
import { Link } from 'react-router-dom'
import Menu from './Menu'
import About from './About'
import Contact from './Contact'


function Home() {
  const [count, setCount] = useState(0)
  const videoRef=useRef(null)

  useEffect(()=>{
    videoRef.current.play().catch(()=>{
      console.log("Autoplay Blocked");
    });
  },[]);

  return (
    <>
      <section className='flex items-center justify-center h-screen bg-amber-100 relative overflow-hidden'>
        {/*video background*/}
        
          <motion.video
        className='absolute inset-0 w-full h-full object-cover blur-sm scale-110 md:scale-100'
          ref={videoRef}
          initial={{
          opacity: 0}}
          animate={{opacity: 1}}
          transition={{duration: 2}}
          loop
          muted
          playsInline
          preload='auto'
          
        >
          <source src="/coffee.mp4" type="video/mp4"/>
        </motion.video>
        
        {/*dark overlay*/}
        <div className='absolute inset-0 bg-black/50'></div>

        {/*content*/}
      
        <div className='relative z-20 w-full h-full text-white'>
          <div className="relative z-20 w-full text-white">
  <nav className="fixed top-4 left-4 right-4 md:top-8 md:left-8 md:right-auto bg-white/95 backdrop-blur-md rounded-xl px-6 py-3 shadow-lg border border-stone-200/50">
    
    <div className="flex flex-wrap items-center justify-center md:justify-start gap-8 md:gap-10 lg:gap-14">

      <a 
        href="#about" 
        className="relative py-1 text-[#8B6B2E] hover:text-[#6d5424] text-base md:text-lg font-medium tracking-wide transition-colors duration-200 group"
      >
        About
        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#8B6B2E] transition-all duration-300 ease-out group-hover:w-full" />
      </a>

      <a 
        href="#contact" 
        className="relative py-1 text-[#8B6B2E] hover:text-[#6d5424] text-base md:text-lg font-medium tracking-wide transition-colors duration-200 group"
      >
        Contact
        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#8B6B2E] transition-all duration-300 ease-out group-hover:w-full" />
      </a>

      <a 
        href="#menu" 
        className="text-white bg-[#8B6B2E] hover:bg-[#6d5424] px-5 py-2 rounded-lg text-base md:text-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200 active:scale-95"
      >
        Menu
      </a>

    </div>
  </nav>
</div>

        {/* Hero Content */}
        <div className='flex flex-col items-center md:items-end justify-center h-full px-4 md:px-8 md:pr-16 lg:pr-24 text-center md:text-right pt-20 md:pt-0'>
          <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#8B6B2E] mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >Cloud9 Cafe</motion.h1>
        
        <motion.h2 
          className='text-white text-xl md:text-3xl lg:text-4xl mb-6 max-w-3xl'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Where every cup tells a story
        </motion.h2>
        
        <h3 className='text-lg md:text-2xl lg:text-3xl mb-8 text-[#8B6B2E]'>
          Order yours now!!!
        </h3>
        
        <motion.button 
        whileHover={{scale:1.1 }}
        whileTap={{scale:0.95}}
        className='px-8 md:px-16 py-3 md:py-4 text-lg md:text-xl text-[#8B6B2E] bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-colors font-semibold shadow-lg'>
          View Menu
        </motion.button>
        </div>

        
        </div>
        
      </section>
      <About/>
      <Menu/>
      <Contact/>
    </>
  );
}

export default Home;
