import React from "react";
import "./navbar.scss";
import { NavLink } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBook, faHouse, faFileExport } from "@fortawesome/free-solid-svg-icons";

const NavbarComponent: React.FC = () => {
  return (
    <div className="sidebar">
      <NavLink to="/dashboard/manage-employee" end>
        <FontAwesomeIcon icon={faHouse} /> Manage Employee
      </NavLink>
      <NavLink to="/dashboard/manage-task">
      <FontAwesomeIcon icon={faBook} /> Manage Task</NavLink>
      <NavLink to="/dashboard/message">
      <FontAwesomeIcon icon={faFileExport} /> Message</NavLink>
    </div>
  );
};

export default NavbarComponent;
