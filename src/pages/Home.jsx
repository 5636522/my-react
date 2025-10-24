 
import { Footer } from "../componet/Footer";
import { NavBar } from "../componet/NavBar";
import { Homespage } from "./HomePage";
 
 



const Homepage = () => (
  <main>
    <div className="grid ">
      <div>
        <NavBar />
        <Homespage />
       
      </div>
    </div>
    <Footer />
  </main>
);
export default Homepage;