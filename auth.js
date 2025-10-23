export function checkAuth(roleRequired) {
    const user = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!user || (roleRequired && user.role !== roleRequired)) {
        window.location.href = 'index.html';
        return null;
    }
    return user;
}

export function logout() {
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('checkInState'); // Clear employee-specific state
    window.location.href = 'index.html';
}
