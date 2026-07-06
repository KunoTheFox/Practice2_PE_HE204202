import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

import DepartmentList from "./page/DepartmentList";
import EmployeeList from "./page/EmployeeList";
import DependentsList from "./page/DependentsList";

const API_URL = "http://localhost:9999";

function App() {
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);
  const [workons, setWorkons] = useState([]);

  const [selectedDepId, setSelectedDepId] = useState(null);
  const [selectedEmpId, setSelectedEmpId] = useState(null);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = () => {
    axios.get(`${API_URL}/departments`).then((res) => setDepartments(res.data));
    axios.get(`${API_URL}/employees`).then((res) => setEmployees(res.data));
    axios.get(`${API_URL}/projects`).then((res) => setProjects(res.data));
    axios.get(`${API_URL}/workons`).then((res) => setWorkons(res.data));
  };

  const handleViewDepartment = (depId) => {
    setSelectedDepId(depId);
    setSelectedEmpId(null);
  };

  const handleViewDependents = (empId) => {
    setSelectedEmpId(empId);
  };

  const handleDependentAdded = (empId, updatedDependents) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        Number(emp.id) === Number(empId)
          ? { ...emp, dependents: updatedDependents }
          : emp
      )
    );
  };

  const filteredEmployees = selectedDepId
    ? employees.filter((e) => Number(e.depId) === Number(selectedDepId))
    : [];

  const selectedEmployee = selectedEmpId
    ? employees.find((e) => Number(e.id) === Number(selectedEmpId))
    : null;

  return (
    <Container fluid className="p-3">
      <h2 className="text-center mb-4">COMPANY MANAGEMENT</h2>
      <Row>
        <Col md={4}>
          <DepartmentList
            departments={departments}
            employees={employees}
            onView={handleViewDepartment}
            selectedDepId={selectedDepId}
          />
        </Col>
        <Col md={4}>
          {selectedDepId ? (
            <EmployeeList
              employees={filteredEmployees}
              projects={projects}
              workons={workons}
              onViewDependents={handleViewDependents}
              selectedEmpId={selectedEmpId}
            />
          ) : (
            <div>Select a department to view employees.</div>
          )}
        </Col>
        <Col md={4}>
          <DependentsList
            employee={selectedEmployee}
            onDependentAdded={handleDependentAdded}
          />
        </Col>
      </Row>
    </Container>
  );
}

export default App;
