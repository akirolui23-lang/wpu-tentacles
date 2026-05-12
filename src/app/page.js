function AdminDashboard() {
  const applicants = [
    {
      name: "Juan Dela Cruz",
      desk: "Sports Desk",
      status: "Pending",
    },
    {
      name: "Maria Santos",
      desk: "News Desk",
      status: "Approved",
    },
    {
      name: "Kevin Ramos",
      desk: "Creatives",
      status: "Reviewing",
    },
  ];

  return (
    <section className="px-8 py-24 bg-black border-t border-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <p className="uppercase tracking-[0.2em] text-sm text-gray-400 mb-2">
              Admin Dashboard
            </p>

            <h2 className="text-4xl font-black text-white">
              Publication Management Panel
            </h2>
          </div>

          <button className="bg-white text-black px-6 py-3 rounded-2xl font-semibold">
            Create Article
          </button>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-gray-950 border border-gray-800 rounded-3xl p-6">
            <h3 className="text-gray-400 text-sm mb-2">Total Staffers</h3>
            <p className="text-4xl font-black text-white">52</p>
          </div>

          <div className="bg-gray-950 border border-gray-800 rounded-3xl p-6">
            <h3 className="text-gray-400 text-sm mb-2">Applicants</h3>
            <p className="text-4xl font-black text-white">18</p>
          </div>

          <div className="bg-gray-950 border border-gray-800 rounded-3xl p-6">
            <h3 className="text-gray-400 text-sm mb-2">Published Articles</h3>
            <p className="text-4xl font-black text-white">126</p>
          </div>

          <div className="bg-gray-950 border border-gray-800 rounded-3xl p-6">
            <h3 className="text-gray-400 text-sm mb-2">Open Desks</h3>
            <p className="text-4xl font-black text-white">6</p>
          </div>
        </div>

        <div className="bg-gray-950 border border-gray-800 rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-gray-800">
            <h3 className="text-2xl font-bold text-white">
              Volunteer Applications
            </h3>
          </div>

          <table className="w-full text-left">
            <thead className="bg-black border-b border-gray-800">
              <tr>
                <th className="p-5 text-gray-400">Applicant</th>
                <th className="p-5 text-gray-400">Desk</th>
                <th className="p-5 text-gray-400">Status</th>
                <th className="p-5 text-gray-400">Actions</th>
              </tr>
            </thead>

            <tbody>
              {applicants.map((applicant, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-900 hover:bg-black/40"
                >
                  <td className="p-5 text-white">{applicant.name}</td>

                  <td className="p-5 text-gray-300">{applicant.desk}</td>

                  <td className="p-5">
                    <span className="border border-gray-700 px-3 py-1 rounded-full text-sm text-white">
                      {applicant.status}
                    </span>
                  </td>

                  <td className="p-5 flex gap-3">
                    <button className="bg-white text-black px-4 py-2 rounded-xl text-sm font-semibold">
                      Approve
                    </button>

                    <button className="border border-gray-700 px-4 py-2 rounded-xl text-sm text-white">
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const desks = [
    {
      title: "News and Current Affairs",
      description: "Deliver factual campus news and updates.",
    },
    {
      title: "Sports Desk",
      description: "Cover athletes, games, and sports events.",
    },
    {
      title: "Feature and Lifestyle",
      description: "Write feature stories and human-interest articles.",
    },
    {
      title: "Creatives and Layout",
      description: "Design publication materials and graphics.",
    },
    {
      title: "Photojournalism",
      description: "Capture meaningful moments through photography.",
    },
    {
      title: "Social Media Team",
      description: "Handle online engagement and digital campaigns.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="flex justify-between items-center px-8 py-5 border-b border-gray-800">
        <div>
          <h1 className="text-2xl font-black">
            WPU Tentacles Publication
          </h1>

          <p className="text-sm text-gray-400">
            Western Philippines University
          </p>
        </div>

        <button className="border border-gray-700 px-5 py-2 rounded-xl">
          Join Us
        </button>
      </nav>

      <section className="text-center px-8 py-32">
        <p className="uppercase tracking-[0.3em] text-gray-400 text-sm mb-5">
          Official Student Publication
        </p>

        <h2 className="text-6xl font-black mb-6">
          The WPU Tentacles Publication
        </h2>

        <p className="max-w-2xl mx-auto text-gray-300 text-lg leading-relaxed">
          Amplifying student voices through responsible journalism,
          storytelling, multimedia, and campus awareness.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <button className="bg-white text-black px-8 py-4 rounded-2xl font-bold">
            Explore Articles
          </button>

          <button className="border border-gray-700 px-8 py-4 rounded-2xl">
            Volunteer Applications
          </button>
        </div>
      </section>

      <section className="px-8 py-24 border-t border-gray-900 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="uppercase tracking-[0.2em] text-sm text-gray-400 mb-3">
              Open Desks
            </p>

            <h2 className="text-4xl font-black">
              Join The Tentacles Team
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {desks.map((desk, index) => (
              <div
                key={index}
                className="bg-black border border-gray-800 rounded-3xl p-8 hover:border-white transition"
              >
                <div className="w-14 h-14 rounded-2xl bg-white text-black flex items-center justify-center text-xl font-black mb-6">
                  {index + 1}
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {desk.title}
                </h3>

                <p className="text-gray-400 mb-6 leading-relaxed">
                  {desk.description}
                </p>

                <button className="w-full py-3 bg-white text-black rounded-xl font-semibold">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AdminDashboard />

      <footer className="border-t border-gray-900 text-center py-10 text-gray-500 text-sm">
        © 2026 The WPU Tentacles Publication. All Rights Reserved.
      </footer>
    </div>
  );
}