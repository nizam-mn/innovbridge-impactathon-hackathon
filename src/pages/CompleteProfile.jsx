import { doc, updateDoc } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import { db } from "../lib/firebase";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const EXPERIENCE_LEVELS = [
  "Student / Fresher",
  "0–1 years",
  "1–3 years",
  "3–5 years",
  "5+ years",
];

const DOMAINS = [
  "Software / IT",
  "Design",
  "Data & Analytics",
  "Finance",
  "HealthTech",
  "EdTech",
  "Manufacturing",
];

const AVAILABILITY = [
  "< 5 hrs / week",
  "5–10 hrs / week",
  "10–20 hrs / week",
  "20+ hrs / week",
];

export default function CompleteProfile() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  const [education, setEducation] = useState([""]);
  const [skills, setSkills] = useState("");
  const [skillLevel, setSkillLevel] = useState("beginner");
  const [targetRole, setTargetRole] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("");
  const [domain, setDomain] = useState("");
  const [availability, setAvailability] = useState("");
  const [loading, setLoading] = useState(false);

  const addEducation = () => {
    setEducation([...education, ""]);
  };

  const updateEducation = (index, value) => {
    const updated = [...education];
    updated[index] = value;
    setEducation(updated);
  };

  const handleSave = async () => {
    if (!targetRole || !experienceLevel) return;

    setLoading(true);

    await updateDoc(doc(db, "users", user.uid), {
      education: education.filter(Boolean),
      skills: skills.split(",").map(s => s.trim()).filter(Boolean),
      skillLevel,
      targetRole,
      experienceLevel,
      domain,
      availability,
      profileComplete: true,
      updatedAt: new Date(),
    });

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
        <div className="mx-auto max-w-2xl mb-6">
            <h1 className="text-2xl font-semibold text-gray-900">
            {profile.name}
          </h1>
        </div>
        
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-sm border">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-gray-900">
            Complete your profile
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            This helps us personalize your experience
          </p>
        </div>

        {/* Education */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700">
            Education
          </label>
          {education.map((edu, i) => (
            <input
              key={i}
              value={edu}
              onChange={(e) => updateEducation(i, e.target.value)}
              placeholder="e.g. B.Tech in Computer Science"
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            />
          ))}
          <button
            type="button"
            onClick={addEducation}
            className="mt-2 text-sm font-medium text-indigo-600 hover:underline"
          >
            + Add another qualification
          </button>
        </div>

        {/* Skills */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700">
            Skills
          </label>
          <input
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="React, JavaScript, SQL"
            className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />
          <p className="mt-1 text-xs text-gray-500">
            Separate skills with commas
          </p>
        </div>

        {/* Skill Level */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700">
            Skill Level
          </label>
          <select
            value={skillLevel}
            onChange={(e) => setSkillLevel(e.target.value)}
            className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        {/* Target Role */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700">
            Target Job Role <span className="text-red-500">*</span>
          </label>
          <input
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            placeholder="Frontend Developer"
            className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />
        </div>

        {/* Experience */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700">
            Experience Level <span className="text-red-500">*</span>
          </label>
          <select
            value={experienceLevel}
            onChange={(e) => setExperienceLevel(e.target.value)}
            className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          >
            <option value="">Select</option>
            {EXPERIENCE_LEVELS.map(level => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
        </div>

        {/* Domain */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700">
            Preferred Domain
          </label>
          <select
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          >
            <option value="">Select</option>
            {DOMAINS.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        {/* Availability */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700">
            Weekly Availability
          </label>
          <select
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          >
            <option value="">Select</option>
            {AVAILABILITY.map(a => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>

        {/* CTA */}
        <button
          onClick={handleSave}
          disabled={loading}
          className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition disabled:opacity-50"
        >
          {loading ? "Saving..." : "Continue to Dashboard"}
        </button>
      </div>
    </div>
  );
}
