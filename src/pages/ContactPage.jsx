import { useState } from "react";
import { db, signup, logout } from "./Firerbase"; // adjust path if needed
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
//import {createUserWithEmailAndPassword} from "firebase"
import { NavBar } from "../componet/NavBar";
import { Footer } from "../componet/Footer";
import { IoCallOutline } from "react-icons/io5";
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlineEmail } from "react-icons/md";
  

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [formMessage, setFormMessage] = useState("");
  const [logoutMessage, setLogoutMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await signup(email, password);

      await addDoc(collection(db, "contacts"), {
        name,
        email,
        subject,
        message,
        createdAt: serverTimestamp(),
      });

      setFormMessage("✅ Form submitted successfully!");

      // Reset form
      setName("");
      setEmail("");
      setPassword("");
      setSubject("");
      setMessage("");

      // Clear success after 3s
      setTimeout(() => setFormMessage(""), 3000);
    } catch (error) {
      console.error("Error:", error.message);
      setFormMessage("Oops " + error.message);
      setTimeout(() => setFormMessage(""), 5000);
    }
  };

  // Handle logout
  const handleLogout = async () => {
    try {
      await logout();
      setLogoutMessage("✅ Logged out successfully!");
      setTimeout(() => setLogoutMessage(""), 3000);
    } catch (error) {
      console.error("Logout error:", error.message);
      setLogoutMessage("Oops! " + error.message);
      setTimeout(() => setLogoutMessage(""), 5000);
    }
  };

  return (
    <main className="h-230 w-screen bg-gray-200 ">
      <NavBar />
      <h1 className="text-black mt-3">Contact</h1>
      <ul className="mt-3 mb-8 text-black"><h2>FOR MORE ENQUIRIES FILL IN THE FORM OR CONTACT ME</h2></ul>

      <code className="flex gap-">

  
      <div className="max-w-2xl mx-auto p-6 bg-white text-black text-left shadow-lg rounded-2xl  ml-16  mb-5">
         

        <form onSubmit={handleSubmit} className="space-y-4 ">
          <div>
            <label className="block font-medium">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border px-3 py-2 rounded border-gray-300"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="flex gap-6">
          <div>
            <label className="block font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-75 border px-3 py-2 rounded border-gray-300"
              placeholder="example@email.com"
              required
            />
          </div>

          <div>
            <label className="block font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-75 border px-3 py-2 rounded border-gray-300"
              placeholder="Enter your password"
              required
            />
          </div>
          </div>

          <div>
            <label className="block font-medium">Phone number</label>
            <input
              type="tel"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full border px-3 py-2 rounded border-gray-300"
              placeholder="+233 xxx xxx xxx"
              required
            />
          </div>

          <div>
            <label className="block font-medium border-gray-300">Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border px-3 py-2 rounded border-gray-300"
              rows={4}
              placeholder="Enter your message...."
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition font-"
          >
            Send Message
          </button>
        </form>

        {formMessage && (
          <div className="mt-4 text-center font-medium text-green-700">
            {formMessage}
          </div>
        )}

        {/* Logout section */}
        <div className="mt-6 text-center">
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
          {logoutMessage && (
            <p className="mt-2 text-red-600 font-medium">{logoutMessage}</p>
          )}
        </div>
      </div>

      <section className="max-w-2xl w-130 mx-auto p-6 bg-white text-black text-left shadow-lg rounded-2xl   mb-5 gap-5">
        <main className="grid gap-9 ml-6">
        <div className="flex gap-2">          
          <IoLocationOutline />
        <ul>
          <ul className="text font-bold">Address</ul>
          <p>GWOLLU-NEW-TOWN:AH-1312-2480</p>
        </ul>
        </div>

        <div className="flex gap-2">
          <IoCallOutline />
        <ul>
          <ul className="text font-bold">Call Me</ul>
          <p>+233 599630620</p>
        </ul>
        </div>

        <div className="flex gap-2">
          <MdOutlineEmail />
          <ul>
          <ul className="text font-bold">Email Me</ul>
          <p>wuniliabdul@gmail.com</p>
          </ul>
        </div>

        <div className="w-full max-w-3xl mx-auto text-black">
        <iframe title="shop-location" src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d48389.78314118045!2d-74.006138!3d40.710059!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a22a3bda30d%3A0xb89d1fe6bc499443!2sDowntown%20Conference%20Center!5e0!3m2!1sen!2sus!4v1676961268712!5m2!1sen!2sus" frameborder="0" allowFullScreen="" loading="lazy" className="w-full h-90 rounded-lg shadow-lg ">

        </iframe>
        </div>

       </main>
      </section>
       </code>
       
      <Footer />
    </main>
  );
}

export default ContactPage;




 