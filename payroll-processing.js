import { checkAuth } from './auth.js';
import { createNav } from './nav.js';
import { faker } from '@faker-js/faker';

document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth('HR');
    if (!user) return;

    createNav(user.role);
    document.getElementById('current-month').textContent = new Date().toLocaleString('en-US', { month: 'long' });
    
    const employees = generateMockEmployees(45);
    populatePayrollProcessingTable(employees);

    document.getElementById('run-payroll-btn').addEventListener('click', () => {
        alert('Payroll run initiated! This would trigger a backend process.');
    });
});

function generateMockEmployees(count) {
    const employees = [];
    for (let i = 0; i < count; i++) {
        employees.push({
            fullName: faker.person.fullName(),
            totalHours: faker.number.float({ min: 140, max: 175, precision: 0.1 }),
            hourlyRate: faker.number.float({ min: 20, max: 60, precision: 0.2 }),
            wellnessStatus: faker.helpers.arrayElement(['Submitted', 'Pending']),
        });
    }
    return employees;
}

function populatePayrollProcessingTable(employees) {
    const tableBody = document.getElementById('payroll-summary-body');
    let html = '';
    employees.forEach(emp => {
        const calculatedPay = (emp.totalHours * emp.hourlyRate).toFixed(2);
        html += `
            <tr>
                <td>${emp.fullName}</td>
                <td>${emp.totalHours.toFixed(1)} hrs</td>
                <td>$${calculatedPay}</td>
                <td><span class="status-badge ${emp.wellnessStatus.toLowerCase()}">${emp.wellnessStatus}</span></td>
            </tr>
        `;
    });
    tableBody.innerHTML = html;
}
