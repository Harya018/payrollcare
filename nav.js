import { logout } from './auth.js';

const employeeNavLinks = [
    { href: 'employee-dashboard.html', icon: 'layout-dashboard', text: 'Dashboard' },
    { href: 'attendance-log.html', icon: 'calendar-days', text: 'Attendance Log' },
    { href: 'work-management.html', icon: 'kanban-square', text: 'Work Management' },
    { href: 'reminders.html', icon: 'bell', text: 'Reminders' },
    { href: 'monthly-wellness.html', icon: 'heart-pulse', text: 'Monthly Wellness' },
    { href: 'payslip-history.html', icon: 'receipt', text: 'Payslip History' },
];

const hrNavLinks = [
    { href: 'hr-dashboard.html', icon: 'layout-dashboard', text: 'Dashboard' },
    { href: 'employee-management.html', icon: 'user-cog', text: 'Employee Management' },
    { href: 'work-management.html', icon: 'kanban-square', text: 'Work Management' },
    { href: 'reminders.html', icon: 'bell', text: 'Reminders' },
    { href: 'wellness-insights.html', icon: 'bar-chart-3', text: 'Wellness Insights' },
    { href: 'payroll-processing.html', icon: 'credit-card', text: 'Payroll Processing' },
    { href: 'hr-reports.html', icon: 'file-text', text: 'Company Reports' },
];

export function createNav(role) {
    const navLinks = role === 'HR' ? hrNavLinks : employeeNavLinks;
    const currentPage = window.location.pathname.split('/').pop();

    const navHTML = `
        <nav class="sidebar-nav">
            <div class="sidebar-header">
                <h2>PayrollCare</h2>
            </div>
            <ul class="nav-links">
                ${navLinks.map(link => `
                    <li>
                        <a href="${link.href}" class="${currentPage === link.href ? 'active' : ''}">
                            <i data-lucide="${link.icon}"></i>
                            <span>${link.text}</span>
                        </a>
                    </li>
                `).join('')}
            </ul>
            <div class="sidebar-footer">
                <button id="logout-btn" class="btn-logout">
                    <i data-lucide="log-out"></i>
                    <span>Logout</span>
                </button>
            </div>
        </nav>
    `;
    
    document.body.insertAdjacentHTML('afterbegin', navHTML);
    const logoutBtn = document.getElementById('logout-btn');
    if(logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
    
    setupSidebarToggle();
    lucide.createIcons();
}

function setupSidebarToggle() {
    const toggleBtn = document.getElementById('sidebar-toggle');
    if (!toggleBtn) return;

    // Apply initial state from localStorage
    if (localStorage.getItem('sidebarState') === 'collapsed') {
        document.body.classList.add('sidebar-collapsed');
    }

    toggleBtn.addEventListener('click', () => {
        const isMobile = window.innerWidth <= 768;
        if (isMobile) {
            document.body.classList.toggle('sidebar-open');
        } else {
            document.body.classList.toggle('sidebar-collapsed');
            if (document.body.classList.contains('sidebar-collapsed')) {
                localStorage.setItem('sidebarState', 'collapsed');
            } else {
                localStorage.setItem('sidebarState', 'expanded');
            }
        }
    });
}
