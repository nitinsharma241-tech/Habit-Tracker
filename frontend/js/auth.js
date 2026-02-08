// 1. Registration Handle 
function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPass').value; // Password field

    // User data with Password
    const user = { name, email, password };
    
    // Save to LocalStorage
    localStorage.setItem('habitUser', JSON.stringify(user));
    
    alert("Account created! Now login with your email and password.");
    window.location.href = 'login.html';
}

// 2. Login Handle 
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPass').value; // Password field
    
    // Get stored data
    const storedUser = JSON.parse(localStorage.getItem('habitUser'));

    // Check: Email AND Password must match
    if (storedUser && storedUser.email === email && storedUser.password === password) {
        localStorage.setItem('isLoggedIn', 'true');
        window.location.href = 'dashboard.html';
    } else {
        alert("Invalid Email or Password! Please try again.");
    }
}

// 3. Route Guard 
function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const privatePages = ['dashboard.html', 'history.html'];
    
    const isPrivate = privatePages.some(page => window.location.pathname.includes(page));
    
    if (isPrivate && isLoggedIn !== 'true') {
        window.location.href = 'login.html';
    }
}
checkAuth();

// 4. Logout Handle 
function logout() {
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'login.html';
}

// Page load hote hi security check run karein
checkAuth();