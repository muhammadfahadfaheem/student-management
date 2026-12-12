import { useCallback, useEffect, useState } from "react";
import api from "../api.js";
import StudentForm from "./StudentForm.jsx";

export default function Students({ user, onLogout }) {
  const [students, setStudents] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [formState, setFormState] = useState(null); // null | { student }
  const [formError, setFormError] = useState("");

  const load = useCallback(async () => {
    try {
      setPageError("");
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (department) params.department = department;
      if (status) params.status = status;
      const [list, deps] = await Promise.all([
        api.get("/students", { params }),
        api.get("/students/departments"),
      ]);
      setStudents(list.data);
      setDepartments(deps.data);
    } catch (err) {
      if (err.response?.status === 401) return onLogout();
      setPageError(err.response?.data?.message || "Failed to load students");
    } finally {
      setLoading(false);
    }
  }, [search, department, status, onLogout]);

  // debounce search/filter changes
  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  const save = async (data) => {
    setFormError("");
    try {
      if (formState.student) {
        await api.put(`/students/${formState.student._id}`, data);
      } else {
        await api.post("/students", data);
      }
      setFormState(null);
      load();
    } catch (err) {
      setFormError(err.response?.data?.message || "Failed to save");
    }
  };

  const remove = async (s) => {
    if (!window.confirm(`Delete ${s.name}?`)) return;
    try {
      await api.delete(`/students/${s._id}`);
      load();
    } catch (err) {
      setPageError(err.response?.data?.message || "Failed to delete");
    }
  };

  return (
    <div className="container">
      <header className="topbar">
        <h1>Student Management</h1>
        <div className="user">
          <span className="muted">Hi, {user.name}</span>
          <button className="btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="card">
        <div className="toolbar">
          <input
            className="search"
            placeholder="Search by name, roll no or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="">All departments</option>
            {departments.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
          <button
            className="btn primary"
            onClick={() => {
              setFormError("");
              setFormState({ student: null });
            }}
          >
            + Add student
          </button>
        </div>

        {pageError && <div className="error">{pageError}</div>}

        {loading ? (
          <p className="muted pad">Loading...</p>
        ) : students.length === 0 ? (
          <p className="muted pad">No students found.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s._id}>
                    <td>{s.rollNo}</td>
                    <td>{s.name}</td>
                    <td>{s.email}</td>
                    <td>{s.phone || "-"}</td>
                    <td>{s.department}</td>
                    <td>
                      <span
                        className={`badge ${
                          s.status === "Active" ? "ok" : "off"
                        }`}
                      >
                        {s.status}
                      </span>
                    </td>
                    <td className="row-actions">
                      <button
                        className="btn small"
                        onClick={() => {
                          setFormError("");
                          setFormState({ student: s });
                        }}
                      >
                        Edit
                      </button>
                      <button
                        className="btn small danger"
                        onClick={() => remove(s)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {formState && (
        <StudentForm
          initial={formState.student}
          error={formError}
          onSave={save}
          onCancel={() => setFormState(null)}
        />
      )}
    </div>
  );
}
