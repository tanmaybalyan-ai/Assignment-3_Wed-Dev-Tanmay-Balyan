import { useState } from "react";
import "./StudentRow.css";

function StudentRow({ index, student, onUpdateScore }) {
  const [inputScore, setInputScore] = useState(student.score);
  const [editing, setEditing] = useState(false);

  const isPassing = student.score >= 40;

  const handleUpdate = () => {
    if (inputScore === "" || isNaN(inputScore)) return;
    const clamped = Math.min(100, Math.max(0, Number(inputScore)));
    onUpdateScore(student.id, clamped);
    setInputScore(clamped);
    setEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleUpdate();
    if (e.key === "Escape") {
      setInputScore(student.score);
      setEditing(false);
    }
  };

  return (
    <tr className={`student-row ${isPassing ? "row-pass" : "row-fail"}`}>
      <td className="cell-index">{index}</td>
      <td className="cell-name">{student.name}</td>
      <td className="cell-score">
        <span className="score-badge">{student.score}</span>
      </td>
      <td className="cell-status">
        <span className={`status-pill ${isPassing ? "pass" : "fail"}`}>
          {isPassing ? "✓ Pass" : "✗ Fail"}
        </span>
      </td>
      <td className="cell-update">
        {editing ? (
          <div className="edit-group">
            <input
              type="number"
              min="0"
              max="100"
              value={inputScore}
              onChange={(e) => setInputScore(e.target.value)}
              onKeyDown={handleKeyDown}
              className="score-input"
              autoFocus
            />
            <button className="btn btn-save" onClick={handleUpdate}>
              Save
            </button>
            <button
              className="btn btn-cancel"
              onClick={() => {
                setInputScore(student.score);
                setEditing(false);
              }}
            >
              ✕
            </button>
          </div>
        ) : (
          <button className="btn btn-edit" onClick={() => setEditing(true)}>
            Edit
          </button>
        )}
      </td>
    </tr>
  );
}

export default StudentRow;