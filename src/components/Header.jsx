function Header({ onAdd }) {
  return (
    <div className="d-flex justify-content-between align-items-center my-4">
      <h2>User Management Dashboard</h2>

      <button className="btn btn-primary" onClick={onAdd}>
        Add User
      </button>
    </div>
  );
}

export default Header;