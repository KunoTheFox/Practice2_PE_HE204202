import { useState } from "react";
import { Table, Form, Button } from "react-bootstrap";
import axios from "axios";

const RELATIONSHIP_OPTIONS = [
  "Wife",
  "Son",
  "Daughter",
  "Father",
  "Mother",
  "Father in law",
  "Mother in law",
];

function DependentsList({ employee, onDependentAdded }) {
  const [fullName, setFullName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [relationship, setRelationship] = useState("");
  const [errors, setErrors] = useState([]);

  if (!employee) {
    return (
      <div>
        <h5>Dependents List</h5>
        <div>Select an employee to view dependents.</div>
      </div>
    );
  }

  const dependents = employee.dependents || [];

  const validate = () => {
    const errs = [];
    if (!fullName.trim()) {
      errs.push("Fullname is required");
    }
    if (!birthDate) {
      errs.push("Birthdate is required");
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const bd = new Date(birthDate);
      if (bd >= today) {
        errs.push("Birthdate must be before today");
      }
    }
    if (!relationship) {
      errs.push("Please choose a relationship");
    }
    return errs;
  };

  const handleAdd = async () => {
    const errs = validate();
    setErrors(errs);
    if (errs.length > 0) return;

    const newDependent = {
      fullName: fullName.trim(),
      birthDate,
      relationship,
    };

    const updatedDependents = [...dependents, newDependent];

    try {
      await axios.put(`http://localhost:9999/employees/${employee.id}`, {
        ...employee,
        dependents: updatedDependents,
      });
      onDependentAdded(employee.id, updatedDependents);
      setFullName("");
      setBirthDate("");
      setRelationship("");
      setErrors([]);
    } catch (err) {
      setErrors(["Failed to add dependent. Please try again."]);
    }
  };

  return (
    <div>
      <h5>Dependents List</h5>
      {dependents.length === 0 ? (
        <div className="text-danger">No dependents</div>
      ) : (
        <Table bordered hover size="sm">
          <thead>
            <tr>
              <th>No.</th>
              <th>Name</th>
              <th>Birthdate</th>
              <th>Relationship</th>
            </tr>
          </thead>
          <tbody>
            {dependents.map((d, idx) => (
              <tr key={idx}>
                <td>{idx + 1}</td>
                <td>{d.fullName}</td>
                <td>{d.birthDate}</td>
                <td>{d.relationship}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      <h6 className="mt-3">Add new dependents</h6>

      {errors.length > 0 && (
        <div className="alert alert-danger p-2">
          <div>Errors:</div>
          <ul className="mb-0">
            {errors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      <Form.Group className="mb-2">
        <Form.Label>Fullname</Form.Label>
        <Form.Control
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Birthdate</Form.Label>
        <Form.Control
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
        />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Relationship</Form.Label>
        <Form.Select
          value={relationship}
          onChange={(e) => setRelationship(e.target.value)}
        >
          <option value="">--- Type of relationship ---</option>
          {RELATIONSHIP_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </Form.Select>
      </Form.Group>

      <Button variant="success" className="w-100" onClick={handleAdd}>
        Add
      </Button>
    </div>
  );
}

export default DependentsList;
