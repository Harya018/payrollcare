import { checkAuth } from './auth.js';
import { createNav } from './nav.js';
import { faker } from '@faker-js/faker';

document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth('HR');
    if (!user) return;

    createNav(user.role);
    populateReportData();

    document.getElementById('print-report-btn').addEventListener('click', () => {
        window.print();
    });
});

function populateReportData() {
    // Key Metrics
    const totalEmployees = 45;
    document.getElementById('metric-total-employees').textContent = totalEmployees;
    document.getElementById('metric-avg-stress').textContent = `${faker.number.float({ min: 5.5, max: 7.5, precision: 1 })} / 10`;
    document.getElementById('metric-total-overtime').textContent = `${faker.number.int({ min: 100, max: 250 })} Hours`;

    // Payroll Summary
    const totalHours = faker.number.float({ min: 6800, max: 7500, precision: 1 });
    const totalPayout = totalHours * 35.50; // Using an average rate
    const wellnessSubmitted = faker.number.int({ min: 35, max: 45 });
    document.getElementById('payroll-total-hours').textContent = `${totalHours.toFixed(1)} hrs`;
    document.getElementById('payroll-total-payout').textContent = `$${totalPayout.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    document.getElementById('payroll-wellness-status').textContent = `${wellnessSubmitted}/${totalEmployees} Submitted`;

    // Employee Distribution
    const positions = {
        "Senior Developer": 10,
        "Junior Developer": 18,
        "HR Manager": 3,
        "Marketing Lead": 7,
        "Designer": 7,
    };
    const tableBody = document.getElementById('employee-distribution-body');
    let html = '';
    for (const [position, count] of Object.entries(positions)) {
        html += `
            <tr>
                <td>${position}</td>
                <td>${count}</td>
            </tr>
        `;
    }
    tableBody.innerHTML = html;
}
