import { useState } from "react";

function UserForm({ addUser }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "IT",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email
    ) {
      alert("Please fill all fields");
      return;
    }

    addUser(formData);

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      department: "IT",
    });
  };

  return (
    <div className="card p-3 mb-3">
      <h4>Add User</h4>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="First Name"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
        />

        <input
          type="text"
          className="form-control mb-2"
          placeholder="Last Name"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
        />

        <input
          type="email"
          className="form-control mb-2"
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <select
          className="form-select mb-3"
          name="department"
          value={formData.department}
          onChange={handleChange}
        >
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Sales">Sales</option>
          <option value="Marketing">Marketing</option>
        </select>

        <button type="submit" className="btn btn-success">
          Save User
        </button>
      </form>
    </div>
  );
}

export default UserForm;