import React from "react";
const Navbar=()=>{
return (
    <nav className="navbar">
        <h1 className="">Brand Name</h1>
        <ul className="d-flex gap-3 list-unstyled">
            <li>Opportunities</li>
            <li>Experience</li>
        </ul>
        <div className="d-flex gap-2">
            <button className="btn btn-outline-primary">Login</button>
            <button className="btn btn-primary">SignUp</button>
        </div>
    </nav>
)
}
export default Navbar;