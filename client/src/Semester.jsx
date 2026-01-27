function Semester() {
  const semesters = [
    "Semester 1",
    "Semester 2",
    "Semester 3",
    "Semester 4",
    "Semester 5",
    "Semester 6",
    "Semester 7",
    "Semester 8",
  ];

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-20 px-6">

      {/* Page Heading */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-white mb-4">
          Select Your Semester
        </h1>
        <p className="text-slate-400 max-w-xl mx-auto">
          Choose your current semester to access subject-wise notes,
          previous year questions, and study resources.
        </p>
      </div>

      {/* Semester Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {semesters.map((sem, index) => (
          <div
            key={index}
            className="
              bg-gradient-to-br from-slate-900 to-slate-800
              border border-slate-700
              rounded-2xl
              p-8
              text-center
              cursor-pointer
              transition-all duration-300
              hover:-translate-y-2
              hover:border-blue-500/60
              hover:shadow-[0_20px_40px_rgba(37,99,235,0.2)]
            "
          >
            <p className="text-sm uppercase tracking-widest text-slate-400 mb-3">
              B.Tech CSE
            </p>

            <h2 className="text-2xl font-semibold text-white">
              {sem}
            </h2>

            <p className="text-slate-400 mt-4 text-sm">
              View subjects & resources
            </p>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Semester;
