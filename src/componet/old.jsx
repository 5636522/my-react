export function Oldpage(){
    return(


<div className=" min-h-screen w-full bg-gradient-to-br from-slate-900 via-slate-800 to-purple-900 text-white flex items-center justify-center p-4 md:p-8">
      <div className="bg-slate-800 rounded-lg shadow-xl overflow-hidden flex flex-col md:flex-row max-w-6xl w-full">
        <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Subscribe to our newsletter
          </h1>

          <p className="text-lg text-gray-300 mb-8">
            A web developer is a skilled professional who builds and maintains
            websites and web applications. Stay updated with our insights!
          </p>

          <form className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="flex-1 bg-slate-700 border border-slate-600 rounded-lg py-3 px-5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200"
              required
            />

            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-800 transition duration-200 shrink-0 has-hover:to-blue-500"
            >
              Subscribe
            </button>
          </form>
        </div>

        <div className="md:w-1/3 bg-slate-700 p-8 md:p-10 flex flex-col gap-8">
          <div className="flex items-start gap-4">
            <div className="text-purple-400 text-3xl">🗓️</div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Weekly articles</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Stay up-to-date with our latest insights, tutorials, and
                industry news delivered directly to your inbox every week.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="text-purple-400 text-3xl">✋</div>
            <div>
              <h3 className="text-xl font-semibold mb-2">No spam</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                We respect your privacy. Your inbox will only receive valuable
                content, never unsolicited promotions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};