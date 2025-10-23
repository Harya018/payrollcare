import { checkAuth } from './auth.js';
import { createNav } from './nav.js';
import { faker } from '@faker-js/faker';

document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth('Employee');
    if (!user) return;

    createNav(user.role);
    populateAttendanceLog();
});

function populateAttendanceLog() {
    const attendanceBody = document.getElementById('attendance-log-body');
    let html = '';
    for (let i = 0; i < 30; i++) {
        const checkIn = faker.date.recent({ days: 45 });
        const hours = faker.number.float({ min: 6, max: 9, precision: 0.1 });
        const checkOut = new Date(checkIn.getTime() + hours * 60 * 60 * 1000);

        html += `
            <tr>
                <td>${checkIn.toLocaleDateString('en-US')}</td>
                <td>${checkIn.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</td>
                <td>${checkOut.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</td>
                <td>${hours.toFixed(1)} hrs</td>
            </tr>
        `;
    }
    attendanceBody.innerHTML = html;
}
