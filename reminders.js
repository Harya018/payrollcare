import { checkAuth } from './auth.js';
import { createNav } from './nav.js';
import { faker } from '@faker-js/faker';

let reminders = [];

document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth(); // Works for both roles
    if (!user) return;

    createNav(user.role);
    
    reminders = generateMockReminders(3);
    renderReminders();

    document.getElementById('add-reminder-form').addEventListener('submit', addReminder);
});

function renderReminders() {
    const upcomingList = document.getElementById('upcoming-reminders-list');
    const completedList = document.getElementById('completed-reminders-list');

    upcomingList.innerHTML = '';
    completedList.innerHTML = '';

    const upcoming = reminders.filter(r => !r.completed);
    const completed = reminders.filter(r => r.completed);

    if (upcoming.length > 0) {
        upcoming.forEach(r => upcomingList.innerHTML += createReminderHTML(r));
    } else {
        upcomingList.innerHTML = '<p>You\'re all caught up!</p>';
    }

    if (completed.length > 0) {
        completed.forEach(r => completedList.innerHTML += createReminderHTML(r));
    } else {
        completedList.innerHTML = '<p>No completed reminders yet.</p>';
    }
    
    addEventListeners();
    lucide.createIcons();
}

function createReminderHTML(reminder) {
    return `
        <div class="reminder-item ${reminder.completed ? 'completed' : ''}" data-id="${reminder.id}">
            <p>${reminder.text}</p>
            <div class="reminder-actions">
                ${!reminder.completed ? `<button class="btn-icon complete-btn"><i data-lucide="check"></i></button>` : ''}
                <button class="btn-icon delete-btn"><i data-lucide="trash-2"></i></button>
            </div>
        </div>
    `;
}

function addReminder(e) {
    e.preventDefault();
    const input = document.getElementById('reminder-text');
    const text = input.value.trim();
    if (text) {
        reminders.unshift({
            id: Date.now().toString(),
            text: text,
            completed: false,
        });
        input.value = '';
        renderReminders();
    }
}

function addEventListeners() {
    document.querySelectorAll('.complete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.currentTarget.closest('.reminder-item').dataset.id;
            const reminder = reminders.find(r => r.id === id);
            if (reminder) reminder.completed = true;
            renderReminders();
        });
    });

    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.currentTarget.closest('.reminder-item').dataset.id;
            reminders = reminders.filter(r => r.id !== id);
            renderReminders();
        });
    });
}

function generateMockReminders(count) {
    const mock = [];
    for (let i = 0; i < count; i++) {
        mock.push({
            id: faker.string.uuid(),
            text: faker.lorem.sentence(5),
            completed: false,
        });
    }
    return mock;
}
