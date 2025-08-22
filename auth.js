// Minimal authentication script
document.addEventListener('DOMContentLoaded', function() {
    // Auto-login if saved in browser
    if(localStorage.getItem('userLoggedIn')) {
        showLoggedInUser(localStorage.getItem('userName'));
    }
    
    // Login form handler
    const loginForm = document.getElementById('loginForm');
    if(loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            
            if(email) {
                const userName = email.split('@')[0];
                localStorage.setItem('userLoggedIn', 'true');
                localStorage.setItem('userName', userName);
                
                showLoggedInUser(userName);
                closeModal('loginModal');
            } else {
                alert('Please enter your email');
            }
        });
    }
    
    // Signup form handler
    const signupForm = document.getElementById('signupForm');
    if(signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('signupEmail').value;
            const firstName = document.getElementById('firstName').value;
            
            if(email) {
                const displayName = firstName || email.split('@')[0];
                localStorage.setItem('userLoggedIn', 'true');
                localStorage.setItem('userName', displayName);
                
                showLoggedInUser(displayName);
                alert('Account created!');
                closeModal('signupModal');
            } else {
                alert('Please enter your email');
            }
        });
    }
    
    // Shows user as logged in
    function showLoggedInUser(userName) {
        const authButtons = document.querySelector('.position-absolute.end-0.d-flex');
        if(authButtons) {
            authButtons.innerHTML = `
                <div class="dropdown">
                    <button class="btn btn-primary dropdown-toggle" type="button" id="userDropdown" data-bs-toggle="dropdown">
                        ${userName}
                    </button>
                    <ul class="dropdown-menu dropdown-menu-end">
                        <li><a class="dropdown-item" href="#" id="logoutButton">Logout</a></li>
                    </ul>
                </div>
            `;
            
            // Add logout handler
            document.getElementById('logoutButton').addEventListener('click', function() {
                localStorage.removeItem('userLoggedIn');
                localStorage.removeItem('userName');
                
                authButtons.innerHTML = `
                    <button class="btn btn-outline-primary me-2" data-bs-toggle="modal" data-bs-target="#loginModal">Login</button>
                    <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#signupModal">Sign Up</button>
                `;
            });
        }
    }
    
    // Closes modal dialogs
    function closeModal(modalId) {
        const modal = bootstrap.Modal.getInstance(document.getElementById(modalId));
        if(modal) modal.hide();
    }
}); 