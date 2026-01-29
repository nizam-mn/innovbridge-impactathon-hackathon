import { useState } from "react";
import { Link } from "react-router-dom";

export default function Courses() {
	const courses = [
		// ===============================
		// TECH – FRONTEND / FULL STACK
		// ===============================

		{
			id: "html-css-foundations",
			title: "Web Foundations: HTML & CSS",
			provider: "InnovBridge",
			instructor: "InnovBridge Team",
			category: "Technology",
			level: "Beginner",
			duration: "3 weeks",
			priceType: "free",
			price: 0,
			skills: ["HTML", "CSS", "Responsive Design"],
			description:
				"Learn the core building blocks of the web. This free course covers semantic HTML, modern CSS, and responsive layouts.",
			syllabus: [
				"HTML structure & semantics",
				"CSS basics & box model",
				"Flexbox & responsive layouts",
				"Mini project: personal webpage",
			],
		},

		{
			id: "javascript-core",
			title: "JavaScript Essentials for Web",
			provider: "InnovBridge",
			instructor: "InnovBridge Team",
			category: "Technology",
			level: "Beginner",
			duration: "4 weeks",
			priceType: "free",
			price: 0,
			skills: ["JavaScript", "DOM", "ES6"],
			description:
				"Build a strong JavaScript foundation required for modern frontend frameworks.",
			syllabus: [
				"JS fundamentals",
				"DOM manipulation",
				"ES6 features",
				"Async basics",
			],
		},

		{
			id: "react-advanced",
			title: "Advanced React for Job Readiness",
			provider: "InnovBridge",
			instructor: "Senior Frontend Mentors",
			category: "Technology",
			level: "Intermediate",
			duration: "6 weeks",
			priceType: "paid",
			price: 1499,
			skills: ["React", "Hooks", "Performance", "Testing"],
			description:
				"Master advanced React concepts used in real-world production applications.",
			syllabus: [
				"Advanced hooks & patterns",
				"Performance optimization",
				"State management strategies",
				"Testing with Jest & RTL",
			],
		},

		{
			id: "fullstack-mern",
			title: "Full Stack Development (MERN)",
			provider: "InnovBridge",
			instructor: "Industry Experts",
			category: "Technology",
			level: "Advanced",
			duration: "8 weeks",
			priceType: "paid",
			price: 2499,
			skills: ["React", "Node.js", "MongoDB", "APIs"],
			description:
				"Become a job-ready full stack developer by building scalable MERN applications.",
			syllabus: [
				"Backend with Node & Express",
				"MongoDB & data modeling",
				"Auth & security",
				"Deployment & CI/CD",
			],
		},

		// ===============================
		// DATA / AI
		// ===============================

		{
			id: "data-analysis-python",
			title: "Data Analysis with Python",
			provider: "InnovBridge",
			instructor: "Data Science Mentors",
			category: "Data",
			level: "Beginner",
			duration: "4 weeks",
			priceType: "free",
			price: 0,
			skills: ["Python", "Pandas", "Data Analysis"],
			description: "Learn how to analyze and visualize data using Python.",
			syllabus: [
				"Python basics",
				"Pandas & NumPy",
				"Data visualization",
				"Mini data project",
			],
		},

		{
			id: "machine-learning",
			title: "Machine Learning Fundamentals",
			provider: "MentorHub",
			instructor: "Dr. Arun Kumar",
			category: "AI",
			level: "Intermediate",
			duration: "6 weeks",
			priceType: "paid",
			price: 1999,
			skills: ["ML", "Python", "Model Training"],
			description:
				"Understand core machine learning algorithms and real-world applications.",
			syllabus: [
				"Supervised learning",
				"Unsupervised learning",
				"Model evaluation",
				"Mini ML project",
			],
		},

		// ===============================
		// UI / UX / DESIGN
		// ===============================

		{
			id: "uiux-basics",
			title: "UI/UX Design Fundamentals",
			provider: "InnovBridge",
			instructor: "Design Team",
			category: "Design",
			level: "Beginner",
			duration: "3 weeks",
			priceType: "free",
			price: 0,
			skills: ["UI", "UX", "Design Thinking"],
			description:
				"Learn user-centered design principles and basic UI/UX workflows.",
			syllabus: [
				"Design thinking",
				"User research",
				"Wireframing",
				"Usability testing",
			],
		},

		{
			id: "figma-advanced",
			title: "Advanced UI Design with Figma",
			provider: "CreativeMentors",
			instructor: "Sarah Joseph",
			category: "Design",
			level: "Intermediate",
			duration: "4 weeks",
			priceType: "paid",
			price: 1299,
			skills: ["Figma", "UI Design", "Prototyping"],
			description:
				"Design modern, production-ready user interfaces using Figma.",
			syllabus: [
				"Design systems",
				"Auto layout",
				"Interactive prototypes",
				"Real app redesign",
			],
		},

		// ===============================
		// MANAGEMENT / BUSINESS
		// ===============================

		{
			id: "product-management",
			title: "Product Management Essentials",
			provider: "InnovBridge",
			instructor: "Startup Founders",
			category: "Management",
			level: "Beginner",
			duration: "4 weeks",
			priceType: "free",
			price: 0,
			skills: ["Product Thinking", "Roadmaps", "User Stories"],
			description: "Understand how products are built, validated, and scaled.",
			syllabus: [
				"Product lifecycle",
				"User personas",
				"MVP planning",
				"Metrics & KPIs",
			],
		},

		{
			id: "agile-scrum",
			title: "Agile & Scrum for Teams",
			provider: "MentorHub",
			instructor: "Certified Scrum Masters",
			category: "Management",
			level: "Intermediate",
			duration: "3 weeks",
			priceType: "paid",
			price: 999,
			skills: ["Agile", "Scrum", "Team Management"],
			description: "Learn Agile methodologies used in modern software teams.",
			syllabus: [
				"Agile principles",
				"Scrum roles",
				"Sprint planning",
				"Team collaboration",
			],
		},

		// ===============================
		// CAREER / INDUSTRY SKILLS
		// ===============================

		{
			id: "career-readiness",
			title: "Career Readiness & Interview Prep",
			provider: "InnovBridge",
			instructor: "HR Professionals",
			category: "Career",
			level: "Beginner",
			duration: "2 weeks",
			priceType: "free",
			price: 0,
			skills: ["Resume", "Interviews", "Communication"],
			description:
				"Prepare for job interviews with resume building and mock sessions.",
			syllabus: [
				"Resume writing",
				"LinkedIn optimization",
				"Mock interviews",
				"Communication skills",
			],
		},

		{
			id: "startup-fundamentals",
			title: "Startup & Entrepreneurship Fundamentals",
			provider: "StartupMentors",
			instructor: "Early-stage Founders",
			category: "Business",
			level: "Intermediate",
			duration: "5 weeks",
			priceType: "paid",
			price: 1799,
			skills: ["Startups", "Business Models", "Pitching"],
			description: "Learn how startups are built, funded, and scaled.",
			syllabus: [
				"Idea validation",
				"Business models",
				"Pitch decks",
				"Go-to-market strategy",
			],
		},

		{
			id: "leadership-skills",
			title: "Leadership & Communication Skills",
			provider: "InnovBridge",
			instructor: "Industry Leaders",
			category: "Career",
			level: "Advanced",
			duration: "4 weeks",
			priceType: "paid",
			price: 1499,
			skills: ["Leadership", "Communication", "Decision Making"],
			description:
				"Develop leadership skills required for senior and managerial roles.",
			syllabus: [
				"Leadership styles",
				"Decision making",
				"Conflict resolution",
				"Public speaking",
			],
		},
	];

	const [search, setSearch] = useState("");
	const filteredCourses = courses.filter((course) => {
		const query = search.toLowerCase();

		return (
			course.title.toLowerCase().includes(query) ||
			course.category.toLowerCase().includes(query) ||
			course.provider.toLowerCase().includes(query) ||
			course.skills.some((skill) => skill.toLowerCase().includes(query))
		);
	});

	return (
		<div className="max-w-6xl mx-auto p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Courses</h1>
			<p className="text-gray-600 mb-8">
				Learn job-relevant skills curated for career growth
			</p>
                </div>
                <Link to={"/mentorapply"} className="bg-sky-600 p-2 px-3.5 rounded-md text-white">Become a mentor</Link>
            </div>
			
			{/* SEARCH BOX */}
			<div className="mb-8">
				<input
					type="text"
					placeholder="Search courses by skill, role, category…"
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					className="
      w-full
      rounded-xl
      border
      border-gray-300
      px-4
      py-3
      text-sm
      focus:outline-none
      focus:ring-2
      focus:ring-blue-500
    "
				/>
			</div>

			<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
				{filteredCourses.map((course) => (
					<div
						key={course.id}
						className="border border-gray-500 rounded-3xl p-5 bg-white hover:shadow-md transition flex flex-col"
					>
						{/* TOP META */}
						<div className="flex justify-between items-start mb-2">
							<span className="text-xs font-medium text-gray-500">
								{course.category}
							</span>

							{course.priceType === "free" ? (
								<span className="text-xs font-semibold text-green-700 bg-green-100 px-2 py-0.5 rounded">
									Free
								</span>
							) : (
								<span className="text-xs font-semibold text-purple-700 bg-purple-100 px-2 py-0.5 rounded">
									₹{course.price}
								</span>
							)}
						</div>

						{/* TITLE */}
						<h2 className="text-lg font-semibold leading-snug">
							{course.title}
						</h2>

						{/* PROVIDER */}
						<p className="text-sm text-gray-600 mt-1">
							by <span className="font-medium">{course.provider}</span>
						</p>

						{/* LEVEL + DURATION */}
						<div className="flex gap-4 text-xs text-gray-500 mt-2">
							<span>{course.level}</span>
							<span>{course.duration}</span>
						</div>

						{/* SKILLS */}
						<div className="flex flex-wrap gap-2 mt-3">
							{course.skills.map((skill, i) => (
								<span
									key={i}
									className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs"
								>
									{skill}
								</span>
							))}
						</div>

						{/* DESCRIPTION */}
						<p className="text-sm text-gray-700 mt-3 line-clamp-3">
							{course.description}
						</p>

						{/* CTA */}
						<div className="mt-auto pt-4">
							<Link
								to={`/courses/${course.id}`}
								className="text-sm font-medium text-blue-600 hover:underline"
							>
								View Course →
							</Link>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
