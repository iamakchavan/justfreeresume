const SUPABASE_URL = 'https://ysxwlbmlvmypabgvrnbk.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlzeHdsYm1sdm15cGFiZ3ZybmJrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg4MzAwOTAsImV4cCI6MjA5NDQwNjA5MH0.bSXMqnqXthU8kbPijDki5bjsxVaif8jF7FiDHwEEDt4';

const client = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);


console.log("MyResume Initialized");


// Smooth Button Scroll
const buildBtn = document.querySelector('.hero .primary-btn');

if(buildBtn) {

buildBtn.addEventListener('click', () => {

    window.location.href = 'auth.html';

});

}


// AUTH TOGGLE

const signupTab = document.getElementById('signupTab');
const signinTab = document.getElementById('signinTab');

const signupForm = document.getElementById('signupForm');
const signinForm = document.getElementById('signinForm');

if(signupTab && signinTab) {

signupTab.addEventListener('click', () => {

    signupTab.classList.add('active');
    signinTab.classList.remove('active');

    signupForm.classList.remove('hidden');
    signinForm.classList.add('hidden');

});

signinTab.addEventListener('click', () => {

    signinTab.classList.add('active');
    signupTab.classList.remove('active');

    signinForm.classList.remove('hidden');
    signupForm.classList.add('hidden');

});

// SIGN UP

if(signupForm) {

signupForm.addEventListener('submit', async (e) => {

    e.preventDefault();

    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;


    const { data, error } = await client.auth.signUp({
        email,
        password,
        options: {
            data: {
                full_name: name
            }
        }
    });


    if(error) {
        alert(error.message);
        return;
    }


    alert('Account created successfully');

    window.location.href = 'index.html';

});

}

// SIGN IN

if(signinForm) {

signinForm.addEventListener('submit', async (e) => {

    e.preventDefault();

    const email = document.getElementById('signinEmail').value;
    const password = document.getElementById('signinPassword').value;


    const { data, error } = await client.auth.signInWithPassword({
        email,
        password
    });


    if(error) {
        alert(error.message);
        return;
    }


    alert('Login successful');

    window.location.href = 'index.html';

});

}



}
