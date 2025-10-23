import { checkAuth } from './auth.js';
import { createNav } from './nav.js';
import { faker } from '@faker-js/faker';

const PAYROLL_CONFIG = {
    weekHoursTarget: 40,
    monthHoursTarget: 160,
};

document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth('Employee');
    if (!user) return;

    initializeDashboard(user);
});

function initializeDashboard(user) {
    createNav(user.role);
    lucide.createIcons();
    
    populateUserInfo(user);
    populateMotivationalQuote();
    setupTabSystem('.stats-card .tab-btn-secondary', '.stats-card .tab-content-secondary');
    setupCheckInSystem();
    
    // For dashboard stats, we'll still calculate some mock hours
    const weeklyHours = faker.number.float({ min: 25, max: 38, precision: 1 });
    const monthlyHours = faker.number.float({ min: 110, max: 150, precision: 1 });
    updatePayrollStats(weeklyHours, monthlyHours, user.hourlyRate || 45.50);
}

function populateUserInfo(user) {
    document.getElementById('welcome-message').textContent = `Welcome, ${user.fullName}`;
    document.getElementById('user-details').textContent = `${user.position} • ${user.employeeId}`;
}

function populateMotivationalQuote() {
    const quotes = [
        "The only way to do great work is to love what you do. - Steve Jobs",
        "Believe you can and you're halfway there. - Theodore Roosevelt",
        "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
        "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
        "Don't watch the clock; do what it does. Keep going. - Sam Levenson"
    ];
    const quoteElement = document.getElementById('motivational-quote');
    if (quoteElement) {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        quoteElement.textContent = quotes[randomIndex];
    }
}

function updatePayrollStats(weeklyTotal, monthlyTotal, rate) {
    document.getElementById('hours-week').textContent = `${weeklyTotal.toFixed(1)} / ${PAYROLL_CONFIG.weekHoursTarget} hours`;
    document.getElementById('pay-week').textContent = `$${(weeklyTotal * rate).toFixed(2)}`;
    document.getElementById('hours-month').textContent = `${monthlyTotal.toFixed(1)} / ${PAYROLL_CONFIG.monthHoursTarget} hours`;
    document.getElementById('pay-month').textContent = `$${(monthlyTotal * rate).toFixed(2)}`;
}

function setupTabSystem(btnSelector, contentSelector) {
    const tabBtns = document.querySelectorAll(btnSelector);
    const tabContents = document.querySelectorAll(contentSelector);

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.tabTarget;
            const targetContent = document.getElementById(targetId);

            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            tabContents.forEach(c => c.classList.remove('active'));
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

function setupCheckInSystem() {
    const checkInBtn = document.getElementById('check-in-btn');
    const checkOutBtn = document.getElementById('check-out-btn');
    const inTimeDisplay = document.getElementById('in-time-display');
    const outTimeDisplay = document.getElementById('out-time-display');

    let state = JSON.parse(localStorage.getItem('checkInState')) || {
        isCheckedIn: false,
        checkInTime: null,
        checkInDate: null,
    };

    const today = new Date().toLocaleDateString('en-US');
    if (state.checkInDate && state.checkInDate !== today) {
        state = { isCheckedIn: false, checkInTime: null, checkInDate: null };
        localStorage.setItem('checkInState', JSON.stringify(state));
    }
    
    function updateUI() {
        if (state.isCheckedIn) {
            checkInBtn.disabled = true;
            checkOutBtn.disabled = false;
            inTimeDisplay.textContent = new Date(state.checkInTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
            outTimeDisplay.textContent = '--:--';
        } else {
            checkInBtn.disabled = false;
            checkOutBtn.disabled = true;
            inTimeDisplay.textContent = '--:--';
            outTimeDisplay.textContent = '--:--';
        }
    }

    checkInBtn.addEventListener('click', () => {
        state.isCheckedIn = true;
        state.checkInTime = new Date().toISOString();
        state.checkInDate = new Date().toLocaleDateString('en-US');
        localStorage.setItem('checkInState', JSON.stringify(state));
        updateUI();
    });

    checkOutBtn.addEventListener('click', () => {
        state.isCheckedIn = false;
        outTimeDisplay.textContent = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        localStorage.setItem('checkInState', JSON.stringify(state));
        checkOutBtn.disabled = true;
    });

    updateUI();
}
