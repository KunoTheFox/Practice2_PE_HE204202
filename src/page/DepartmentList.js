import { Table, Button } from "react-bootstrap";

function DepartmentList({ departments, employees, onView, selectedDepId }) {
  const getManagerName = (managerId) => {
    const manager = employees.find((e) => Number(e.id) === Number(managerId));
    if (!manager) return "";
    return `${manager.empName.firstName} ${manager.empName.lastName}`;
  };

  return (
    <div>
      <h5>Department List</h5>
      <Table bordered hover size="sm">
        <thead>
          <tr>
            <th>DepName</th>
            <th>Manager</th>
            <th>Employees</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((dep) => (
            <tr
              key={dep.id}
              className={
                Number(selectedDepId) === Number(dep.id) ? "table-active" : ""
              }
            >
              <td>{dep.depName}</td>
              <td>{getManagerName(dep.managerId)}</td>
              <td>
                <Button
                  size="sm"
                  variant={
                    Number(selectedDepId) === Number(dep.id)
                      ? "success"
                      : "info"
                  }
                  onClick={() => onView(dep.id)}
                >
                  View
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default DepartmentList;
