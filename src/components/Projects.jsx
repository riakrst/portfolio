const projects = [
  {
    img: '../src/assets/BISpeak.png',
    title: 'BISpeak',
    description: 'BISpeak is an AI-powered sign language translation system designed to recognize Indonesian Sign Language (BISINDO) gestures and translate them into text.',
    link: 'https://github.com/LaskarAI-BISpeak',
  },
  {
    img: '../src/assets/kaloriku.png',
    title: 'Kaloriku',
    description: 'lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    link: 'https://github.com/C241-PS437-Kaloriku',
  },
  {
    img: '../src/assets/predictive.png',
    title: 'Predictive Analysis for Optimal Fertilizer',
    description: 'lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    link: 'https://github.com/riakrst/Predictive-Analysis-for-Optimal-Fertilizer',
  },
];
const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-blue-400 mb-10">Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((item) => (
            <div key={item} className="bg-slate-700 rounded-xl p-6 hover:-translate-y-2 transition">
              <div className="h-44 bg-slate-600 rounded-lg mb-5">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover rounded-md" />
              </div>

              <h3 className="text-xl font-semibold">{item.title}</h3>

              <p className="text-slate-300 mt-3">{item.description}</p>

              <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-block mt-5 text-blue-400 hover:text-blue-300 transition">
                Github →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
