import { checkAuth } from './auth.js';
import { createNav } from './nav.js';
import { faker } from '@faker-js/faker';

document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth('HR');
    if (!user) return;

    createNav(user.role);
    const employees = generateMockEmployees(45);
    setupWellnessInsights(employees);
});

function generateMockEmployees(count) {
    const employees = [];
    for (let i = 0; i < count; i++) {
        employees.push({
            fullName: faker.person.fullName(),
            stressLevel: faker.number.int({ min: 3, max: 10 }),
        });
    }
    return employees;
}

function setupWellnessInsights(employees) {
    const ctx = document.getElementById('stress-trend-chart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['January', 'February', 'March', 'April', 'May', 'June'],
            datasets: [{
                label: 'Average Company Stress',
                data: [5.2, 5.5, 6.1, 6.8, 6.5, 7.1],
                borderColor: 'rgba(250, 173, 20, 1)',
                backgroundColor: 'rgba(250, 173, 20, 0.1)',
                fill: true,
                tension: 0.4,
            }]
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 10 } } }
    });

    const highStressList = document.getElementById('high-stress-employee-list');
    const highStressEmployees = employees.filter(e => e.stressLevel > 8);
    let listHtml = '';
    if (highStressEmployees.length > 0) {
        highStressEmployees.slice(0, 5).forEach(emp => {
            listHtml += `<li><span>${emp.fullName}</span> <span class="stress-score">${emp.stressLevel}/10</span></li>`;
        });
    } else {
        listHtml = '<li>No employees reporting high stress.</li>';
    }
    highStressList.innerHTML = listHtml;
}
