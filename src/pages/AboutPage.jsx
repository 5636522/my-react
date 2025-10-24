 
 
import { Footer } from "../componet/Footer";
import { NavBar } from "../componet/NavBar";
 
//import { useState } from "react";

const AboutPage = () => (
  //const [open, setOpen] = useState(false):
  <main>
    <NavBar />
    <main className="bg-white w-screen h-550">

      <div className=" bg-[url('./show.jpg')] h-150">
      <ul className="">
        <h1 className="pt-25 font-bold text-blue-600">About us</h1>
        <h2 className="text-blue-600 font-bold">Discover the story behind our brand and what makes us unique </h2>
      </ul>
      </div>

    
      <section className="h-130 bg-white">
      <div className="flex  text-black bg-gray-200 h-135 ml-30 mt-10 rounded-2xl w-300 hover:bg-red-200 hover:scale-105 transition-all duration-300 shadow-lg">
        <img src="bgt.jpg" alt="t-sheit" className="ml-10 mt-10 h-110 rounded-2xl  hover:scale-105 transition-all duration-300 shadow-lg"/>
        <ul className="w-180 ml-10 bg-">
        <h2 className="text-black font-extrabold ml-10 mt-10 text-left">Our Story</h2>
        <p className="mt-2 text-left">We started our journey with a simple mission: to bring premium quality products at affordable prices. What began as a small idea has grown into a community of thousands of happy customers worldwide.</p>
        <p className="mt-4 text-left">Every product is designed with care, keeping sustainability and innovation at the heart of everything we do.</p>
        </ul>
      </div>

      </section>

     
      <div className="text-black bg-gray-100 rounded-2xl w-300 h-80 ml-30 shadow-2xl">
        <h2 className="font-bold mt-30">Our Core Values</h2>
        <div className="flex gap-16 text-left ml-8 pt-20 ">

          <ul className="w-80 p-5 bg-gray-200 h-40 rounded-2xl items-center justify-center hover:scale-105 transition-all duration-300">
          <ul className="font-bold ml-16 mt-3">💎 Quality</ul>
          <p>Only the best materials and craftsmanship go into our products.</p>
          </ul>

          <ul className="w-80 p-5 bg-gray-200 h-40 rounded-2xl items-center justify-center hover:scale-105 transition-all duration-300">
          <ul className="font-bold mt-3 ml-16">🌱 Sustainability</ul>
          <p>Eco-friendly packaging and responsible sourcing for a better tomorrow.</p>
          </ul>

          <ul className="w-80 p-5 bg-gray-200 h-40 rounded-2xl items-center justify-center hover:scale-105 transition-all duration-300">
          <ul className="font-bold ml-16 mt-3">❤ Customer First</ul>
          <p>Your happiness is our top priority. Always.</p>
          </ul>
        </div>
      </div>

      {/* My Team*/}
      <section>
        <div className="text-black mt-20 ">
    <h2 className="font-extrabold">Meet the Team</h2>
    <div className="flex justify-items-center justify-center gap-26 mt-20">

      <div className="bg-gray-100 shadow-2xl rounded-2xl h-70 w-80 p-5">
        <img src="CEO.jpg" alt="Founder" className="h-40 w-40 rounded-full mx-auto shadow-lg"/>
        <h3 className="font-bold">Abdul Wunili</h3>
        <p>Founder & CEO</p>
         <details>
          <summary>.Read me</summary>
          <p className="bg-blue-100 text-left rounded-2xl p-2 font-serif">I started this company with one goal in mind to provide high-qality product at fair prices,while
          making online shooping simple and fun.Thank you for being part of our journey!</p>
        </details>  
      </div>

      <div className="bg-gray-100 shadow-2xl rounded-2xl h-70 w-80 p-5">
        <img src="/new/long7.jpg" alt="Designer" className="h-40 w-40 mx-auto rounded-full shadow-lg "/>
        <h3 className="font-bold">Sophia Lee</h3>
        <p>Head of Design</p>
        <details>
          <summary>.Read me</summary>
          <p className="bg-blue-100 text-left rounded-2xl p-2 font-serif">Design load</p>
        </details>
      </div>

      <div className="bg-gray-100 shadow-2xl rounded-2xl h-70 w-80 p-5">
        <img src="john.jpg" alt="Marketing" className="h-40 w-40  shadow-lg mx-auto rounded-full"/>
        <h3 className="font-bold">James Carter</h3>
        <p>Marketing Lead</p>
        <details>
          <summary>.Read me</summary>
          <p className="bg-blue-100 text-left rounded-2xl p-2 font-serif">Market king</p>
         </details> 
      </div>
    </div>
  </div>


      </section>
      <button className="hover:scale-105 transition-all duration-300 mt-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:from-purple-700 hover:to-blue-700 ">Shop Now 🛒</button>
    </main>
    <Footer />
    
    </main>
 
);
export default AboutPage



/* 
<div className="bg-[url('./about.jpg')] bg-cover bg-center h-screen w-screen">
    <div className="pt-10 text-amber-200 w-screen ">
      <h1>Your Business, Our Solutions</h1>
      <p>Website Development, E-commerce,</p>
      <p>Digital Marking</p>
      <button className="pt-10">Learn More</button>
      </div>
      </div>

         <div className="flex pt-5 gap-5 ">

        <div className="border rounded-2xl text-left text-gray-400 pt-10 bg-amber-100">
          <h2 className="text-black font-semibold ">Web Development</h2>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          <button>Learn More</button>
        </div>


        <div className="border rounded-2xl text-left text-gray-400 pt-10 bg-amber-100">
          <h2 className="text-black font-semibold ">Digital Marketinng</h2>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
          <button>Learn More</button>
        </div>

        <div className="border rounded-2xl text-left text-gray-400 pt-10 bg-amber-100 ">
          <h2 className="text-black font-semibold ">Ethical Hacking</h2>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit.
          <button className="">Learn More</button>
        </div>

             
                
        </div>
        <div className="text-left">
          <a href="">Privacy Policy Terms of Service</a>
     
         </div> */