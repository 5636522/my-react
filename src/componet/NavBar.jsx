import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogin = () => {
  
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 w-screen">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-25">
        
          <div className="flex items-center space-x-2">
            <svg
              className="w-8 h-8 text-indigo-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 3h2l.4 2M7 13h10l4-7H5.4M12 18v-4m0 0V6m0 12h6"
              ></path>
            </svg>
            <h1 className="text-xl font-bold text-black">T-Hub</h1>
          </div>

         
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/product">Product</Link>
            <Link to="/contact">Contact</Link>
            <button on
                
              className="ml-4 px-4 py-1 bg-green-500 text-white rounded"
            >
              Login
            </button>
          </div>
 
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-2xl p-2 focus:outline-none"
            >
              {isOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

       <div className="w-30">

        {isOpen && (
          <div className="md:hidden mt-2 space-y-2 grid gap-3">
            <Link onClick={() => setIsOpen(false)} to="/">
              Home
            </Link>
            <Link onClick={() => setIsOpen(false)} to="/about">
              About
            </Link>
            <Link onClick={() => setIsOpen(false)} to="/product">
              Product
            </Link>
            <Link onClick={() => setIsOpen(false)} to="/contact">
              Contact
            </Link>
            <button
              onClick={() => {
                setIsOpen(false);
                handleLogin();
              }}
              className="px-4 py-1 bg-green-500 text-white rounded"
            >
              Login
            </button>
          </div>
        )}
       </div>
      </div>
    </nav>
  );
};











/*import { Link } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { useState } from "react";
 

export const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <main>
      <div className="flex gap-3 border h-25 p-10 w-screen bg-white shadow-md sticky top-0 z-50">
        <div className=" flex items-center space-x-2">
          <svg
            className="w-15 h-20 text-indigo-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M3 3h2l.4 2M7 13h10l4-7H5.4M12 18v-4m0 0V6m0 12h6"
            ></path>
          </svg>
          <h1 className="ml-10 text-black mb-4 font-bold">T-Hub</h1>

          <div className="ml-100 flex gap-5">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/product">Product</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <button onClick={Navigate} className="ml-auto h-10 bg-green-500">
            Login
          </button>
        </div>
      </div>

      <button className="md:hidden text-2xl" onClick={() => setIsOpen(!isOpen)}>
        ⇶{" "}
      </button>
      {isOpen && (
        <div className="ml-100 grid gap-5">
          <Link to="/">Home</Link>
          <Link to="/about">About </Link>
          <Link to="/product">Product</Link>
          <Link to="/contact">Contact</Link>
        </div>
      )}
    </main>
  );
};*/
