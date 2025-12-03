let count = 0;
function updateCountDisplay() {
    document.getElementById('empCount').textContent = count;
}

const form = document.getElementById('addForm');
const employeeTableBody = document.querySelector('#employeeTable tbody');
const STORAGE_KEY = 'employees';

        // Loading employees from localStorage on page load
        window.onload = () => {
            const employees = getEmployeesFromLocalStorage();
            employees.forEach(employee => addEmployeeToTable(employee));
        };

        // Add employee
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const IDInput = document.getElementById('ID');
const nameInput = document.getElementById('name');
const extensionInput = document.getElementById('extension');
const emailInput = document.getElementById('email');
const departmentInput = document.getElementById('department');
            const newEmployee = {
      id: Date.now(), 
      ID: IDInput.value,
      name: nameInput.value,
      extension: extensionInput.value,
      email:emailInput.value,
      department: departmentInput.value
    };
        

            addEmployeeToTable(newEmployee);
            saveEmployeeToLocalStorage(newEmployee);

            // Cleaning the form
            form.reset();
        });

        // Function for adding an employee to a table
        function addEmployeeToTable(employee) {
            const row = document.createElement('tr');
            row.setAttribute('data-id', employee.id);

            row.innerHTML = `
                <td>${employee.ID}</td>
                <td>${employee.name}</td>
                <td>${employee.extension}</td>
                <td>${employee.email}</td>
                <td>${employee.department}</td>
                <td><button class="deleteButton">X</button></td>
            `;
            employeeTableBody.appendChild(row);
count++;
        updateCountDisplay();  
            // Adding an event handler to the delete button
            row.querySelector('.deleteButton').addEventListener('click', () => {
                deleteEmployee(employee.id);
                
                
            });
        }

        // Function for getting workers from localStorage
        function getEmployeesFromLocalStorage() {
            const employees = localStorage.getItem(STORAGE_KEY);
            return employees ? JSON.parse(employees) : [];
        }

        // Function for save  employee localStorage
        function saveEmployeeToLocalStorage(newEmployee) {
            const employees = getEmployeesFromLocalStorage();
            employees.push(newEmployee);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
        }

        // Function delete employee
        function deleteEmployee(id) {
            // Delete from localStorage
            let employees = getEmployeesFromLocalStorage();
            employees = employees.filter(employee => employee.id !== id);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));

            // Delete from DOM (Table)
            const rowToDelete = employeeTableBody.querySelector(`tr[data-id='${id}']`);
            if (rowToDelete) {
                rowToDelete.remove();
            }
        count--;
        updateCountDisplay();

        }

