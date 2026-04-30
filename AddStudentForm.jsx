import { useState } from "react";
import "./AddStudentForm.css";

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [error, setError] = useState("");

  const validate = () => {
    if (!name.trim()) return "Student name is required.";
    if (score === "") return "Score is required.";
    if (isNaN(score) || Number(score) < 0 || Number(score) > 100)
      return "Score must be between 0 and 100.";
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    onAddStudent(name.trim(), Number(score));
    setName("");
    setScore("");
    setError("");
  };

  return (
    <section className="form-section">
      <h2 className="section-title">Add New Student</h2>
      <form className="add-form" onSubmit={handleSubmit} noValidate>
        {error && <p className="form-error">⚠ {error}</p>}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="student-name">Student Name</label>
            <input
              id="student-name"
              type="text"
              placeholder="e.g. Anjali Singh"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label htmlFor="student-score">Score (0–100)</label>
            <input
              id="student-score"
              type="number"
              placeholder="e.g. 75"
              min="0"
              max="100"
              value={score}
              onChange={(e) => {
                setScore(e.target.value);
                setError("");
              }}
              className="form-input"
            />
          </div>
          <div className="form-group form-group--btn">
            <button type="submit" className="btn btn-add">
              + Add Student
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}

export default AddStudentForm;