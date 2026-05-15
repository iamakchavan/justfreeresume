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

}
