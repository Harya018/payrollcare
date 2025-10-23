import { checkAuth } from './auth.js';
import { createNav } from './nav.js';
import { faker } from '@faker-js/faker';

const POSITIONS = ["Junior Developer", "Senior Developer", "Marketing Lead", "Designer"];

document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth('HR');
    if (!user) return;

    createNav(user.role);
    const employees = generateMockEmployees(45);
    populateEmployeeManagementTable(employees);
});

function generateMockEmployees(count) {
    const employees = [];
    for (let i = 0; i < count; i++) {
        const fullName = faker.person.fullName();
        employees.push({
            id: `EMP-${faker.string.numeric(5)}`,
            fullName,
            email: faker.internet.email({ firstName: fullName.split(' ')[0] }),
            position: faker.helpers.arrayElement(POSITIONS),
            status: faker.helpers.arrayElement(['Checked-In', 'Checked-Out']),
        });
    }
    return employees;
}

function populateEmployeeManagementTable(employees) {
    const tableBody = document.getElementById('employee-list-body');
    let html = '';
    employees.forEach(emp => {
        html += `
            <tr>
                <td>${emp.fullName}</td>
                <td>${emp.id}</td>
                <td>${emp.position}</td>
                <td>${emp.email}</td>
                <td><span class="status-badge ${emp.status.replace('-', '').toLowerCase()}">${emp.status}</span></td>
            </tr>
        `;
    });
    tableBody.innerHTML = html;
}
