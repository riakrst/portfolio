import profile from "../assets/profile.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center"
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        <div>

          <p className="text-blue-400 text-xl">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-bold mt-3">
            Ria Kristi
          </h1>

          <h2 className="text-3xl text-slate-300 mt-4">
            Machine Learning Enthusiast
          </h2>

          <p className="mt-8 text-slate-400 leading-8">
            I am an Informatics graduate with a strong interest in Data Science and Machine Learning, focusing on data analysis, predictive modeling, and solving real-world problems using data.
          </p>

          <div className="flex gap-4 mt-10">

            <a
              href="#contact"
              className="bg-blue-500 px-6 py-3 rounded-lg hover:bg-blue-600"
            >
              Contact Me
            </a>

            <a
              href="https://www.linkedin.com/in/riakristi/"
              className="border border-blue-400 px-6 py-3 rounded-lg hover:bg-blue-400 hover:text-slate-900"
            >
              LinkedIn
            </a>
            {/* <a
              href="https://github.com/riakrst"
              className="border border-blue-400 px-6 py-3 rounded-lg hover:bg-blue-400 hover:text-slate-900"
            >
              Github
            </a> */}

          </div>

        </div>

        <div className="flex justify-center">

          <img
            src={profile}
            className="w-80 rounded-full border-4 border-blue-400"
          />

        </div>

      </div>
    </section>
  );
};

export default Hero;