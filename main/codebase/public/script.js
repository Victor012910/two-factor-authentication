
document.getElementById('signup-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();

    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const phoneNumber = document.getElementById('phoneNumber').value.trim();

    try {
        
        const response = await fetch('/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password, phoneNumber }),
        });

        const data = await response.json();

        if (response.ok) {
            alert('Sign-up successful! Please log in.');
            window.location.href = '/'; 
        } else {
            alert(data.error || 'Failed to sign up.');
        }
    } catch (error) {
        console.error('Error during sign-up:', error);
        alert('An error occurred. Please try again.');
    }
});


document.getElementById('login-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();

    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    try {
        
        const response = await fetch('/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
        });

        const data = await response.json();

        if (response.ok) {
            alert('2FA code sent to your phone. Please check your messages.');
            document.getElementById('login-form').style.display = 'none'; 
            document.getElementById('2fa-step').style.display = 'block'; 
        } else {
            alert(data.error || 'Failed to log in.');
        }
    } catch (error) {
        console.error('Error during login:', error);
        alert('An error occurred. Please try again.');
    }
});


document.getElementById('verifyForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const code = document.getElementById('code').value.trim();

    try {
        const response = await fetch('/verify-code', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, code }),
        });

        const data = await response.json();
        if (response.ok) {
            alert('Login successful!');
            window.location.href = '/logged-in.html';
        } else {
            alert(data.error || 'Failed to verify 2FA code.');
        }
    } catch (error) {
        console.error('Error verifying 2FA code:', error);
        alert('An error occurred. Please try again.');
    }
});

