
console.log("MyResume Initialized");


// Smooth Button Scroll
const buildBtn = document.querySelector('.hero .primary-btn');

if(buildBtn) {

buildBtn.addEventListener('click', () => {

    window.location.href = 'auth.html';

});

}

// BUILDER INPUTS

const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const summary = document.getElementById('summary');

const previewName = document.getElementById('previewName');
const previewEmail = document.getElementById('previewEmail');
const previewPhone = document.getElementById('previewPhone');
const previewSummary = document.getElementById('previewSummary');


function updatePreview() {

  if(previewName) {

    previewName.innerText = fullName.value || 'Your Name';
    previewEmail.innerText = email.value || 'Email';
    previewPhone.innerText = phone.value || 'Phone';
    previewSummary.innerText = summary.value || 'Your professional summary will appear here.';

  }


  localStorage.setItem('resumeData', JSON.stringify({
    fullName: fullName.value,
    email: email.value,
    phone: phone.value,
    summary: summary.value
  }));

}


if(fullName) {

fullName.addEventListener('input', updatePreview);
email.addEventListener('input', updatePreview);
phone.addEventListener('input', updatePreview);
summary.addEventListener('input', updatePreview);

}


// LOAD SAVED DATA

const savedData = JSON.parse(localStorage.getItem('resumeData'));

if(savedData && fullName) {

  fullName.value = savedData.fullName || '';
  email.value = savedData.email || '';
  phone.value = savedData.phone || '';
  summary.value = savedData.summary || '';

  updatePreview();

}


// EDUCATION SECTION

const educationContainer = document.getElementById('educationContainer');
const addEducationBtn = document.getElementById('addEducationBtn');

if(addEducationBtn) {

addEducationBtn.addEventListener('click', () => {

  const card = document.createElement('div');
  card.classList.add('dynamic-card');

  card.innerHTML = `

    <input type="text" placeholder="College / University">
    <input type="text" placeholder="Degree">
    <input type="text" placeholder="Year">

    <button class="remove-btn">
      Remove
    </button>

  `;

  educationContainer.appendChild(card);


  card.querySelector('.remove-btn').addEventListener('click', () => {
    card.remove();
  });

});

}


// EXPERIENCE SECTION

const experienceContainer = document.getElementById('experienceContainer');
const addExperienceBtn = document.getElementById('addExperienceBtn');

if(addExperienceBtn) {

addExperienceBtn.addEventListener('click', () => {

  const card = document.createElement('div');
  card.classList.add('dynamic-card');

  card.innerHTML = `

    <input type="text" placeholder="Company Name">
    <input type="text" placeholder="Role">
    <input type="text" placeholder="Duration">

    <textarea placeholder="Describe your work"></textarea>

    <button class="remove-btn">
      Remove
    </button>

  `;

  experienceContainer.appendChild(card);


  card.querySelector('.remove-btn').addEventListener('click', () => {
    card.remove();
  });

});

}


