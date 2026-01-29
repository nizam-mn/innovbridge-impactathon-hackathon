import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function Profile() {
	const { profile } = useAuth();
    const navigate = useNavigate();

const handleLogout = async () => {
  try {
    await signOut(auth);
    navigate("/login");
  } catch (err) {
    console.error("Logout failed", err);
  }
};

	if (!profile) {
		return <div className="p-6 text-gray-600">Loading profile...</div>;
	}

	const fakeRoadmap = [
		{
			step: "HTML & CSS Foundations",
			status: "completed",
		},
		{
			step: "JavaScript Core Concepts",
			status: "completed",
		},
		{
			step: "React Fundamentals",
			status: "completed",
		},
		{
			step: "Advanced React Patterns",
			status: "in-progress",
		},
		{
			step: "System Design Basics",
			status: "pending",
		},
		{
			step: "Interview Preparation",
			status: "pending",
		},
	];

	const joinedCourse = {
		title: "Advanced React for Job Readiness",
		provider: "InnovBridge",
		progress: 45,
		nextLesson: "Performance Optimization with useMemo",
	};

	return (
		<div className="max-w-6xl mx-auto p-6 space-y-8">
			{/* ======================
          PROFILE HEADER
      ======================= */}
			<div className="flex flex-col md:flex-row gap-6 items-start md:items-center bg-white border rounded-2xl p-6">
				{/* Avatar */}
				<div className="h-24 w-24 rounded-full bg-blue-100 flex items-center justify-center text-3xl font-bold text-blue-700">
					{profile.name.charAt(0)}
				</div>

				{/* Basic Info */}
				<div className="flex-1">
					<h1 className="text-2xl font-bold">{profile.name}</h1>
					<p className="text-gray-600">
						{profile.targetRole} • {profile.experienceLevel}
					</p>
					<p className="text-sm text-gray-500 mt-1">{profile.email}</p>

					<div className="flex flex-wrap gap-3 mt-3 text-sm">
						{/* <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full">
							Profile Complete
						</span> */}
						<span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
							{profile.domain}
						</span>
						<span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full">
							{profile.availability}
						</span>
					</div>
				</div>
			</div>

			{/* ======================
          MAIN GRID
      ======================= */}
			<div className="grid md:grid-cols-3 gap-6">
				{/* LEFT COLUMN */}
				<div className="space-y-6">
					{/* SKILLS */}
					<section className="bg-white border rounded-xl p-5">
						<h2 className="text-lg font-semibold mb-3">Skills</h2>
						<div className="flex flex-wrap gap-2">
							{profile.skills.map((skill, i) => (
								<span
									key={i}
									className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
								>
									{skill}
								</span>
							))}
						</div>
					</section>

					{/* AVAILABILITY */}
					<section className="bg-white border rounded-xl p-5">
						<h2 className="text-lg font-semibold mb-2">Availability</h2>
						<p className="text-gray-700">{profile.availability}</p>
					</section>
					{/* L0gout */}
					{/* <section className="bg-white border rounded-xl p-5"> */}
						<button
    onClick={handleLogout}
    className="
      w-full
      flex items-center justify-center gap-2
      px-4 py-2
      rounded-lg
      border border-red-500
      text-red-600
      font-medium
      bg-red-500/30
      hover:bg-red-500/20
      transition
    "
  >
    Logout
  </button>
					{/* </section> */}
				</div>

				{/* RIGHT COLUMN */}
				<div className="md:col-span-2 space-y-6">
					{/* CAREER SUMMARY */}
					<section className="bg-white border rounded-xl p-5">
						<h2 className="text-lg font-semibold mb-3">Career Summary</h2>

						<p className="text-gray-700 leading-relaxed">
							{profile.name} is an <strong>{profile.skillLevel}</strong> level{" "}
							<strong>{profile.targetRole}</strong> with a background in{" "}
							<strong>{profile.domain}</strong>. Currently a{" "}
							<strong>{profile.experienceLevel}</strong>, actively building
							industry-relevant skills and seeking real-world opportunities.
						</p>
					</section>

					{/* EDUCATION */}
					<section className="bg-white border rounded-xl p-5">
						<h2 className="text-lg font-semibold mb-3">Education</h2>
						<ul className="space-y-2 text-gray-700">
							{profile.education.map((edu, i) => (
								<li key={i} className="border-l-4 border-blue-500 pl-3">
									{edu}
								</li>
							))}
						</ul>
					</section>

					{/* EXPERIENCE LEVEL */}
					<section className="bg-white border rounded-xl p-5">
						<h2 className="text-lg font-semibold mb-3">Experience Level</h2>
						<div className="flex items-center gap-4">
							<span className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm">
								{profile.experienceLevel}
							</span>
							<span className="text-sm text-gray-600">
								Skill Level: {profile.skillLevel}
							</span>
						</div>
					</section>

					{/* ACCOUNT META */}
					<section className="bg-white border rounded-xl p-5">
						<h2 className="text-lg font-semibold mb-3">Account Information</h2>
						<div className="grid sm:grid-cols-2 gap-4 text-sm text-gray-600">
							<div>
								<p className="font-medium text-gray-800">Role</p>
								<p>{profile.role}</p>
							</div>

							<div>
								<p className="font-medium text-gray-800">Member Since</p>
								<p>
									{new Date(
										profile.createdAt.seconds * 1000,
									).toLocaleDateString()}
								</p>
							</div>

							<div>
								<p className="font-medium text-gray-800">Last Updated</p>
								<p>
									{new Date(
										profile.updatedAt.seconds * 1000,
									).toLocaleDateString()}
								</p>
							</div>
						</div>
					</section>

                    

				</div>
                
			</div>
            {/* LEARNING ROADMAP */}
<section className="bg-white border rounded-xl p-5">
  <h2 className="text-lg font-semibold mb-4">
    Learning Roadmap
  </h2>

  <ul className="space-y-3">
    {fakeRoadmap.map((item, i) => (
      <li key={i} className="flex items-center gap-3">
        <span
          className={`h-3 w-3 rounded-full ${
            item.status === "completed"
              ? "bg-green-500"
              : item.status === "in-progress"
              ? "bg-blue-500"
              : "bg-gray-300"
          }`}
        />

        <span
          className={`text-sm ${
            item.status === "completed"
              ? "text-gray-700 line-through"
              : item.status === "in-progress"
              ? "text-blue-700 font-medium"
              : "text-gray-600"
          }`}
        >
          {item.step}
        </span>

        {item.status === "in-progress" && (
          <span className="text-xs text-blue-600 ml-auto">
            In progress
          </span>
        )}
      </li>
    ))}
  </ul>
</section>
{/* MY COURSE */}
<section className="bg-white border rounded-xl p-5">
  <h2 className="text-lg font-semibold mb-3">
    My Course
  </h2>

  <p className="font-medium">
    {joinedCourse.title}
  </p>

  <p className="text-sm text-gray-600">
    by {joinedCourse.provider}
  </p>

  {/* Progress Bar */}
  <div className="mt-4">
    <div className="flex justify-between text-sm mb-1">
      <span>Progress</span>
      <span>{joinedCourse.progress}%</span>
    </div>

    <div className="w-full h-2 bg-gray-200 rounded">
      <div
        className="h-2 bg-blue-600 rounded"
        style={{ width: `${joinedCourse.progress}%` }}
      />
    </div>
  </div>

  <p className="text-sm text-gray-600 mt-3">
    Next lesson:
    <span className="font-medium text-gray-800">
      {" "}
      {joinedCourse.nextLesson}
    </span>
  </p>

  <button className="mt-4 text-sm font-medium text-blue-600 hover:underline">
    Continue Learning →
  </button>
</section>

		</div>
	);
}
