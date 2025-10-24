import { AdminPotal } from "../componet/AdminPotal";


export function Homespage() {
   // const navigate = useNavigate();


  return (
    <>
      <main className="">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-20 w-screen h-120">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-5xl md:text-7xl font-bold mb-6">
              Style Meets Innovation
            </h2>
            <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
              Discover our premium collection of stylish t-shirts and
              cutting-edge electronics designed for modern living.
            </p>
            <button
              onClick={() =>  ("/product")}
              className="bg-white text-indigo-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 hover:animate-bounce transform hover:scale-105 transition-all duration-300 shadow-lg "
            >
              Shop Now
            </button>
           

          </div>
        </section>
         <div className="mt-12 mb-10 ml-20">
             <AdminPotal />

            </div>
       
      </main>
    </>
  );
}

/*   
      <main>
        
            <div className="bg-amber-200 h-full ">
               
                <div className="bg-[url('./bg.jpg')] bg-cover bg-center h-screen w-screen ">
                <h1 className="text-blue-500">Style Meets Innovation. </h1> <h5 className="text-green-500 font-extrabold">The Future Of T-shet.</h5>
                <button className="mt-30 bg-white text-indigo-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg">Get Started</button>
                

                    <p className="text-gray-400 text-left">Key Features</p>
                <div className="flex  text-left  gap-8 ml-20 h-50 w-300   ">
                    <div className="border rounded-2xl bg-amber-100 shadow-2xl   hover:bg-gray-100 transform hover:scale-105 transition-all duration-300">
                        <h3 className="font-semibold text-black p-4">Smart Collabrations</h3>
                        <p className="text-gray-500">Collabrat in real time team work suggestions that boost production</p>
                    </div>
                    
                    <div className="border rounded-2xl bg-amber-100 shadow-2xl   hover:bg-gray-100 transform hover:scale-105 transition-all duration-300">
                        <h3 className="font-semibold text-black p-4">Workflow Automation</h3>
                        <p className="text-gray-500">ollabrat in real time team work suggestions that boost production</p>
                    </div>

                    <div className="border rounded-2xl bg-amber-100 shadow-2xl   hover:bg-gray-100 transform hover:scale-105 transition-all duration-300">
                        <h3 className="font-semibold text-black p-4">Insightful Analytics</h3>
                        <p className="text-gray-500">ollabrat in real time team work suggestions that boost production</p>

                    </div>

                    <div className="border rounded-2xl bg-amber-100 shadow-2xl   hover:bg-gray-100 transform hover:scale-105 transition-all duration-300">
                        <h3 className="font-semibold text-black p-4">Secure Cloud Access</h3>
                        <p className="text-gray-500">ollabrat in real time team work suggestions that boost production</p>

                    </div>
                    </div>

                    

                </div>
            </div>
        </main>*/
