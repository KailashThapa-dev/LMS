import { useState } from "react";
import { Link } from "react-router-dom";

export default function Register() {
  const [f, setF] = useState({ firstName:"", lastName:"", mobile:"", gender:"", username:"", password:"", confirmPassword:"" });
  const ch = (e) => setF({ ...f, [e.target.name]: e.target.value });
  const submit = (e) => { e.preventDefault(); if (f.password !== f.confirmPassword) return alert("Passwords don't match"); console.log(f); };

  return (
    <div className="min-h-screen flex items-start justify-center pt-12 bg-white">
      <div className="w-full max-w-sm border border-gray-200 rounded-lg p-6 shadow-sm">
        <h1 className="text-xl font-bold text-center mb-5">Create Account</h1>
        <form onSubmit={submit} className="space-y-3 text-sm">
          {[
            ["First Name","firstName","text",""],
            ["Last Name","lastName","text",""],
            ["Mobile Number","mobile","text","97XXXXXXXX or 98XXXXXXXX"],
          ].map(([l,n,t,p])=>(
            <div key={n}>
              <label className="block font-semibold mb-1">{l}</label>
              <input type={t} name={n} placeholder={p} value={f[n]} onChange={ch}
                className="w-full border border-gray-300 rounded px-3 py-2"/>
            </div>
          ))}
          <div>
            <label className="block font-semibold mb-1">Gender</label>
            <select name="gender" value={f.gender} onChange={ch} className="w-full border border-gray-300 rounded px-3 py-2">
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          {[["Username","username","text"],["Password","password","password"],["Confirm Password","confirmPassword","password"]].map(([l,n,t])=>(
            <div key={n}>
              <label className="block font-semibold mb-1">{l}</label>
              <input type={t} name={n} value={f[n]} onChange={ch} className="w-full border border-gray-300 rounded px-3 py-2"/>
            </div>
          ))}
          <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded">Register</button>
        </form>
        <p className="text-center mt-3 text-xs">Already have an account? <Link to="/" className="text-blue-500">Login here</Link></p>
      </div>
    </div>
  );
}
