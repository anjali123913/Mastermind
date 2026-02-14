// import React from 'react'
// import Navbar from './components/Navbar'
// import FilterSection from './pages/Hero'
// import AboutSection from './pages/AboutSection'
// import FAQSection from './pages/FAQSection'
// import CompletePage from './pages/CompletePage'

// export default function App() {
//   return (
//     <div>
//       <Navbar/>
//         <FilterSection/>
//       <div className='w-2/3 flex flex-col my-10 items-center justify-center mx-auto'>
//       <AboutSection/>
//       <FAQSection/>
      
//       </div>
//       <CompletePage/>
//     </div>
//   )
// }



import React from 'react'
import Navbar from './components/Navbar'
import FilterSection from './pages/Hero'
import AboutSection from './pages/AboutSection'
import FAQSection from './pages/FAQSection'
import CompletePage from './pages/CompletePage'

export default function App() {
  return (
    <div className="overflow-x-hidden">

      <Navbar />


      {/* Responsive Container */}
      <div className="
        w-full 
        px-4 
        sm:px-6 
        md:w-[90%] 
        lg:w-[80%] 
        xl:w-[70%] 
        mx-auto 
        my-10
      ">
      <FilterSection />

        <AboutSection />
        <FAQSection />
      </div>

      <CompletePage />

    </div>
  )
}
