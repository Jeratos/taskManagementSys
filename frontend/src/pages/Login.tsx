import React, { useState } from "react";
import { useCont } from "../context/context";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login, register } = useCont();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [registerForm, setRegisterForm] = useState({
    email: "",
    password: "",
  });

  const [show, setShow] = useState<boolean>(false);
  const [isRegister, setIsRegister] = useState<boolean>(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegisterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRegisterForm({ ...registerForm, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = await login(form.email, form.password);
    if (res) {
      navigate("/");
    }
  };

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = await register(registerForm.email, registerForm.password);
    if (res) {
      console.log("register successfully");
      setIsRegister(false);
      setRegisterForm({
        email: "",
        password: "",
      });
    }
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-200 px-4">
        {isRegister ? (
          <>
            <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">
              <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
                Register
              </h2>

              <form onSubmit={handleRegister} className="space-y-5">
                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={registerForm.email}
                    placeholder="Enter your email"
                    onChange={handleRegisterChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                    required
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Password
                  </label>

                  <div className="flex border rounded-lg overflow-hidden">
                    <input
                      type={show ? "text" : "password"}
                      name="password"
                      placeholder="Enter password"
                      value={registerForm.password}
                      onChange={handleRegisterChange}
                      className="flex-1 px-4 py-2 outline-none"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShow(!show)}
                      className="px-4 bg-gray-100 text-sm text-gray-600 hover:bg-gray-200"
                    >
                      {show ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                {/* Button */}
                <button
                  type="submit"
                  // disabled={loading}
                  className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200"
                >
                  {/* {loading ? "Logging in..." : "Login"} */}
                  Register
                </button>
              </form>

              <p className="text-center text-sm text-gray-500 mt-6">
                Already have an account?{" "}
                <span
                  onClick={() => setIsRegister(false)}
                  className="text-indigo-600 cursor-pointer"
                >
                  Login
                </span>
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">
              <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
                Login
              </h2>

              <form onSubmit={handleLogin} className="space-y-5">
                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    placeholder="Enter your email"
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                    required
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Password
                  </label>

                  <div className="flex border rounded-lg overflow-hidden">
                    <input
                      type={show ? "text" : "password"}
                      name="password"
                      value={form.password}
                      placeholder="Enter password"
                      onChange={handleChange}
                      className="flex-1 px-4 py-2 outline-none"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShow(!show)}
                      className="px-4 bg-gray-100 text-sm text-gray-600 hover:bg-gray-200"
                    >
                      {show ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                {/* Button */}
                <button
                  type="submit"
                  // disabled={loading}
                  className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200"
                >
                  {/* {loading ? "Logging in..." : "Login"} */}
                  Login
                </button>
              </form>

              <p className="text-center text-sm text-gray-500 mt-6">
                Don’t have an account?{" "}
                <span
                  onClick={() => setIsRegister(true)}
                  className="text-indigo-600 cursor-pointer"
                >
                  Register
                </span>
              </p>
            </div>
          </>
        )}
      </div>
    </>
  );
}
