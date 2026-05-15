console.log("MyResume Initialized");


// Smooth Button Scroll
const buildBtn = document.querySelector('.primary-btn');

buildBtn.addEventListener('click', () => {
    document.querySelector('#templates').scrollIntoView({
        behavior: 'smooth'
    });
});
