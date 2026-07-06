import { Accordion, Table, Button } from "react-bootstrap";

function EmployeeList({
  employees,
  projects,
  workons,
  onViewDependents,
  selectedEmpId,
}) {
  const getProjectsForEmployee = (empId) => {
    return workons
      .filter((w) => Number(w.empId) === Number(empId))
      .map((w) => {
        const project = projects.find(
          (p) => Number(p.id) === Number(w.proId)
        );
        return {
          workId: w.id,
          proName: project ? project.proName : "",
          workHours: w.workHours,
        };
      });
  };

  const calcSalary = (empSalary, workHours) => {
    const hourly = empSalary / 176;
    return hourly * workHours;
  };

  const formatVND = (value) => {
    return Math.round(value).toLocaleString("vi-VN");
  };

  return (
    <div>
      <h5>Employee List</h5>
      {employees.length === 0 ? (
        <div>No employees</div>
      ) : (
        <Accordion>
          {employees.map((emp, idx) => {
            const empProjects = getProjectsForEmployee(emp.id);
            const totalSalary = empProjects.reduce(
              (sum, p) => sum + calcSalary(emp.empSalary, p.workHours),
              0
            );
            return (
              <Accordion.Item eventKey={String(idx)} key={emp.id}>
                <Accordion.Header>
                  #{idx + 1} - {emp.empName.firstName} {emp.empName.lastName}
                  {emp.supervisorId === null ? " - Manager" : ""}
                </Accordion.Header>
                <Accordion.Body>
                  <ul>
                    <li>EmployeeId: {emp.id}</li>
                    <li>Gender: {emp.empGender}</li>
                    <li>BirthDate: {emp.empBirthdate}</li>
                  </ul>

                  <Button
                    size="sm"
                    variant="primary"
                    className="mb-3"
                    onClick={() => onViewDependents(emp.id)}
                  >
                    View Dependents
                  </Button>

                  <div>Work on projects</div>
                  <Table bordered hover size="sm">
                    <thead>
                      <tr>
                        <th>WorkId</th>
                        <th>Project name</th>
                        <th>Work hours</th>
                        <th>Salary (VND)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {empProjects.map((p) => (
                        <tr key={p.workId}>
                          <td>{p.workId}</td>
                          <td>{p.proName}</td>
                          <td>{p.workHours}</td>
                          <td>
                            {formatVND(calcSalary(emp.empSalary, p.workHours))}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>

                  <div className="bg-light p-2 fw-bold">
                    Projects Salary: {formatVND(totalSalary)} VND
                  </div>
                </Accordion.Body>
              </Accordion.Item>
            );
          })}
        </Accordion>
      )}
    </div>
  );
}

export default EmployeeList;
