const trainings = [
  {
    title: "Korea-ASEAN Digital Academy (KADA) Batch 4",
    provider: "BPSDM KOMDIGI & National IT Industry Promotion Agency (NIPA), Republic of Korea",
    year: "2026",
  },
  {
    title: "Laskar AI",
    provider: "Lintasarta & PT Dicoding Akademi Indonesia",
    year: "2025",
  },
  {
    title: "RevoU x AWS Cendekiawan - Cloud And Gen AI Machine Learning",
    provider: "PT Revolusi Cita Edukasi – Kampus Merdeka (MSIB)",
    year: "2024",
  },
  {
    title: "Bangkit Academy led by Google, Goto, and Traveloka Batch 1 2024 - Machine Learning",
    provider: "PT Dicoding Akademi Indonesia – Kampus Merdeka (MSIB)",
    year: "2024",
  },
];

const Training = () => {
  return (
    <section id="training" className="py-24 bg-slate-800">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-blue-400 mb-10">
          Training & Certifications
        </h2>

        <div className="space-y-6">

          {trainings.map((item, index) => (
            <div
              key={index}
              className="bg-slate-700 rounded-xl p-6 border border-slate-600 hover:border-blue-400 transition"
            >
              <h3 className="text-xl font-semibold">
                {item.title}
              </h3>

              <p className="text-blue-400 mt-2">
                {item.provider}
              </p>

              <p className="text-slate-400 mt-1">
                {item.year}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Training;