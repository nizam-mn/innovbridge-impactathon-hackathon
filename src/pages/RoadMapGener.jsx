import { useState } from "react";
import { Groq } from "groq-sdk";
import { groq } from "../App";


export default function RoadMapGener() {
	const [mode, setMode] = useState("resume"); // resume | form
	const [targetRole, setTargetRole] = useState("");

	// Resume flow
	const [resumeText, setResumeText] = useState("");

	// Form flow
	const [education, setEducation] = useState([""]);
	const [skills, setSkills] = useState("");
	const [skillLevel, setSkillLevel] = useState("beginner");
	const [experienceLevel, setExperienceLevel] = useState("");
	const [availability, setAvailability] = useState("");
	const [experienceText, setExperienceText] = useState("");

	const [loading, setLoading] = useState(false);
	const [result, setResult] = useState(null);

	/* -----------------------------
     Helpers
  ------------------------------ */

// 	const buildProfileSummary = () => {
// 		return `
// Target Job Role: ${targetRole}

// Education:
// ${education
// 	.filter(Boolean)
// 	.map((e) => `- ${e}`)
// 	.join("\n")}

// Skills:
// ${skills}

// Skill Proficiency: ${skillLevel}
// Experience Level: ${experienceLevel}

// Relevant Experience:
// ${experienceText || "Not provided"}

// Weekly Availability: ${availability}
// `.trim();
// 	};

	const SYSTEM_PROMPT = `
You are a professional career advisor and curriculum designer.
Your job is to analyze a person's current profile and generate a clear,
realistic, and actionable learning roadmap to reach a specific job role.
You must be practical, industry-aligned, and concise.
`.trim();

	const buildUserPrompt = ({
  targetRole,
  resumeText,
  skills,
  skillLevel,
  experienceLevel,
  education,
  availability,
}) => `
Analyze the following candidate profile and generate a precise,
skill-gap analysis and an ADVANCEMENT-focused learning roadmap.

Your goal is to help the candidate move from their CURRENT level
to JOB-READY for the specified role as efficiently as possible.

### Candidate Input
Target Job Role:
${targetRole}

Resume Text (may be empty):
${resumeText || ""}

OR

Structured Details (may be partial):
- Skills: ${skills || ""}
- Skill Level: ${skillLevel || ""}
- Experience Level: ${experienceLevel || ""}
- Education: ${
  education?.filter(Boolean).length
    ? education.filter(Boolean).join(", ")
    : ""
}
- Weekly Availability: ${availability || ""}

### Core Instructions
1. If resume text is provided, extract skills and infer experience level.
2. If resume text is missing, rely strictly on structured details.
3. Identify the INDUSTRY-EXPECTED skills for the target role.
4. Compare expected skills with the candidate’s EXISTING skills.
5. Identify ONLY genuine gaps, weaknesses, or missing competencies.
6. Generate a step-by-step roadmap focused on CAREER ADVANCEMENT.
7. Adjust roadmap depth and pace using experience level and availability.
8. Optimize for employability, real-world readiness, and interviews.
9. Avoid generic learning paths or beginner-safe plans.

### CRITICAL CONSTRAINTS (MANDATORY — DO NOT IGNORE)
- Treat all listed existing skills as ALREADY KNOWN at the stated level.
- NEVER include standalone roadmap weeks for:
  HTML, CSS, JavaScript fundamentals
  IF the candidate lists React, Next.js, or similar frameworks as known skills.
- Do NOT re-teach basics or prerequisites already implied by known frameworks.
- Fundamentals may ONLY appear as brief refreshers inside advanced topics,
  never as dedicated weeks.
- The roadmap MUST start at the candidate’s CURRENT competency level,
  not from zero.

### ROADMAP MODE SELECTION
- If the candidate already possesses more than 60% of role-required skills:
  → Generate an ADVANCED / SPECIALIZATION roadmap.
- If less than 60%:
  → Generate a TARGETED GAP-FILLING roadmap.
- NEVER generate a beginner roadmap unless the candidate explicitly
  has no relevant skills.

### Output Rules (STRICT)
- Respond ONLY in valid JSON.
- No markdown.
- No explanations outside JSON.
- No commentary, warnings, or advice text.

### Output JSON Structure
{
  "profile_summary": {
    "estimated_experience_level": "",
    "current_strengths": [],
    "assumed_background": ""
  },
  "skill_analysis": {
    "required_skills": [],
    "existing_skills": [],
    "missing_skills": []
  },
  "job_readiness": {
    "readiness_percentage": number,
    "reasoning": ""
  },
  "learning_roadmap": [
    {
      "week": "Week 1",
      "focus": "",
      "learning_goals": [],
      "outcome": ""
    }
  ],
  "next_actions": [
    "Actionable next step 1",
    "Actionable next step 2"
  ]
}
`.trim();


	/* -----------------------------
     Generate Roadmap
  ------------------------------ */

	const generateRoadmap = async () => {
		if (!targetRole) {
			alert("Target role is required");
			return;
		}

		setLoading(true);
		setResult(null);

		try {
			const completion = await groq.chat.completions.create({
				model: "openai/gpt-oss-120b",
				messages: [
					{
						role: "system",
						content: SYSTEM_PROMPT,
					},
					{
						role: "user",
						content: buildUserPrompt({
							targetRole,
							resumeText: mode === "resume" ? resumeText : "",
							skills: mode === "form" ? skills : "",
							skillLevel: mode === "form" ? skillLevel : "",
							experienceLevel: mode === "form" ? experienceLevel : "",
							education: mode === "form" ? education : [],
							availability: mode === "form" ? availability : "",
						}),
					},
				],
				temperature: 0.8,
				max_completion_tokens: 4096,
			});

			const text = completion.choices[0].message.content;
			const json = JSON.parse(text);

			setResult(json);
		} catch (err) {
			console.error(err);
			alert("Failed to generate roadmap");
		} finally {
			setLoading(false);
		}
	};

	/* -----------------------------
     UI
  ------------------------------ */

	return (
		<div className="min-h-screen bg-gray-50 py-10 px-4">
  <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">

    {/* HEADER */}
    <div className="mb-10 text-center">
      <h1 className="text-4xl font-bold tracking-tight mb-3">
        Learning Roadmap
      </h1>
      <p className="text-gray-600 max-w-xl mx-auto">
        Upload your resume or answer a few questions and get a personalized,
        week-by-week roadmap to your target role.
      </p>
    </div>

    {/* STEP 1 – MODE */}
    <div className="mb-8">
      <h2 className="text-lg font-semibold mb-3">1. How do you want to start?</h2>

      <div className="flex gap-3">
        <button 
          className={`flex-1 py-3 rounded-xl border transition
            ${mode === "resume"
              ? "bg-blue-600 text-white border-blue-600"
              : "bg-white border-gray-300 hover:bg-gray-50"
            }`}
          onClick={() => setMode("resume")}
        >
          Upload Resume
        </button>

        <button
          className={`flex-1 py-3 rounded-xl border transition
            ${mode === "form"
              ? "bg-blue-600 text-white border-blue-600"
              : "bg-white border-gray-300 hover:bg-gray-50"
            }`}
          onClick={() => setMode("form")}
        >
          Answer Questions
        </button>
      </div>
    </div>

    {/* STEP 2 – TARGET ROLE */}
    <div className="mb-8">
      <h2 className="text-lg font-semibold mb-2">
        2. Target Job Role
      </h2>
      <input
        className="w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="e.g. Frontend Developer, Data Analyst, Backend Engineer"
        value={targetRole}
        onChange={(e) => setTargetRole(e.target.value)}
      />
    </div>

    {/* RESUME MODE */}
    {mode === "resume" && (
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-2">
          3. Paste Your Resume
        </h2>
        <textarea
          className="w-full h-44 rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Paste your resume text here. (PDF parsing handled separately)"
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
        />
      </div>
    )}

    {/* FORM MODE */}
    {mode === "form" && (
      <div className="mb-8 space-y-6">

        {/* EDUCATION */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Education</h2>

          {education.map((e, i) => (
            <input
              key={i}
              className="w-full mb-2 rounded-xl border px-4 py-3"
              placeholder="e.g. B.Tech in Computer Science"
              value={e}
              onChange={(ev) => {
                const copy = [...education];
                copy[i] = ev.target.value;
                setEducation(copy);
              }}
            />
          ))}

          <button
            className="text-blue-600 text-sm hover:underline"
            onClick={() => setEducation([...education, ""])}
          >
            + Add another qualification
          </button>
        </div>

        {/* SKILLS */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Skills</h2>
          <input
            className="w-full rounded-xl border px-4 py-3"
            placeholder="React, JavaScript, SQL, Python"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
          />
        </div>

        {/* LEVELS */}
        <div className="grid md:grid-cols-3 gap-4">
          <select
            className="rounded-xl border px-4 py-3"
            value={skillLevel}
            onChange={(e) => setSkillLevel(e.target.value)}
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>

          <select
            className="rounded-xl border px-4 py-3"
            value={experienceLevel}
            onChange={(e) => setExperienceLevel(e.target.value)}
          >
            <option value="">Experience</option>
            <option>Student / Fresher</option>
            <option>0–1 years</option>
            <option>1–3 years</option>
            <option>3–5 years</option>
            <option>5+ years</option>
          </select>

          <select
            className="rounded-xl border px-4 py-3"
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
          >
            <option value="">Weekly Time</option>
            <option>&lt; 5 hrs</option>
            <option>5–10 hrs</option>
            <option>10–20 hrs</option>
            <option>20+ hrs</option>
          </select>
        </div>

        {/* EXPERIENCE */}
        <div>
          <h2 className="text-lg font-semibold mb-2">
            Relevant Experience (Optional)
          </h2>
          <textarea
            className="w-full h-28 rounded-xl border px-4 py-3"
            placeholder="Internships, projects, job roles, achievements..."
            value={experienceText}
            onChange={(e) => setExperienceText(e.target.value)}
          />
        </div>
      </div>
    )}

    {/* CTA */}
    <button
      onClick={generateRoadmap}
      disabled={loading}
      className="w-full py-4 rounded-xl text-white font-semibold text-lg
        bg-blue-600 hover:bg-blue-700 disabled:opacity-60 transition"
    >
      {loading ? "Generating Your Roadmap..." : "Generate My Roadmap"}
    </button>

    {/* RESULT */}
    {result && (
      <div className="mt-14">
        <h2 className="text-3xl font-bold mb-6">
          Your Personalized Learning Roadmap
        </h2>

        <div className="mb-6 text-lg">
          Job Readiness:{" "}
          <span className="font-bold text-blue-600">
            {result.job_readiness.readiness_percentage}%
          </span>
        </div>

        <div className="space-y-4">
          {result.learning_roadmap.map((week, i) => (
            <div
              key={i}
              className="border rounded-xl p-5 hover:shadow transition"
            >
              <h3 className="font-semibold text-lg mb-2">
                {week.week} — {week.focus}
              </h3>

              <ul className="list-disc ml-5 text-gray-700">
                {week.learning_goals.map((g, idx) => (
                  <li key={idx}>{g}</li>
                ))}
              </ul>

              <p className="mt-3 text-sm text-gray-500">
                Outcome: {week.outcome}
              </p>
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
</div>

	);
}
