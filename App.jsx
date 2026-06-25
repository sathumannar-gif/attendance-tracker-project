import { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "VENKADESH",
      batch: "Batch A",
      status: "Present",
      date: "2026-06-13",
    },
    {
      id: 2,
      name: "UDHAYA KUMAR",
      batch: "Batch B",
      status: "Absent",
      date: "2026-06-13",
    },
    {
      id: 3,
      name: "SHARMILA",
      batch: "Batch c",
      status: "Present",
      date:  "2026-06-14",
    },
  ]);

  const [name, setName] = useState("");
  const [batch, setBatch] = useState("");
  const [status, setStatus] = useState("Present");

  const [batchFilter, setBatchFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const addStudent = () => {
    if (!name || !batch) return;

    const newStudent = {
      id: Date.now(),
      name,
      batch,
      status,
      date: new Date().toISOString().split("T")[0],
    };

    setStudents([...students, newStudent]);
    setName("");
    setBatch("");
    setStatus("Present");
  };

  const deleteStudent = (id) => {
    const updatedStudents = students.filter(
      (student) => student.id !== id
    );

    setStudents(updatedStudents);
  };

  const filteredStudents = students.filter((student) => {
    const batchMatch =
      batchFilter === "" || student.batch === batchFilter;

    const dateMatch =
      dateFilter === "" || student.date === dateFilter;

    return batchMatch && dateMatch;
  });

  const presentCount = students.filter(
    (student) => student.status === "Present"
  ).length;

  const percentage =
    students.length > 0
      ? ((presentCount / students.length) * 100).toFixed(1)
      : 0;

  return (
    <div className="container">
      <h1>Trainer Attendance Dashboard</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Batch"
          value={batch}
          onChange={(e) => setBatch(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Present</option>
          <option>Absent</option>
        </select>

        <button onClick={addStudent}>Add Student</button>
      </div>

      <div className="summary">
        <h3>Total Students: {students.length}</h3>
        <h3>Attendance Percentage: {percentage}%</h3>
      </div>

      <div className="filters">
        <select
          value={batchFilter}
          onChange={(e) => setBatchFilter(e.target.value)}
        >
          <option value="">All Batches</option>
          <option value="Batch A">Batch A</option>
          <option value="Batch B">Batch B</option>
        </select>

        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
        />
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Batch</th>
            <th>Status</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.batch}</td>
              <td
                className={
                  student.status === "Present"
                    ? "present"
                    : "absent"
                }
              >
                {student.status}
              </td>
              <td>{student.date}</td>

              <td>
                <button
                  className="delete-btn"
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;