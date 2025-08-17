import React from "react";
import Header from "./header/header";
import NavbarComponent from "./main-content/navbar/navbar.component";
import { Outlet } from "react-router";

const Dashboard: React.FC = () => {
  return (
    <div
      className="dashboard-container"
      style={{ display: "flex", flexDirection: "column", height: "100vh" }}
    >
      <Header />

      <div style={{ display: "flex", flex: 1 }}>
        <NavbarComponent />

        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
