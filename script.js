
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

  <input type="text" class="eduCollege" placeholder="College / University">

  <input type="text" class="eduDegree" placeholder="Degree">

  <input type="text" class="eduYear" placeholder="Year">

  <button class="remove-btn">
    Remove
  </button>

`;
  educationContainer.appendChild(card);

    renderEducationPreview();

  card.querySelector('.remove-btn').addEventListener('click', () => {
    card.remove();
    renderEducationPreview();
  });

});

}

function renderEducationPreview() {

  const previewEducation = document.getElementById('previewEducation');

  previewEducation.innerHTML = '';

  const educationCards = document.querySelectorAll('.dynamic-card');

  educationCards.forEach(card => {

    const college = card.querySelector('.eduCollege');
    const degree = card.querySelector('.eduDegree');
    const year = card.querySelector('.eduYear');

    if(college && degree && year) {

      const div = document.createElement('div');

      div.classList.add('preview-item');

      div.innerHTML = `
      
        <h4>${degree.value || 'Degree'}</h4>

        <p>
          ${college.value || 'College'} • ${year.value || 'Year'}
        </p>

      `;

      previewEducation.appendChild(div);



      college.addEventListener('input', renderEducationPreview);
      degree.addEventListener('input', renderEducationPreview);
      year.addEventListener('input', renderEducationPreview);

    }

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

  <input type="text" class="expCompany" placeholder="Company Name">

  <input type="text" class="expRole" placeholder="Role">

  <input type="text" class="expDuration" placeholder="Duration">

  <textarea class="expDescription" placeholder="Describe your work"></textarea>

  <button class="remove-btn">
    Remove
  </button>

`;

  experienceContainer.appendChild(card);

  
  renderExperiencePreview();
  card.querySelector('.remove-btn').addEventListener('click', () => {
    card.remove();
    renderExperiencePreview();
  });

});

function renderExperiencePreview() {

  const previewExperience = document.getElementById('previewExperience');

  previewExperience.innerHTML = '';

  const experienceCards = document.querySelectorAll('.dynamic-card');

  experienceCards.forEach(card => {

    const company = card.querySelector('.expCompany');
    const role = card.querySelector('.expRole');
    const duration = card.querySelector('.expDuration');
    const description = card.querySelector('.expDescription');

    if(company && role && duration && description) {

      const div = document.createElement('div');

      div.classList.add('preview-item');

      div.innerHTML = `

        <h4>
          ${role.value || 'Role'}
        </h4>

        <p>
          ${company.value || 'Company'} • ${duration.value || 'Duration'}
        </p>

        <p>
          ${description.value || 'Description'}
        </p>

      `;

      previewExperience.appendChild(div);



      company.addEventListener('input', renderExperiencePreview);
      role.addEventListener('input', renderExperiencePreview);
      duration.addEventListener('input', renderExperiencePreview);
      description.addEventListener('input', renderExperiencePreview);

    }

  });

}

}


