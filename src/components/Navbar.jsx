import React from "react";
const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-light px-4 py-3 d-flex justify-content-between align-items-center">
      <h1 className="navbar-brand fs-3 fw-bold m-0">Brand Name</h1>

      <ul className="d-flex gap-4 list-unstyled m-0">
        <li className="fw-medium">Opportunities</li>
        <li className="fw-medium">Experience</li>
      </ul>

      <div className="d-flex gap-2">
        <button className="btn btn-outline-primary">Login</button>
        <button className="btn btn-primary">SignUp</button>
      </div>
    </nav>
  );
};
export default Navbar;
