import React from "react";
import "./manage-employee.scss";
import { Table } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import CreateEmployeeModal from "./create-employee-modal/create-employee-modal";

const ManageEmployee: React.FC = () => {
  const state = {
    employees: [
      { id: 1, name: "Mark", email: "eabnc", status: "Active" },
      { id: 2, name: "John", email: "eabnc", status: "Inactive" },
      { id: 3, name: "Jane", email: "eabnc", status: "Active" },
      { id: 4, name: "Doe", email: "eabnc", status: "Active" },
    ],
  };
  const [showModal, setShowModal] = React.useState(false);
  const handleSave = (employee: { name: string; role: string }) => {
    console.log("New Employee:", employee);
    // TODO: Call API to save employee
  };
  return (
    <div className="manage-employee-container">
      <h2 className="title">Manage Employee</h2>
      <div className="d-flex justify-content-between align-items-center px-4 py-3 border">
        <span className="total-employees">4 Employees</span>
        <div className="action-buttons">
          <button className="btn btn-create-employee" onClick={() => setShowModal(true)}>
            <FontAwesomeIcon icon={faPlus}  />{" "}
            Create Employee
          </button>
          <button className="btn btn-filter">
            <FontAwesomeIcon icon={faMagnifyingGlass} /> Filter
          </button>
        </div>
      </div>
      <Table hover responsive className="employee-table">
        <thead>
          <tr>
            <th>Employee name</th>
            <th>Email</th>
            <th>Status</th>
            <th style={{ textAlign: "start" }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {state.employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.name}</td>
              <td>{employee.email}</td>
              <td>
                <button
                  className={`btn ${employee.status === "Active" ? "btn-success-custom" : "btn-secondary"}`}
                >
                  {employee.status}
                </button>
              </td>
              <td className="d-flex align-items-center gap-2 justify-content-flex-start">
                <button className="btn btn-primary">Edit</button>
                <button className="btn btn-danger">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <CreateEmployeeModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        handleSave={handleSave}
      />
    </div>
  );
};

export default ManageEmployee;
