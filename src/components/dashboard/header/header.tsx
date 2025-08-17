import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell } from "@fortawesome/free-regular-svg-icons";
import React from "react";
import { faCircleUser } from "@fortawesome/free-solid-svg-icons";
import "./header.scss"; // Assuming you have a CSS file for styles

const Header: React.FC = () => {
  return (
    <header
      style={{
        padding: "1rem"
      }}
    >
        <div className="d-flex justify-content-end align-items-center">
        <FontAwesomeIcon icon={faBell}  className="icon-bell"/>
        <FontAwesomeIcon icon={faCircleUser}  className="icon-avatar"/>
      </div>
    </header>
  );
};

export default Header;
