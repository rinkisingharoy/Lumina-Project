import { useState } from "react";

function Register() {

  // 🧠 Store form data
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    roll: "",
    email: "",
    college: "",
    semester: "",
    password: ""
  });

  // ✅ Success message state
  const [successMessage, setSuccessMessage] = useState("");

  // 🧠 Capture input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 🧠 Submit form to backend
  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:5000/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(data => {
        // ✅ Show success message on UI
        setSuccessMessage("✅ Registered successfully!");

        // optional: clear form
        setFormData({
          name: "",
          phone: "",
          roll: "",
          email: "",
          college: "",
          semester: "",
          password: ""
        });
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] px-4">

      {/* Registration Card */}
      <div className="w-full max-w-xl bg-slate-900 border border-slate-700 rounded-2xl p-8 shadow-2xl">

        <h2 className="text-3xl font-bold text-white text-center mb-2">
          Student Registration
        </h2>

        <p className="text-slate-400 text-center mb-6">
          Create your academic profile
        </p>

        {/* ✅ SUCCESS MESSAGE */}
        {successMessage && (
          <div className="mb-4 text-center text-green-400 font-medium">
            {successMessage}
          </div>
        )}

        {/* Form */}
        <form
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          onSubmit={handleSubmit}
        >

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              College Roll Number
            </label>
            <input
              type="text"
              name="roll"
              value={formData.roll}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              College Name
            </label>
            <input
              type="text"
              name="college"
              value={formData.college}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Semester
            </label>
            <select
              name="semester"
              value={formData.semester}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white"
              required
            >
              <option value="">Select semester</option>
              <option>1st Semester</option>
              <option>2nd Semester</option>
              <option>3rd Semester</option>
              <option>4th Semester</option>
              <option>5th Semester</option>
              <option>6th Semester</option>
              <option>7th Semester</option>
              <option>8th Semester</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm text-slate-300 mb-2">
              Create Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white"
              required
            />
          </div>

          <div className="md:col-span-2 mt-4">
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
            >
              Register
            </button>
          </div>

        </form>

        <p className="text-slate-400 text-sm text-center mt-6">
          Already registered?{" "}
          <a href="/login" className="text-blue-400 hover:underline">
            Login here
          </a>
        </p>

      </div>
    </div>
  );
}

export default Register;
