"use client";

import { useState } from "react";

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
        <h2 className="text-4xl font-black text-white mb-10">
          Admin Dashboard
        </h2>

        <div className="grid lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-gray-950 p-6 rounded-3xl border border-gray-800">
            <p className="text-gray-400 text-sm">Staffers</p>
            <h3 className="text-4xl font-black">52</h3>
          </div>

          <div className="bg-gray-950 p-6 rounded-3xl border border-gray-800">
            <p className="text-gray-400 text-sm">Applicants</p>
            <h3 className="text-4xl font-black">18</h3>
          </div>

          <div className="bg-gray-950 p-6 rounded-3xl border border-gray-800">
            <p className="text-gray-400 text-sm">Articles</p>
            <h3 className="text-4xl font-black">126</h3>
          </div>

          <div className="bg-gray-950 p-6 rounded-3xl border border-gray-800">
            <p className="text-gray-400 text-sm">Open Desks</p>
            <h3 className="text-4xl font-black">6</h3>
          </div>
        </div>

        <div className="bg-gray-950 rounded-3xl border border-gray-800 overflow-hidden">
          <table className="w-full">
            <thead className="bg-black">
              <tr>
                <th className="p-5 text-left text-gray-400">Applicant</th>
                <th className="p-5 text-left text-gray-400">Desk</th>
                <th className="p-5 text-left text-gray-400">Status</th>
              </tr>
            </thead>

            <tbody>
              {applicants.map((applicant, index) => (
                <tr key={index} className="border-t border-gray-800">
                  <td className="p-5">{applicant.name}</td>
                  <td className="p-5">{applicant.desk}</td>
                  <td className="p-5">{applicant.status}</td>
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
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      email === "admin@wpu.edu.ph" &&
      password === "tentacles123"
    ) {
      setIsLoggedIn(true);
    } else {
      alert("Invalid Email or Password");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
  };

  const desks = [
    {
      title: "News and Current Affairs",
      description: "Deliver factual campus news and updates.",
    },
    {
      title: "Sports Desk",
      description: "Cover athletes and sports events.",
    },
    {
      title: "Feature and Lifestyle",
      description: "Write feature stories and lifestyle articles.",
    },
    {
      title: "Creatives and Layout",
      description: "Design publication graphics and layouts.",
    },
  ];

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-6 text-white">
        <div className="w-full max-w-md bg-gray-950 border border-gray-800 rounded-3xl p-10">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-black mb-3">
              WPU Tentacles
            </h1>

            <p className="text-gray-400">
              Publication Admin Login
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black border border-gray-700 rounded-2xl px-4 py-4"
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black border border-gray-700 rounded-2xl px-4 py-4"
            />

            <button
              type="submit"
              className="w-full bg-white text-black py-4 rounded-2xl font-bold"
            >
              Login
            </button>
          </form>

          <div className="mt-6 text-sm text-gray-500 text-center">
            <p>Email: admin@wpu.edu.ph</p>
            <p>Password: tentacles123</p>
          </div>
        </div>
      </div>
    );
  }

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

        <button
          onClick={handleLogout}
          className="border border-red-700 text-red-400 px-5 py-2 rounded-xl"
        >
          Logout
        </button>
      </nav>

      <section className="text-center px-8 py-32">
        <h2 className="text-6xl font-black mb-6">
          The WPU Tentacles Publication
        </h2>

        <p className="max-w-2xl mx-auto text-gray-300 text-lg">
          Amplifying student voices through journalism and media.
        </p>
      </section>

      <section className="px-8 py-24 bg-gray-950 border-t border-gray-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-black mb-12 text-center">
            Open Desks
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {desks.map((desk, index) => (
              <div
                key={index}
                className="bg-black border border-gray-800 rounded-3xl p-8"
              >
                <h3 className="text-2xl font-bold mb-4">
                  {desk.title}
                </h3>

                <p className="text-gray-400 mb-6">
                  {desk.description}
                </p>

                <button className="w-full bg-white text-black py-3 rounded-xl font-semibold">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AdminDashboard />
    </div>
  );
}