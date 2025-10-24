import { Link } from "react-router-dom"
import { CiFacebook } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export const Footer = () => {
  return (
    <main>


          {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 w-screen">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-7H5.4M12 18v-4m0 0V6m0 12h6"></path>
                </svg>
                <h3 className="text-xl font-bold">T-Hub</h3>
              </div>
              <p className="text-gray-400">
                Premium fashion and technology for the modern consumer.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4 text-left">Shop</h4>
              <ul className="space-y-2 text-gray-400 text-left grid">
                <Link to="" className="hover:text-white transition-colors">T-Shirts</Link>
                <Link to="" className="hover:text-white transition-colors">Electronics</Link>
                <Link to=""className="hover:text-white transition-colors">New Arrivals</Link>
                <Link to="" className="hover:text-white transition-colors">Best Sellers</Link>
                
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb- text-left">Support</h4>
              <ul className="space-y-2 text-gray-400 text-left grid mt-3">
                  <Link to="" className="hover:text-white transition-colors">Help Center</Link>
                    <Link to="" className="hover:text-white transition-colors">Shopping Info</Link>
                    <Link to="" className="hover:text-white transition-colors"></Link>
                    <Link to="" className="hover:text-white transition-colors">Returns</Link>
                    <Link to="" className="hover:text-white transition-colors">Contact us</Link>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4 text-left">Connect</h4>
              <ul className="space-y-2 text-gray-400 text-left grid">
                  <Link to="" className="hover:text-white transition-colors">Instagram</Link>
                  <Link to="" className="hover:text-white transition-colors">Twitter</Link>
                  <Link to="" className="hover:text-white transition-colors">Facebook</Link>
                  <Link to="" className="hover:text-white transition-colors">YouTube</Link>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <div className="flex gap-3 justify-center mt-4">
              <Link to="#"> <FaXTwitter /> </Link>
              <Link to="#"> <FaInstagram /></Link>
              <Link to="#"><CiFacebook /></Link>
            </div>
            <p className="mt-5">&copy; 2023 T-Hub. All rights reserved.</p>
          </div>
        </div>
      </footer>

    </main>
    
  )
}
