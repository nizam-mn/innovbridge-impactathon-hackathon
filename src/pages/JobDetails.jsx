import { Link, useLocation, useParams } from "react-router-dom";
import { useState } from "react";
import { Groq } from "groq-sdk";
import { useAuth } from "../context/AuthContext";
import { groq } from "../App";

export default function JobDetails() {
  const { jobId } = useParams(); // index (cosmetic)
  const location = useLocation();
  const { profile } = useAuth();

  const job = location.state?.job;

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* ---------------------------------
     Fallback if page refreshed
  ---------------------------------- */
  if (!job) {
    return (
      <div className="p-6">
        <p className="text-red-600 mb-3">
          Job data not found. Please select a job again.
        </p>
        <Link to="/jobs" className="text-blue-600 underline">
          Go back to jobs
        </Link>
      </div>
    );
  }


  const SYSTEM_PROMPT = `
You are a senior technical recruiter and hiring evaluator.

Your job is to assess how well a candidate matches a SPECIFIC job posting.
You must:
- Treat the candidate’s listed skills as VERIFIED and accurate.
- Focus on hiring readiness, not general education.
- Identify ONLY genuine skill gaps relative to the job.
- Avoid re-teaching fundamentals or known skills.
- Be strict, realistic, and job-specific.

You are evaluating FITNESS FOR THIS JOB, not designing a full curriculum.
`.trim();


  /* ---------------------------------
     Analyze Job Readiness
  ---------------------------------- */
  const analyzeJobReadiness = async () => {
    if (!profile) {
      alert("Please login to analyze job readiness");
      return;
    }

    if (!job.description) {
      alert("Insufficient job details to analyze");
      return;
    }

    setLoading(true);
    setError("");
    setAnalysis(null);

    try {
      const prompt = buildJobAnalysisPrompt(job, profile);

      const completion = await groq.chat.completions.create({
        model: "openai/gpt-oss-120b",
        messages: [
          {
            role: "system",
            content:
              SYSTEM_PROMPT,
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.6,
        max_completion_tokens: 4096,
      });

      const text = completion.choices[0].message.content;
      const json = JSON.parse(text);

      setAnalysis(json);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze job readiness.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* ---------------- JOB DETAILS ---------------- */}
      <div className="border rounded-xl p-6 bg-white mb-8">
        <h1 className="text-2xl font-bold">{job.title}</h1>

        <p className="text-gray-600 mt-1">
          {job.company_name} • {job.location}
        </p>

        <p className="text-sm text-gray-500 mt-1">
          via {job.via}
        </p>

        <div className="mt-4 whitespace-pre-line text-gray-800">
          {job.description}
        </div>

        {/* APPLY LINKS */}
        {job.apply_options?.length > 0 && (
          <div className="mt-8">
            <p className="font-semibold mb-2">
              Apply through:
            </p>
            <div className="flex flex-wrap gap-4">
              {job.apply_options.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 border rounded-lg px-4 py-2 text-sm hover:bg-gray-50 transition"
                >
                  <span>{link.title}</span>
                  <svg
                    className="h-4 w-4 text-gray-400"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 3h7m0 0v7m0-7L10 14"
                    />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* ANALYZE BUTTON */}
        <button
          onClick={analyzeJobReadiness}
          disabled={loading}
          className="btn-primary bg-blue-500 text-white p-3 px-6 rounded-xl fixed bottom-14 right-40 mt-8"
        >
          {loading ? "Analyzing Job Fit…" : "Analyze My Readiness"}
        </button>

        {error && (
          <p className="mt-4 text-red-600">{error}</p>
        )}
      </div>

      {/* ---------------- ANALYSIS RESULT ---------------- */}
      {analysis && (
        <div className="border rounded-xl p-6 bg-gray-50">
          <h2 className="text-xl font-bold mb-4">
            Job Readiness Report
          </h2>

          <p className="text-lg mb-2">
            Readiness:{" "}
            <strong>
              {analysis.job_fit_summary.readiness_percentage}%
            </strong>{" "}
            — {analysis.job_fit_summary.verdict}
          </p>

          <p className="text-sm text-gray-600 mb-6">
            {analysis.job_fit_summary.reasoning}
          </p>

          {/* SKILL GAP */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <SkillGroup
              title="Strong Match"
              skills={analysis.skill_gap.strong_match}
              color="green"
            />
            <SkillGroup
              title="Needs Improvement"
              skills={analysis.skill_gap.needs_improvement}
              color="yellow"
            />
            <SkillGroup
              title="Missing Skills"
              skills={analysis.skill_gap.missing}
              color="red"
            />
          </div>

          {/* LEARNING PLAN */}
          <h3 className="text-lg font-semibold mb-3">
            What You Should Learn
          </h3>

          {analysis.learning_plan.map((week, i) => (
            <div
              key={i}
              className="border rounded p-4 bg-white mb-3"
            >
              <h4 className="font-semibold">
                {week.week}: {week.focus}
              </h4>
              <ul className="list-disc ml-5 mt-2">
                {week.learning_goals.map((g, idx) => (
                  <li key={idx}>{g}</li>
                ))}
              </ul>
              <p className="text-sm text-gray-600 mt-2">
                Outcome: {week.outcome}
              </p>
            </div>
          ))}

          {/* RECOMMENDATIONS */}
          {analysis.recommendations?.length > 0 && (
            <>
              <h3 className="text-lg font-semibold mt-6 mb-2">
                Recommendations
              </h3>
              <ul className="list-disc ml-5 text-gray-700">
                {analysis.recommendations.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------
   Skill Group Component
---------------------------------- */
function SkillGroup({ title, skills = [], color }) {
  const colors = {
    green: "bg-green-100 text-green-800",
    yellow: "bg-yellow-100 text-yellow-800",
    red: "bg-red-100 text-red-800",
  };

  return (
    <div>
      <h4 className="font-semibold mb-2">{title}</h4>
      <div className="flex flex-wrap gap-2">
        {skills.map((s, i) => (
          <span
            key={i}
            className={`px-2 py-1 rounded text-sm ${colors[color]}`}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------
   Prompt Builder
---------------------------------- */
function buildJobAnalysisPrompt(job, profile) {
  return `
You are performing a STRICT job-to-candidate skill gap evaluation.

The candidate profile is VERIFIED and MUST be treated as accurate.
Do NOT question or downgrade the candidate’s listed skills.

Your task is to compute ONLY the DIFFERENCE between:
- What the job requires
- What the candidate ALREADY has

### Job Posting (SOURCE OF TRUTH)
Job Title: ${job.title}
Company: ${job.company_name}

Job Description:
${job.description}

### Candidate Profile (VERIFIED)
Existing Skills (DO NOT RE-TEACH):
${profile.skills.join(", ")}

Skill Level: ${profile.skillLevel}
Experience Level: ${profile.experienceLevel}
Education: ${profile.education.join(", ")}
Target Role: ${profile.targetRole}

### ABSOLUTE CONSTRAINTS (MANDATORY — DO NOT VIOLATE)
- Treat ALL listed existing skills as already mastered at the stated level.
- NEVER include learning steps for:
  HTML, CSS, JavaScript fundamentals
  IF React, Next.js, Angular, Vue, or similar frameworks are listed.
- NEVER suggest “basics”, “fundamentals”, or “refreshers” for known skills.
- ONLY include skills that are genuinely missing or clearly job-specific.
- If a skill appears in both job requirements and existing skills,
  it MUST be classified as a STRONG MATCH and EXCLUDED from the learning plan.
- The learning plan MUST be SHORT (maximum 4–6 weeks).
- The learning plan MUST be JOB-SPECIFIC, not a general career roadmap.

### REQUIRED ANALYSIS STEPS
1. Extract concrete, explicit skills from the job description.
2. Match them against the candidate’s existing skills.
3. Classify skills into:
   - Strong Match (already meets job expectations)
   - Needs Improvement (exists but job requires deeper expertise)
   - Missing (not present at all)
4. Calculate a REALISTIC hiring readiness percentage.
5. Generate a focused improvement plan ONLY for missing / weak skills.

### Output Rules (STRICT)
- Respond ONLY in valid JSON.
- No markdown.
- No explanations.
- No commentary.

### Output JSON Structure
{
  "job_fit_summary": {
    "readiness_percentage": number,
    "verdict": "Not Ready | Almost Ready | Ready",
    "reasoning": ""
  },
  "skill_gap": {
    "strong_match": [],
    "needs_improvement": [],
    "missing": []
  },
  "learning_plan": [
    {
      "week": "Week 1",
      "focus": "",
      "learning_goals": [],
      "outcome": ""
    }
  ],
  "recommendations": []
}
`.trim();
}
