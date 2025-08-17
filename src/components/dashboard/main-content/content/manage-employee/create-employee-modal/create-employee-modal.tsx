import React from "react";
import { Modal, Button, Form } from "react-bootstrap";

interface CreateEmployeeModalProps {
  show: boolean;
  handleClose: () => void;
  handleSave: (employee: { name: string; role: string }) => void;
}

const CreateEmployeeModal: React.FC<CreateEmployeeModalProps> = ({ show, handleClose, handleSave }) => {
  const [name, setName] = React.useState("");
  const [role, setRole] = React.useState("");

  const onSave = () => {
    handleSave({ name, role });
    setName("");
    setRole("");
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Modal.Header closeButton className="border-bottom-0">
        <Modal.Title>Create Employee</Modal.Title>
      </Modal.Header>
      <Modal.Body className="create-employee-modal-body">
        <Form className="row g-3">
          <Form.Group className="mb-3 col-6" controlId="formName">
            <Form.Label>Employee Name</Form.Label>
            <Form.Control
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3 col-6" controlId="formPhone">
            <Form.Label>Phone Number</Form.Label>
            <Form.Control
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3 col-6" controlId="formEmail">
            <Form.Label>Email Address</Form.Label>
            <Form.Control
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3 col-6" controlId="formRole">
            <Form.Label>Role</Form.Label>
            <Form.Control
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />
          </Form.Group>

        <Form.Group className="mb-3 col-6" controlId="formAddress">
            <Form.Label>Address</Form.Label>
            <Form.Control
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer className="border-top-0">
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button variant="primary" onClick={onSave}>
          Create
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default CreateEmployeeModal;
