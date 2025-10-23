import { checkAuth } from './auth.js';
import { createNav } from './nav.js';
import { faker } from '@faker-js/faker';

document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth('Employee');
    if (!user) return;

    createNav(user.role);
    document.getElementById('current-month').textContent = new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' });

    calculateAndDisplayWellnessStats();
});

function calculateAndDisplayWellnessStats() {
    const STANDARD_WORK_DAY_HOURS = 8;
    const currentMonth = new Date();
    const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();

    let totalOvertime = 0;
    let totalRestHours = 0;
    let workdays = 0;

    // Simulate data for each day of the month, assuming work only on weekdays
    for (let i = 1; i <= daysInMonth; i++) {
        const day = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i);
        if (day.getDay() > 0 && day.getDay() < 6) { // Monday to Friday
            workdays++;
            // Simulate a workday between 7 and 10.5 hours
            const hoursWorked = faker.number.float({ min: 7, max: 10.5, precision: 1 });
            
            if (hoursWorked > STANDARD_WORK_DAY_HOURS) {
                totalOvertime += hoursWorked - STANDARD_WORK_DAY_HOURS;
            }

            totalRestHours += (24 - hoursWorked);
        }
    }

    const averageRestTime = workdays > 0 ? totalRestHours / workdays : 24;

    document.getElementById('total-overtime').textContent = `${totalOvertime.toFixed(1)} Hours`;
    document.getElementById('avg-rest-time').textContent = `${averageRestTime.toFixed(1)} Hours / Day`;
}
