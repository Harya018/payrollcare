import { checkAuth } from './auth.js';
import { createNav } from './nav.js';
import { faker } from '@faker-js/faker';

document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth('HR');
    if (!user) return;

    createNav(user.role);
    populateAggregateCards();
});

function populateAggregateCards() {
    document.getElementById('total-employees').textContent = '45';
    document.getElementById('average-stress').textContent = `${faker.number.float({ min: 5.5, max: 7.5, precision: 0.1 })} / 10`;
    document.getElementById('total-overtime').textContent = `${faker.number.int({ min: 100, max: 250 })} Hours`;
}
