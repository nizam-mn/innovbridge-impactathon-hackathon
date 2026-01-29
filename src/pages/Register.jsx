import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../lib/firebase";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const navigate = useNavigate();

	const handleSignup = async (e) => {
		e.preventDefault();

		const userCred = await createUserWithEmailAndPassword(
			auth,
			email,
			password,
		);

		await setDoc(doc(db, "users", userCred.user.uid), {
			name,
			email,
			role: "jobseeker",
			profileComplete: false,

			skills: [],
			education: [],
			targetRole: "",

			createdAt: new Date(),
		});

		navigate("/completeprofile");
	};

	return (
		<form
			onSubmit={handleSignup}
			className="max-w-md mx-auto mt-16 rounded-xl border border-gray-200 bg-white p-8 shadow-sm"
		>
			<h1 className="text-3xl font-semibold text-gray-900">
				Create your account
			</h1>
			<p className="mt-1 text-sm text-gray-500">
				Get started in less than a minute
			</p>

			{/* Name */}
			<div className="mt-6">
				<label className="block text-sm font-medium text-gray-700">
					Full name
				</label>
				<input
					type="text"
					placeholder="John Doe"
					onChange={(e) => setName(e.target.value)}
					className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
				/>
			</div>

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
				Create account
			</button>

			{/* Footer */}
			<p className="mt-4 text-center text-sm text-gray-500">
				Already have an account?{" "}
				<a
					href="/login"
					className="font-medium text-[#007bff] hover:underline"
				>
					Sign in
				</a>
			</p>
		</form>
	);
}
