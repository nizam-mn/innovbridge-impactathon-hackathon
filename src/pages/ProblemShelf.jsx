import { useState } from "react";
import ProblemDetail from "./ProblemDetail";

const problems = [
  {
    id: 6,
    title: "Build a Portfolio Builder App",
    startup: "TalentNest",
    about: "TalentNest connects fresh graduates with hiring companies.",
    statement:
      "Create a web app where users can generate and download a portfolio website from templates."
  },
  {
    id: 7,
    title: "Design a Chat Application UI",
    startup: "Talky",
    about: "Talky builds real-time communication tools for remote teams.",
    statement:
      "Create a modern chat UI with contact list, chat window, and message input."
  },
  {
    id: 8,
    title: "Weather App with API Integration",
    startup: "ClimateNow",
    about: "ClimateNow provides climate awareness tools.",
    statement:
      "Build a weather dashboard using a public weather API with search and forecast display."
  },
  {
    id: 9,
    title: "Expense Tracker Web App",
    startup: "MoneyWise",
    about: "MoneyWise helps users manage personal finance.",
    statement:
      "Create an expense tracker with add, edit, delete transactions and monthly summary."
  },
  {
    id: 10,
    title: "Job Board Platform UI",
    startup: "HireFast",
    about: "HireFast connects recruiters and job seekers.",
    statement:
      "Design a job listing platform with filters, job cards, and detail pages."
  },
  {
    id: 11,
    title: "Build a Learning Management System",
    startup: "LearnSphere",
    about: "LearnSphere offers online courses for students.",
    statement:
      "Create a basic LMS UI with course list, progress tracking, and video player layout."
  },
  {
    id: 12,
    title: "Smart To-Do Application",
    startup: "TaskHero",
    about: "TaskHero boosts productivity with intelligent task management.",
    statement:
      "Build a to-do app with categories, priorities, and reminders."
  },
  {
    id: 13,
    title: "Restaurant Ordering Website",
    startup: "FoodHub",
    about: "FoodHub digitizes restaurant ordering systems.",
    statement:
      "Create a food menu UI with cart, checkout page, and order summary."
  },
  {
    id: 14,
    title: "Fitness Tracking Dashboard",
    startup: "FitTrack",
    about: "FitTrack helps users monitor workouts and health data.",
    statement:
      "Design a dashboard showing steps, calories, and workout history using charts."
  },
  {
    id: 15,
    title: "Event Management Platform",
    startup: "Eventify",
    about: "Eventify organizes college and corporate events.",
    statement:
      "Build an event listing and registration interface with event details page."
  },
  {
    id: 16,
    title: "Online Quiz Platform",
    startup: "QuizMaster",
    about: "QuizMaster provides interactive learning assessments.",
    statement:
      "Create a quiz system with timer, score calculation, and result page."
  },
  {
    id: 17,
    title: "E-Commerce Product Page",
    startup: "TrendCart",
    about: "TrendCart sells fashion products online.",
    statement:
      "Design a product details page with image gallery, reviews, and add-to-cart."
  },
  {
    id: 18,
    title: "Community Forum Platform",
    startup: "DiscussIt",
    about: "DiscussIt enables knowledge sharing communities.",
    statement:
      "Build a forum UI with topics, comments, and user profiles."
  },
  {
    id: 19,
    title: "Travel Planner App",
    startup: "TripMate",
    about: "TripMate helps users plan trips efficiently.",
    statement:
      "Create a travel planner with itinerary builder and map integration."
  },
  {
    id: 20,
    title: "AI Resume Analyzer UI",
    startup: "ResumeIQ",
    about: "ResumeIQ uses AI to analyze resumes for job readiness.",
    statement:
      "Design an interface to upload resumes and display AI feedback visually."
  }
];


export default function ProblemShelf() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProblem, setSelectedProblem] = useState(null);

  const filteredproblems = problems.filter((problem) =>
    problem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    problem.startup.toLowerCase().includes(searchTerm.toLowerCase()) ||
    problem.statement.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="shelf-container w-6xl mx-auto">
        <h1 className="shelf-title">
          <i className="fa-solid fa-briefcase"></i> Startup Problem Shelf
        </h1>

        <p className="shelf-subtitle">
          Choose a real startup problem, submit your solution, and get noticed.
        </p>

        {/* Search */}
        <div className="searchDiv">
          <input
            type="text"
            placeholder="Search Problems..."
            className="search-bar"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="problem-grid">
          {filteredproblems.map((problem) => (
            <div key={problem.id} className="problem-card">
                <div>
<h2>{problem.title}</h2>
              <p className="problem-desc">
                {problem.statement.slice(0, 80)}...
              </p>
              <p className="startup-name">Startup: {problem.startup}</p>

                </div>
              
              <span
                className="view-btn"
                onClick={() => setSelectedProblem(problem)}
              >
                View Problem <i className="fa-solid fa-circle-arrow-right"></i>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Modal + Overlay */}
      {selectedProblem && (
        <div className="modal-overlay">
          <div className="modal-content">
            <ProblemDetail
              problem={selectedProblem}
              onClose={() => setSelectedProblem(null)}
            />
          </div>
        </div>
      )}
    </>
  );
}