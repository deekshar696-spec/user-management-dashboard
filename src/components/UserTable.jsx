function UserTable({ users }) {
  return (
    <div className="table-responsive">
      <table className="table table-bordered table-hover table-striped">

        <thead className="table-dark">

          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {users.map((user) => (

            <tr key={user.id}>

              <td>{user.id}</td>

              <td>{user.firstName}</td>

              <td>{user.lastName}</td>

              <td>{user.email}</td>

              <td>{user.department}</td>

              <td>

                <button className="btn btn-warning btn-sm me-2">
    Edit
  </button>

  <button className="btn btn-danger btn-sm">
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

export default UserTable;