import { Footer } from "./Footer";
import { NavBar } from "./NavBar";

const PortforlioPage = () => (

    <main>
      <NavBar />
  <div className="grid gap-20 bg-[url('./por.jpg')] h-280 w-screen p-5 text-black">
    <div className="">

    <h1>Our Portfolio</h1>
    <h4 className="p-4">Showcasing successful collaborations and innovative solutions</h4>
  <div className=" ">
    <ul className=" flex gap-4 ml-20 p-7">
    <button>All projects</button>
    <button>collaborations</button>
    <button>Automations</button>
    <button>Analytics</button>
    <button>security</button>
    </ul>
    <section className="grid gap-10 text-left p-9">
      <div className="flex gap-10 ml-30 ">
      <div className="grid border w-70 rounded-2xl">
        <img src="" alt="" />
        <h2>SMART COLLABORATION</h2>
        <h4>TechCorp Global Team Platform</h4>
        <label htmlFor="">React</label>
        <label htmlFor="">Node.jx</label>
        <label htmlFor="">Websocket</label>
        <label htmlFor="">Mango.DB</label>
        <button className="w-40 ">View project</button>
        <label htmlFor="">Case Study</label>
      </div>

      <div className="grid border w-70 rounded-2xl">
        <img src="" alt="" />
        <h2>WORKFLOW AUTOMATION</h2>
        <h2>FinanceFlow Automation Suite</h2>
        <label htmlFor="">Python</label>
        <label htmlFor="">RPA</label>
        <label htmlFor="">API intelration</label>
        <label htmlFor="">Pastgre SQL</label>
        <button className="w-40">Veiw Project</button>
        <label htmlFor="">Case Study</label>
      </div>

      <div className="grid border w-70 rounded-2xl">
        <h2>DATA ANALYTICS</h2>
        <h2>Retaillnsights Dashboard</h2>
      </div>

      </div>

      <div className="grid">

        <div className="">

        <div className="border h-100 p-10 ">
        <h1 >Client Testimonials</h1>
      <div className="flex rounded-2xl gap-10 ">
        <p className="border rounded-2xl bg-gray-100">
          "The innovative solutions your team built for us has transformed how our business operates.
           We've seen a productivity increase by 40% within the first quarter."
          * Sarah Chen
          * CEO, Innovate Global
        </p>

        <p className="border rounded-2xl bg-gray-100">
          "Your collaborative approach saved us countless hours and significantly improved our project delivery processes.
           Outstanding technical expertise and guidance."
        * Michael Rodriguez
        * CTO, Tech Solutions Inc.

        </p>

        <p className="border rounded-2xl h-60 bg-gray-100">
          "The insightful and data-driven insights we never had before. It's become a critical
           resource and is essential to our decision-making process."
            * Emma Thompson
            * VP, Strategic Insights
        </p>
        </div>
        </div>

        <div className=" grid border rounded-2xl  border-green-400 p-10 ">
          <h1>Ready to Start Your Project? </h1>
          <p>Let's collaborate to bring your vision to life with innovative solutions tailored to your needs.
            <button>start a project</button>
            <label htmlFor="" className="border ">view more work</label>
          </p>
          </div>
        </div>
      </div>

    </section>
  </div>
  </div>
  </div>

  <Footer />
  </main>
);
export default PortforlioPage