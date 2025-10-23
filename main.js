// --- DOM Elements ---
const loginTabBtn = document.getElementById('login-tab-btn');
const registerTabBtn = document.getElementById('register-tab-btn');
const loginFormContainer = document.getElementById('login-form');
const registerFormContainer = document.getElementById('register-form');
const loginForm = loginFormContainer.querySelector('form');
const registerForm = registerFormContainer.querySelector('form');
const loginEmailInput = document.getElementById('login-email');
const securityKeyGroup = document.getElementById('hr-security-key-group');

// --- TAB SWITCHING LOGIC ---
function switchTab(activeBtn, inactiveBtn, activeForm, inactiveForm) {
  activeBtn.classList.add('active');
  inactiveBtn.classList.remove('active');
  activeForm.classList.add('active');
  inactiveForm.classList.remove('active');
}

loginTabBtn.addEventListener('click', () => {
  switchTab(loginTabBtn, registerTabBtn, loginFormContainer, registerFormContainer);
});

registerTabBtn.addEventListener('click', () => {
  switchTab(registerTabBtn, loginTabBtn, registerFormContainer, loginFormContainer);
});

// --- DYNAMIC SECURITY KEY FIELD ---
loginEmailInput.addEventListener('keyup', () => {
    const email = loginEmailInput.value;
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];
    const potentialUser = registeredUsers.find(user => user.email.toLowerCase() === email.toLowerCase());

    if (potentialUser && potentialUser.role === 'HR') {
        securityKeyGroup.style.display = 'block';
    } else {
        securityKeyGroup.style.display = 'none';
    }
});

// --- FORM SUBMISSION LOGIC ---
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];
    
    const foundUser = registeredUsers.find(user => user.email.toLowerCase() === email.toLowerCase());

    if (!foundUser) {
        alert('User not found. Please register first or check your email.');
        return;
    }

    // --- HR SECURITY KEY CHECK ---
    if (foundUser.role === 'HR') {
        const securityKey = document.getElementById('login-security-key').value;
        if (securityKey !== foundUser.securityKey) {
            alert('Invalid HR Security Key. Access denied.');
            return;
        }
    }

    // --- PERSONALIZATION ---
    const MOCK_USER_DATA = {
        fullName: foundUser.fullName,
        position: foundUser.position,
        employeeId: `EMP-${Math.floor(10000 + Math.random() * 90000)}`,
        hourlyRate: 45.50, // This can be expanded in a real backend
        role: foundUser.role,
    };
    
    localStorage.setItem('loggedInUser', JSON.stringify(MOCK_USER_DATA));

    if (foundUser.role === 'Employee') {
        window.location.href = 'employee-dashboard.html';
    } else { // HR Role
        window.location.href = 'hr-dashboard.html';
    }
});

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const newUser = {
        fullName: document.getElementById('register-fullname').value,
        email: document.getElementById('register-email').value,
        role: document.getElementById('register-role').value,
        position: document.getElementById('register-position').value,
    };

    if (!newUser.fullName || !newUser.email || !newUser.role || !newUser.position) {
        alert('Please fill out all fields.');
        return;
    }

    let registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];
    
    if (registeredUsers.some(user => user.email.toLowerCase() === newUser.email.toLowerCase())) {
        alert('A user with this email already exists. Please log in.');
        switchTab(loginTabBtn, registerTabBtn, loginFormContainer, registerFormContainer);
        return;
    }

    // --- GENERATE SECURITY KEY FOR HR ---
    let successMessage = 'Account creation successful! Please log in.';
    if (newUser.role === 'HR') {
        newUser.securityKey = `HR-${Math.floor(10000 + Math.random() * 90000)}`;
        successMessage = `HR Account created! Your security key is: ${newUser.securityKey}. Please save it and log in.`;
    }

    registeredUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));

    alert(successMessage);
    registerForm.reset();
    switchTab(loginTabBtn, registerTabBtn, loginFormContainer, registerFormContainer);
});


// Initialize with the login tab active
document.addEventListener('DOMContentLoaded', () => {
  switchTab(loginTabBtn, registerTabBtn, loginFormContainer, registerFormContainer);
});
