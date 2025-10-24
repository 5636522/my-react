import { Footer } from "./Footer";
import { NavBar } from "./NavBar";

const SolutionPage = () => (
  <main>
    <NavBar />

    <div className="flex items-center justify-center bg-[url('./about.jpg')] h-screen w-screen">
    <h1 className="text-4xl font-bold text-gray-800">solution</h1>
    </div>

    <Footer />
  </main>
);
export default SolutionPage