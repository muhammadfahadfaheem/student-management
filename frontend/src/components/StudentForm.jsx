import { useState } from "react";

const empty = {
  name: "",
  rollNo: "",
  email: "",
  phone: "",
  department: "",
  status: "Active",
};

export default function StudentForm({ initial, onSave, onCancel, error }) {
  const [form, setForm] = useState(initial ? { ...empty, ...initial } : empty);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const { _id, createdAt, updatedAt, __v, ...data } = form;
    onSave(data);
  };

  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <form
        className="card modal"
        onClick={(e) => e.stopPropagation()}
        onSubmit={submit}
      >
        <h2>{initial ? "Edit student" : "Add student"}</h2>

        <div className="grid">
          <label>
            Name
            <input name="name" value={form.name} onChange={change} required />
          </label>
          <label>
            Roll No
            <input
              name="rollNo"
              value={form.rollNo}
              onChange={change}
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={change}
              required
            />
          </label>
          <label>
            Phone
            <input name="phone" value={form.phone} onChange={change} />
          </label>
          <label>
            Department
            <input
              name="department"
              value={form.department}
              onChange={change}
              required
            />
          </label>
          <label>
            Status
            <select name="status" value={form.status} onChange={change}>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </label>
        </div>

        {error && <div className="error">{error}</div>}

        <div className="actions">
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn primary">Save</button>
        </div>
      </form>
    </div>
  );
}
