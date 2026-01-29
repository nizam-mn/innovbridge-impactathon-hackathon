import { useState } from "react";


export default function ProblemDetail({ problem, onClose }) {
  const [solution, setSolution] = useState("");

  if (!problem) return null; // 🛡️ guard

  function handleSubmit() {
    if (solution.trim() === "") {
      alert("Please enter your solution before submitting.");
      return;
    }

    alert("Solution successfully submitted!");
    setSolution("");
    onClose();
  }

  return (
    
    <div className="problem-detail relative">
      <div style={{display : "flex", position:"absolute", top:0, right:0,justifyContent:"right"}}>
        <button onClick={()=>onClose()}>x</button>
      </div>
      <h1 className="font-medium text-2xl" >{problem.title}</h1>
      <h2 className="font-medium text-xl">Startup: {problem.startup}</h2>
      <p style={{ color: "gray" }}>{problem.about}</p>

      <h3>Problem Statement</h3>
      <p>{problem.statement}</p>

      <h3>Submit Your Solution</h3>

      <textarea
      className="border border-gray-400"
        rows="6"
        placeholder="Write your solution here..."
        value={solution}
        onChange={(e) => setSolution(e.target.value)}
      />

      <button class="submit-solution-btn" onClick={handleSubmit}>Submit Solution</button>
    </div>
  );
}