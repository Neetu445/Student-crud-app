import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:3001/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const addStudent = async () => {
    await axios.post("http://localhost:3001/add", {
      name,
      course,
    });
    fetchStudents();
  };

  return (
    <div>
      <h1>Student CRUD App</h1>

      <input
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Course"
        onChange={(e) => setCourse(e.target.value)}
      />

      <button onClick={addStudent}>Add Student</button>

      <h2>Student List</h2>

      {students.map((s) => (
        <div key={s._id}>
          {s.name} - {s.course}
        </div>
      ))}
    </div>
  );
}

export default App;