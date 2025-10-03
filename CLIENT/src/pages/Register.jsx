import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axiosConfig";
import toast from "react-hot-toast";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    userName: "",
    email: "",
    password: "",
    cPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const formValidate = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.userName) return "Username is required";
    if (!form.email) return "Email is required";
    if (!emailRegex.test(form.email)) return "Email is invalid";
    if (!form.password) return "Password is required";
    if (form.password.length < 6)
      return "Password must be at least 6 characters";
    if (form.password !== form.cPassword) return "Passwords do not match";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = formValidate();
    if (error) return toast.error(error);

    try {
      const res = await API.post("/auth/register", {
        userName: form.userName,
        email: form.email,
        password: form.password,
      });
      toast.success(res.data.message);
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="card w-full max-w-md lg:max-w-2xl shadow-2xl bg-base-100 flex lg:flex-row">
        {/* Left side - large screen */}
        <div className="hidden lg:flex w-1/2 bg-black/90 text-white items-center justify-center p-8 rounded-l-2xl">
          <h2 className="text-3xl font-bold text-center leading-snug">
            Create Account ✨
            <br /> Join us today
          </h2>
        </div>

        {/* Right side - form */}
        <div className="card-body w-full lg:w-1/2">
          <h2 className="text-center text-2xl font-bold mb-4">Register</h2>

          <form onSubmit={handleSubmit}>
            {/* Username */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Username</span>
              </label>
              <input
                type="text"
                placeholder="Enter your username"
                name="userName"
                value={form.userName}
                onChange={handleChange}
                className="input input-bordered w-full"
              />
            </div>

            {/* Email */}
            <div className="form-control mt-4">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="input input-bordered w-full"
              />
            </div>

            {/* Password */}
            <div className="form-control mt-4">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="input input-bordered w-full"
                
              />
            </div>

            {/* Confirm Password */}
            <div className="form-control mt-4">
              <label className="label">
                <span className="label-text">Confirm Password</span>
              </label>
              <input
                type="password"
                placeholder="Confirm your password"
                name="cPassword"
                value={form.cPassword}
                onChange={handleChange}
                className="input input-bordered w-full"
              />
            </div>

            {/* Submit */}
            <div className="form-control mt-6">
              <button
                type="submit"
                className="btn bg-black/90 text-white w-full hover:bg-black/80"
              >
                Register
              </button>
            </div>
          </form>

          {/* Divider */}
          <div className="divider">Already have an account?</div>

          {/* Back to login */}
          <button
            onClick={() => navigate("/")}
            className="text-black font-semibold hover:underline hover:font-bold -mt-4"
          >
            Login here
          </button>
        </div>
      </div>
    </div>
  );
}
