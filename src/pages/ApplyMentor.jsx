import { useState } from "react";

export default function ApplyMentor() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    expertise: "",
    experience: "",
    courseTitle: "",
    courseLevel: "Beginner",
    courseCategory: "Technology",
    courseDescription: "",
    portfolioLink: "",
    motivation: "",
    availability: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Mentor Application:", form);

    alert(
      "Application submitted! Our team will review and contact you."
    );

    // later: save to Firestore
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
  {/* HEADER */}
  <div className="mb-10 text-center">
    <h1 className="text-3xl font-bold tracking-tight">
      Apply to Become a Mentor
    </h1>
    <p className="mt-3 text-gray-600 max-w-xl mx-auto">
      Share your expertise, teach learners, and earn by creating
      impactful courses on <span className="font-medium">InnovBridge</span>.
    </p>

    {/* subtle progress hint */}
    <p className="mt-4 text-sm text-gray-500">
      Takes ~5 minutes to complete
    </p>
  </div>

  {/* FORM CARD */}
  <form
    onSubmit={handleSubmit}
    className="bg-white border rounded-2xl shadow-sm divide-y"
  >
    {/* PERSONAL INFO */}
    <section className="p-6 space-y-4">
      <h2 className="text-lg font-semibold">
        Personal Information
      </h2>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="label">Full Name</label>
          <input
            name="fullName"
            placeholder="Jane Doe"
            required
            className="input"
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="label">Email Address</label>
          <input
            name="email"
            type="email"
            placeholder="jane@email.com"
            required
            className="input"
            onChange={handleChange}
          />
        </div>
      </div>
    </section>

    {/* EXPERTISE */}
    <section className="p-6 space-y-4">
      <h2 className="text-lg font-semibold">
        Your Expertise
      </h2>

      <div>
        <label className="label">Primary Skills</label>
        <input
          name="expertise"
          placeholder="React, Data Science, Product Management"
          required
          className="input"
          onChange={handleChange}
        />
        <p className="helper">
          List the main skills you would like to teach.
        </p>
      </div>

      <div>
        <label className="label">Experience</label>
        <textarea
          name="experience"
          placeholder="Briefly describe your professional or teaching background"
          rows={4}
          className="input"
          onChange={handleChange}
        />
      </div>
    </section>

    {/* COURSE PROPOSAL */}
    <section className="p-6 space-y-4">
      <h2 className="text-lg font-semibold">
        Course Proposal
      </h2>

      <div>
        <label className="label">Proposed Course Title</label>
        <input
          name="courseTitle"
          placeholder="Mastering React for Real-World Apps"
          required
          className="input"
          onChange={handleChange}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="label">Course Level</label>
          <select
            name="courseLevel"
            className="input"
            onChange={handleChange}
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>

        <div>
          <label className="label">Category</label>
          <select
            name="courseCategory"
            className="input"
            onChange={handleChange}
          >
            <option>Technology</option>
            <option>Data</option>
            <option>Design</option>
            <option>Management</option>
            <option>Business</option>
            <option>Career</option>
          </select>
        </div>
      </div>

      <div>
        <label className="label">Course Description</label>
        <textarea
          name="courseDescription"
          placeholder="What will students learn and who is this course for?"
          rows={4}
          className="input"
          onChange={handleChange}
        />
      </div>
    </section>

    {/* CREDENTIALS */}
    <section className="p-6 space-y-4">
      <h2 className="text-lg font-semibold">
        Credentials & Proof
      </h2>

      <div>
        <label className="label">Portfolio / Profile Link</label>
        <input
          name="portfolioLink"
          placeholder="LinkedIn, GitHub, personal website"
          className="input"
          onChange={handleChange}
        />
      </div>
    </section>

    {/* MOTIVATION */}
    <section className="p-6 space-y-4">
      <h2 className="text-lg font-semibold">
        Motivation
      </h2>

      <textarea
        name="motivation"
        placeholder="Why do you want to teach on InnovBridge?"
        rows={4}
        className="input"
        onChange={handleChange}
      />
    </section>

    {/* AVAILABILITY */}
    <section className="p-6 space-y-4">
      <h2 className="text-lg font-semibold">
        Availability
      </h2>

      <input
        name="availability"
        placeholder="e.g. 5–10 hours per week"
        className="input"
        onChange={handleChange}
      />
    </section>

    {/* SUBMIT */}
    <footer className="p-6">
      <button
        type="submit"
        className="btn-primary w-full py-3 text-base"
      >
        Submit Mentor Application
      </button>

      <p className="mt-3 text-xs text-gray-500 text-center">
        We typically review applications within 3–5 business days.
      </p>
    </footer>
  </form>
</div>

  );
}
