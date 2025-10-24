import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function AdminPotal() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function submit(e) {
    e.preventDefault();

    if (email == "admin@gmail.com" && password == "25252525") {
      navigate("/admin");
    } else {
      alert("Invalid cridenti");
    }
  }

  //export const AdminPage = () => {
  return (
    <main className="rounded">
    
      <form action="submit" onSubmit={submit} className="border rounded-r-2xl rounded-bl-2xl w-100 grid gap p-10 h-120 shadow-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600  justify-center">
        <div>
            <h1 className="font-semibold ">Welcome back boss!</h1>
        </div>
        <ul className="grid">
        <label htmlFor="email" className="text-left font-semibold pt-2">Email</label>
        <input
          type="email"
          name="email"
          id="email"
          placeholder="example@gmail.com"
          onChange={(e) => setEmail(e.target.value)}
          required
          className="border indent-2"
        />
        </ul>
       <ul className="grid mt-5">
        
        <label htmlFor="password" className="text-left font-semibold">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          placeholder="●●●●●●●●"
          onChange={(e) => setPassword(e.target.value)}
          required
          className="border indent-2"
        />
        </ul>  
        <button type="submit" className="mt-5 h-13">Submit</button>
      <p>Admin only!</p>
      </form>
    </main>
  );
}
