import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const SERP_API_KEY = "";

export default function JobListing() {
	const { profile } = useAuth(); // user profile from context
	const defaultQuery = profile?.targetRole || "Software Developer";

	const [query, setQuery] = useState(defaultQuery);
	const [searchText, setSearchText] = useState(defaultQuery);
	const [jobs, setJobs] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	/* -----------------------------
     Fetch Jobs
  ------------------------------ */
	const fetchJobs = async (searchQuery) => {
		setLoading(true);
		setError("");
		// https://serpapi.com/search.json?engine=google_jobs&q=web+developer&location=India&google_domain=google.co.in&gl=in&hl=en&api_key=2a472dd4556db43a941a42c518c8895c893c54e4e9c8d18c7c6475a1bc013824
		try {
			const params = new URLSearchParams({
				engine: "google_jobs",
				q: searchQuery,
				location: "India",
				hl: "en",
				api_key: SERP_API_KEY,
			});

			const res = await fetch(`/serpapi/search.json?${params.toString()}`);

			if (!res.ok) throw new Error("Failed to fetch jobs");

			const data = await res.json();
			setJobs(data.jobs_results || []);
		} catch (err) {
			console.error(err);
			setError("Unable to load jobs. Please try again.");
		} finally {
			setLoading(false);
		}
	};

	console.log(jobs[0]);

	/* -----------------------------
     Initial Load (Target Role)
  ------------------------------ */
	useEffect(() => {
		if (defaultQuery) {
			fetchJobs(defaultQuery);
		}
	}, [defaultQuery]);

	/* -----------------------------
     Search Handler
  ------------------------------ */
	const handleSearch = (e) => {
		e.preventDefault();
		if (!searchText.trim()) return;

		setQuery(searchText);
		fetchJobs(searchText);
	};

	/* -----------------------------
     UI
  ------------------------------ */
	return (
		<div className="max-w-6xl mx-auto p-6">
			{/* HEADER */}
			<div className="mb-6">
				<h1 className="text-3xl font-bold">Job Opportunities</h1>
				<p className="text-gray-600 mt-1">
					Showing jobs based on your target role
				</p>
			</div>

			{/* SEARCH */}
			<form onSubmit={handleSearch} className="flex gap-3 mb-8">
				<input
					className="input flex-1"
					placeholder="Search job role (e.g. React Developer)"
					value={searchText}
					onChange={(e) => setSearchText(e.target.value)}
				/>
				<button className="btn-primary px-6">Search</button>
			</form>

			{/* STATES */}
			{loading && <p className="text-gray-500">Loading jobs…</p>}

			{error && <p className="text-red-600">{error}</p>}

			{!loading && jobs.length === 0 && (
				<p className="text-gray-500">No jobs found for “{query}”</p>
			)}

			{/* JOB LIST */}
			<div className="grid md:grid-cols-3 gap-6">
				{jobs.map((job, idx) => (
					<JobCard key={idx} idx={idx} job={job} />
				))}
			</div>
		</div>
	);
}

/* -----------------------------
   Job Card Component
------------------------------ */

function JobCard({ job, idx }) {
	const {
		title,
		company_name,
		location,
		via,
		description,
		apply_options,
		job_id,
	} = job;

	return (
		<div className="border flex flex-col justify-between border-gray-500/80 rounded-3xl p-5 bg-white hover:shadow-md transition">
			<div>
                {/* TITLE */}
			<h2 className="text-lg font-semibold">{title}</h2>

			{/* META */}
			<p className="text-sm text-gray-600 mt-1">
				{company_name} • {location}
			</p>

			{/* SOURCE */}
			{via && <p className="text-xs text-gray-500 mt-1">{via}</p>}

			{/* DESCRIPTION */}
			<p className="text-sm text-gray-700 mt-3 line-clamp-2">{description}</p>
            </div>
			

			<Link
				to={`/jobs/${idx}`}
				state={{ job }} // 👈 pass full job object
				className="text-sm font-medium mt-4 self-end text-blue-600 hover:underline"
			>
				Check My Readiness →
			</Link>
		</div>
	);
}
