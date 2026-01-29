import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import "./App.css";
import CompleteProfile from "./pages/CompleteProfile";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { useAuth } from "./context/AuthContext";
import RoadMapGener from "./pages/RoadMapGener";
import JobListing from "./pages/JobsList";
import JobDetails from "./pages/JobDetails";
import Groq from "groq-sdk";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetails";
import ApplyMentor from "./pages/ApplyMentor";
import Community from "./pages/Community";
import CommunityChannel from "./pages/CommunityChannel";
import ProblemShelf from "./pages/ProblemShelf";

export const groq = new Groq({
	apiKey: "",
	dangerouslyAllowBrowser: true,
});

function App() {
	const { user, profile } = useAuth();

	return (
		<>
			<Navbar />

			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/roadmapgenerator" element={<RoadMapGener />} />
				<Route path="/jobs" element={<JobListing />} />
				<Route path="/courses" element={<Courses />} />
				<Route path="/courses/:id" element={<CourseDetail />} />
				<Route path="/jobs/:idx" element={<JobDetails />} />
				<Route path="/mentorapply" element={<ApplyMentor />} />
				<Route path="/communities" element={<Community />} />
				<Route path="/problemshelf" element={<ProblemShelf />} />
				<Route path="/community/:id" element={<CommunityChannel />} />

				<Route
					path="/completeprofile"
					element={
						!user ? (
							<Navigate to="/login" replace />
						) : !profile ? (
							<div className="p-6">Loading...</div>
						) : profile.profileComplete ? (
							<Navigate to="/dashboard" replace />
						) : (
							<CompleteProfile />
						)
					}
				/>

				{/* Protected route */}
				<Route
					path="/dashboard"
					element={
						!user ? (
							<Navigate to="/login" replace />
						) : !profile ? (
							<div className="p-6">Loading...</div>
						) : !profile.profileComplete ? (
							<Navigate to="/completeprofile" replace />
						) : (
							<Dashboard />
						)
					}
				/>

				{/* Public routes */}
				<Route
					path="/login"
					element={!user ? <Login /> : <Navigate to="/dashboard" replace />}
				/>
				<Route
					path="/register"
					element={!user ? <Register /> : <Navigate to="/dashboard" replace />}
				/>
			</Routes>
		</>
	);
}

export default App;
