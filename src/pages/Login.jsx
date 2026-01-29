import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <form onSubmit={handleLogin} className="max-w-md mx-auto mt-16 rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-semibold text-gray-900">
  Welcome back
</h1>
<p className="mt-1 text-sm text-gray-500">
  Sign in to continue to your account
</p>

      
      {/* Email */}
			<div className="mt-4">
				<label className="block text-sm font-medium text-gray-700">
					Email address
				</label>
				<input
					type="email"
					placeholder="you@example.com"
					onChange={(e) => setEmail(e.target.value)}
					className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
				/>
			</div>

			{/* Password */}
			<div className="mt-4">
				<label className="block text-sm font-medium text-gray-700">
					Password
				</label>
				<input
					type="password"
					placeholder="*******"
					onChange={(e) => setPassword(e.target.value)}
					className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
				/>
				<p className="mt-1 text-xs text-gray-500">
					Must be at least 8 characters
				</p>
			</div>

			{/* Submit */}
			<button
				type="submit"
				className="mt-6 w-full rounded-lg bg-[#007bff] py-2.5 text-sm font-semibold text-white transition hover:bg-[#0060c6] focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
			>
				Login
			</button>
    </form>
  );
}
