import { createBrowserRouter } from "react-router-dom";
import Homepage from "./pages/Home";
import ContactPage from "./pages/ContactPage"; 
import { MobileNav } from "./pages/uknow";
import ProductPage from "./pages/ProductPage";
import AboutPage from "./pages/AboutPage";
import { Footer } from "./componet/Footer";
import { AdminPage } from "./componet/AdimPage";
 
 



const router = createBrowserRouter([
    {path:"/",element: <Homepage /> },
    {path:"/about",element: <AboutPage /> },
    {path:"/product",element: <ProductPage /> },
    {path:"/admin",element: <AdminPage /> },
    {path:"/contact",element: <ContactPage /> },
    {path:"/solution",element: <MobileNav /> },
    {path:"/footer",element: <Footer /> },

]);





export default router