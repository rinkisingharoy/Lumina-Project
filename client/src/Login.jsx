import { useState } from "react";

function Login() {
  const [formData, setFormData] = useState({
    roll: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(data => {
        alert(data.message);
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] px-4">

      <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-8 shadow-2xl">

        <h2 className="text-3xl font-bold text-white text-center mb-2">
          Student Login
        </h2>

        <p className="text-slate-400 text-center mb-8">
          Access your academic dashboard
        </p>

        <form className="space-y-6" onSubmit={handleSubmit}>

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              College Roll Number
            </label>
            <input
              type="text"
              name="roll"
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
          >
            Login
          </button>

        </form>
      </div>
    </div>
  );
}

export default Login;
