class Employee {
  constructor(name, salary, department) {
    this.name = name;
    this.salary = salary;
    this.department = department;
  }

  getDetails() {
    return `${this.name} - ${this.department}`;
  }

  calculateBonus() {
    if (this.salary >= 100000) {
      return this.salary * 0.20;
    } else if (this.salary >= 50000) {
      return this.salary * 0.10;
    } else {
      return this.salary * 0.05;
    }
  }

  getAnnualSalary() {
    return this.salary * 12;
  }
}

class Manager extends Employee {
  constructor(name, salary, department, teamSize) {
    super(name, salary, department);
    this.teamSize = teamSize;
  }

  getDetails() {
    return `${this.name} - ${this.department} - Team Size: ${this.teamSize}`;
  }
}

const emp1 = new Employee("Rahul", 60000, "Development");
const emp2 = new Employee("Priya", 45000, "Testing");
const emp3 = new Employee("Amit", 120000, "Management");
const emp4 = new Employee("Sneha", 80000, "Marketing");
const emp5 = new Manager("Arjun", 110000, "Development", 8);

const employees = [emp1, emp2, emp3, emp4, emp5];

function displayEmployees() {
  const container = document.getElementById("employeeDetails");

  let html = `
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Department</th>
          <th>Monthly Salary</th>
          <th>Annual Salary</th>
          <th>Bonus</th>
          <th>Details</th>
        </tr>
      </thead>
      <tbody>
  `;

  employees.forEach(employee => {
    html += `
      <tr>
        <td>${employee.name}</td>
        <td>${employee.department}</td>
        <td>₹${employee.salary.toFixed(2)}</td>
        <td>₹${employee.getAnnualSalary().toFixed(2)}</td>
        <td>₹${employee.calculateBonus().toFixed(2)}</td>
        <td>${employee.getDetails()}</td>
      </tr>
    `;
  });

  html += `</tbody></table>`;
  container.innerHTML = html;
}

displayEmployees();
