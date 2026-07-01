const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Tailwind",
  "Github",
  "Python ",
  "Data Analysis ",
  "Data Visualization",
  "Looker Studio",
  "Google Sheets",
  "Machine Learning",
  "TensorFlow"
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-slate-800">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-blue-400 mb-10">
          Skills
        </h2>

        <div className="flex flex-wrap gap-4">

          {skills.map((skill) => (

            <div
              key={skill}
              className="bg-slate-700 px-6 py-3 rounded-full hover:bg-blue-500 transition"
            >
              {skill}
            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Skills;