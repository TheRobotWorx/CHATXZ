// Authentication Functions

/**
 * Initialize guest user
 */
function initializeGuestUser() {
    let currentUser = getLocalStorage('currentUser');
    
    if (!currentUser) {
        currentUser = {
            id: generateId(),
            username: 'Guest_' + Math.floor(Math.random() * 10000),
            email: null,
            avatar: null,
            isGuest: true,
            createdAt: Date.now()
        };
        setLocalStorage('currentUser', currentUser);
    }
    
    return currentUser;
}

/**
 * Get current user
 */
function getCurrentUser() {
    let currentUser = getLocalStorage('currentUser');
    
    if (!currentUser) {
        currentUser = initializeGuestUser();
    }
    
    return currentUser;
}

/**
 * Handle Sign In
 */
function handleSignIn(event) {
    event.preventDefault();
    
    const username = document.getElementById('signin-username').value.trim();
    const password = document.getElementById('signin-password').value;
    
    if (!username || !password) {
        showToast('Please enter username and password', 'warning');
        return;
    }
    
    // Get all users
    const users = getLocalStorage('users') || [];
    const user = users.find(u => u.username === username);
    
    if (!user) {
        showToast('User not found', 'danger');
        return;
    }
    
    // Simple password check (in production, use proper hashing)
    if (user.password !== hashPassword(password)) {
        showToast('Invalid password', 'danger');
        return;
    }
    
    // Set as current user
    setLocalStorage('currentUser', {
        id: user.id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        isGuest: false,
        createdAt: user.createdAt
    });
    
    showToast(`Welcome back, ${user.username}!`, 'success');
    bootstrap.Modal.getInstance(document.getElementById('authModal')).hide();
    
    // Refresh page or redirect
    setTimeout(() => window.location.reload(), 1500);
}

/**
 * Handle Sign Up
 */
function handleSignUp(event) {
    event.preventDefault();
    
    const username = document.getElementById('signup-username').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    const avatarInput = document.getElementById('signup-avatar');
    
    // Validation
    if (!isValidUsername(username)) {
        showToast('Username must be 3-20 characters, alphanumeric with - and _', 'warning');
        return;
    }
    
    if (!isValidEmail(email)) {
        showToast('Please enter a valid email', 'warning');
        return;
    }
    
    if (password.length < 6) {
        showToast('Password must be at least 6 characters', 'warning');
        return;
    }
    
    // Check if user already exists
    const users = getLocalStorage('users') || [];
    if (users.find(u => u.username === username)) {
        showToast('Username already taken', 'danger');
        return;
    }
    
    if (users.find(u => u.email === email)) {
        showToast('Email already registered', 'danger');
        return;
    }
    
    // Handle avatar upload
    if (avatarInput.files.length > 0) {
        const file = avatarInput.files[0];
        fileToBase64(file).then(base64 => {
            createNewUser(username, email, password, base64, users);
        });
    } else {
        createNewUser(username, email, password, null, users);
    }
}

/**
 * Create new user account
 */
function createNewUser(username, email, password, avatar, users) {
    const newUser = {
        id: generateId(),
        username: username,
        email: email,
        password: hashPassword(password),
        avatar: avatar,
        createdAt: Date.now(),
        online: true
    };
    
    users.push(newUser);
    setLocalStorage('users', users);
    
    // Set as current user
    setLocalStorage('currentUser', {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        avatar: newUser.avatar,
        isGuest: false,
        createdAt: newUser.createdAt
    });
    
    showToast(`Account created successfully, ${username}!`, 'success');
    bootstrap.Modal.getInstance(document.getElementById('authModal')).hide();
    
    // Reset form
    document.getElementById('signup-username').value = '';
    document.getElementById('signup-email').value = '';
    document.getElementById('signup-password').value = '';
    document.getElementById('signup-avatar').value = '';
    
    // Refresh page
    setTimeout(() => window.location.reload(), 1500);
}

/**
 * Handle Logout
 */
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        removeLocalStorage('currentUser');
        window.location.href = 'index.html';
    }
}

/**
 * Convert to guest mode
 */
function convertToGuest() {
    const currentUser = getCurrentUser();
    if (!currentUser.isGuest) {
        currentUser.isGuest = true;
        setLocalStorage('currentUser', currentUser);
        showToast('Switched to guest mode', 'info');
    }
}

/**
 * Simple password hashing (DO NOT USE IN PRODUCTION)
 */
function hashPassword(password) {
    // This is just a simple hash for demo purposes
    // In production, use proper bcrypt or similar
    let hash = 0;
    if (password.length === 0) return hash.toString();
    
    for (let i = 0; i < password.length; i++) {
        const char = password.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    
    return 'hash_' + Math.abs(hash).toString(36);
}

/**
 * Update user profile
 */
function updateUserProfile(updates) {
    const currentUser = getCurrentUser();
    const users = getLocalStorage('users') || [];
    
    // Update in users list if not guest
    if (!currentUser.isGuest) {
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        if (userIndex !== -1) {
            users[userIndex] = { ...users[userIndex], ...updates };
            setLocalStorage('users', users);
        }
    }
    
    // Update current user
    const updatedUser = { ...currentUser, ...updates };
    setLocalStorage('currentUser', updatedUser);
    
    return updatedUser;
}

/**
 * Get user profile
 */
function getUserProfile(userId) {
    const users = getLocalStorage('users') || [];
    return users.find(u => u.id === userId);
}

/**
 * Check if user is authenticated
 */
function isAuthenticated() {
    const currentUser = getCurrentUser();
    return currentUser && !currentUser.isGuest;
}

/**
 * Check if can perform action
 */
function canPerformAction() {
    // Any user (guest or authenticated) can perform actions
    return true;
}

/**
 * Require authentication for action
 */
function requireAuth(callback) {
    const currentUser = getCurrentUser();
    
    if (currentUser.isGuest) {
        showToast('Create an account to access this feature', 'info');
        toggleAuthModal('signup');
        return;
    }
    
    if (callback && typeof callback === 'function') {
        callback();
    }
}
