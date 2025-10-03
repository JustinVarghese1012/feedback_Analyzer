import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import API from "../api/axiosConfig";

import toast from "react-hot-toast";
import { setUser } from "../redux-toolkit/slice/authSlice";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const formValidate = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email) return "Email is required";
    if (!emailRegex.test(form.email)) return "Email is invalid";
    if (!form.password) return "Password is required";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = formValidate();
    if (error) return toast.error(error);

    try {
      const res = await API.post("/auth/login", form);

      dispatch(
        setUser({
          user: res.data.user,
          accessToken: res.data.accessToken,
        })
      );
      toast.success("Login successful!");

      if (res.data?.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/feedback");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="card w-full max-w-md lg:max-w-2xl shadow-2xl bg-base-100 flex lg:flex-row">
        {/* Left side - large screen */}
        <div className="hidden lg:flex w-1/2 bg-black/90 text-white items-center justify-center p-8 rounded-l-2xl">
          <h2 className="text-3xl font-bold text-center leading-snug">
            Hey👋
            <br /> Sign in now
          </h2>
        </div>

        {/* Right side form */}
        <div className="card-body w-full lg:w-1/2">
          <h2 className="text-center text-2xl font-bold mb-4">Login</h2>

          <form onSubmit={handleSubmit}>
            {/* email */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                value={form.email}
                name="email"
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
              <label className="label">
                <a href="#" className="label-text-alt link link-hover">
                  Forgot password?
                </a>
              </label>
            </div>

            <div className="form-control mt-6">
              <button
                className="btn bg-black/90 text-white w-full hover:bg-black/80"
                type="submit"
              >
                Login
              </button>
            </div>
          </form>

          {/* Divider */}
          <div className="divider">Don’t have an account?</div>

          <button
            onClick={() => navigate("/register")}
            className="text-black font-semibold hover:underline hover:font-bold -mt-4"
          >
            Register now
          </button>
        </div>
      </div>
    </div>
  );
}
