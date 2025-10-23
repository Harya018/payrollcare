import { checkAuth } from './auth.js';
import { createNav } from './nav.js';

document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth('Employee');
    if (!user) return;

    createNav(user.role);
});
