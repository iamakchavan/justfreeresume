
console.log("JustFreeResume Initialized");


// Smooth Button Scroll
const buildBtn = document.querySelector('.hero .primary-btn');

if(buildBtn) {

buildBtn.addEventListener('click', () => {

    window.location.href = 'builder.html';

});

}

// BUILDER INPUTS ---------------------------------------------------------------------------------------------------------

const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const summary = document.getElementById('summary');

const previewName = document.getElementById('previewName');
const previewEmail = document.getElementById('previewEmail');
const previewPhone = document.getElementById('previewPhone');
const previewSummary = document.getElementById('previewSummary');

// Local Storage func ---------------------------------------------------------------------------------------------------------

function updatePreview() {

  if(previewName) {

    previewName.innerText = fullName.value || 'Your Name';
    previewEmail.innerText = email.value || 'Email';
    previewPhone.innerText = phone.value || 'Phone';
    previewSummary.innerText = summary.value || 'Your professional summary will appear here.';

  }
  saveResumeData();
}

if(fullName) {

fullName.addEventListener('input', updatePreview);
email.addEventListener('input', updatePreview);
phone.addEventListener('input', updatePreview);
summary.addEventListener('input', updatePreview);

}

function saveResumeData() {

  const education = [];
  const experience = [];
  const skills = [];
  const projects = [];
  const certifications = [];
  const languages = [];


  // EDUCATION ------------------------------------------------

  document.querySelectorAll('.dynamic-card').forEach(card => {

    if(card.querySelector('.eduCollege')) {

      education.push({
        college: card.querySelector('.eduCollege').value,
        degree: card.querySelector('.eduDegree').value,
        year: card.querySelector('.eduYear').value
      });

    }

  });


  // EXPERIENCE ------------------------------------------------

  document.querySelectorAll('.dynamic-card').forEach(card => {

    if(card.querySelector('.expCompany')) {

      experience.push({
        company: card.querySelector('.expCompany').value,
        role: card.querySelector('.expRole').value,
        duration: card.querySelector('.expDuration').value,
        description: card.querySelector('.expDescription').value
      });

    }

  });


  // SKILLS ------------------------------------------------

  document.querySelectorAll('.skillInput').forEach(skill => {

    skills.push(skill.value);

  });


  // PROJECTS ------------------------------------------------

  document.querySelectorAll('.project-card').forEach(card => {

    projects.push({
      title: card.querySelector('.projectTitle').value,
      stack: card.querySelector('.projectStack').value,
      description: card.querySelector('.projectDescription').value
    });

  });


  // CERTIFICATIONS    --------------------------------------------

  document.querySelectorAll('.certificationInput').forEach(cert => {

    certifications.push(cert.value);

  });


  // LANGUAGES   --------------------------------------------

  document.querySelectorAll('.languageInput').forEach(language => {

    languages.push(language.value);

  });


  const data = {

    personal: {
      fullName: fullName.value,
      email: email.value,
      phone: phone.value,
      linkedin: linkedin.value,
      summary: summary.value
    },

    education,
    experience,
    skills,
    projects,
    certifications,
    languages

  };


  localStorage.setItem(
    'resumeData',
    JSON.stringify(data)
  );

}


// EDUCATION SECTION    -------------------------------------------------------------------------------

const educationContainer = document.getElementById('educationContainer');
const addEducationBtn = document.getElementById('addEducationBtn');

if(addEducationBtn) {

addEducationBtn.addEventListener('click', () => {

  const educationArrow =
  document.querySelector(
    '[data-target="educationContainer"]'
  );

  educationContainer.classList.remove('collapsed');

  if(educationArrow) {
    educationArrow.textContent = '▼';
                     }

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

const educationBlock =
  previewEducation.closest('.preview-block');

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
  educationBlock.style.display =
  previewEducation.innerHTML.trim() === ''
    ? 'none'
    : 'block';
  saveResumeData();

}


// EXPERIENCE SECTION

const experienceContainer = document.getElementById('experienceContainer');
const addExperienceBtn = document.getElementById('addExperienceBtn');

if(addExperienceBtn) {

addExperienceBtn.addEventListener('click', () => {
  const experienceArrow =
  document.querySelector(
    '[data-target="experienceContainer"]'
  );

experienceContainer.classList.remove('collapsed');

if(experienceArrow) {
  experienceArrow.textContent = '▼';
}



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

const experienceBlock =
  previewExperience.closest('.preview-block');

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
  experienceBlock.style.display =
  previewExperience.innerHTML.trim() === ''
    ? 'none'
    : 'block';
  saveResumeData();

}

// SKILLS

const skillsContainer = document.getElementById('skillsContainer');
const addSkillBtn = document.getElementById('addSkillBtn');

function renderSkillsPreview() {

  const skillsBlock =
  previewSkills.closest('.preview-block');

  previewSkills.innerHTML = '';

  const skills = document.querySelectorAll('.skillInput');

  skills.forEach(skill => {

    skill.addEventListener('input', renderSkillsPreview);

    if(skill.value.trim() === '') return;

    const span = document.createElement('span');

    span.classList.add('skill-tag');

    span.innerText = skill.value;

    previewSkills.appendChild(span);

});

  skillsBlock.style.display =
  previewSkills.innerHTML.trim() === ''
    ? 'none'
    : 'block';

  saveResumeData();

}


if(addSkillBtn) {

addSkillBtn.addEventListener('click', () => {

  const skillsArrow =
  document.querySelector(
    '[data-target="skillsContainer"]'
  );

skillsContainer.classList.remove('collapsed');

if(skillsArrow) {
  skillsArrow.textContent = '▼';
}

  const card = document.createElement('div');

  card.classList.add('dynamic-card');

  card.innerHTML = `

    <input type="text" class="skillInput" placeholder="Skill">

    <button class="remove-btn">
      Remove
    </button>

  `;

  skillsContainer.appendChild(card);

  renderSkillsPreview();


  card.querySelector('.remove-btn').addEventListener('click', () => {

    card.remove();

    renderSkillsPreview();

  });

});

}

// PROJECTS

const projectsContainer = document.getElementById('projectsContainer');
const addProjectBtn = document.getElementById('addProjectBtn');

function renderProjectsPreview() {

  const projectsBlock =
  previewProjects.closest('.preview-block');

  previewProjects.innerHTML = '';

  const projectCards = document.querySelectorAll('.project-card');

  projectCards.forEach(card => {

    const title = card.querySelector('.projectTitle');
    const stack = card.querySelector('.projectStack');
    const description = card.querySelector('.projectDescription');

    const div = document.createElement('div');

    div.classList.add('preview-item');

    div.innerHTML = `

      <h4>
        ${title.value || 'Project'}
      </h4>

      <p>
        ${stack.value || 'Tech Stack'}
      </p>

      <p>
        ${description.value || 'Project description'}
      </p>

    `;

    previewProjects.appendChild(div);



    title.addEventListener('input', renderProjectsPreview);
    stack.addEventListener('input', renderProjectsPreview);
    description.addEventListener('input', renderProjectsPreview);

  });

  projectsBlock.style.display =
  previewProjects.innerHTML.trim() === ''
    ? 'none'
    : 'block';

  saveResumeData();
}


if(addProjectBtn) {

addProjectBtn.addEventListener('click', () => {
  const projectsArrow =
  document.querySelector(
    '[data-target="projectsContainer"]'
  );

projectsContainer.classList.remove('collapsed');

if(projectsArrow) {
  projectsArrow.textContent = '▼';
}

  const card = document.createElement('div');

  card.classList.add('dynamic-card', 'project-card');

  card.innerHTML = `

    <input type="text" class="projectTitle" placeholder="Project Name">

    <input type="text" class="projectStack" placeholder="Tech Stack">

    <textarea class="projectDescription" placeholder="Project Description"></textarea>

    <button class="remove-btn">
      Remove
    </button>

  `;

  projectsContainer.appendChild(card);

  renderProjectsPreview();


  card.querySelector('.remove-btn').addEventListener('click', () => {

    card.remove();

    renderProjectsPreview();

  });

});

}

// CERTIFICATIONS

const certificationsContainer = document.getElementById('certificationsContainer');
const addCertificationBtn = document.getElementById('addCertificationBtn');

function renderCertificationsPreview() {

  const certificationsBlock =
  previewCertifications.closest('.preview-block');

  previewCertifications.innerHTML = '';

  const certifications = document.querySelectorAll('.certificationInput');

  certifications.forEach(cert => {
    cert.addEventListener('input', renderCertificationsPreview);

    if(cert.value.trim() === '') return;

    const div = document.createElement('div');

    div.classList.add('preview-item');

    div.innerHTML = `

      <p>
        ${cert.value || 'Certification'}
      </p>

    `;

    previewCertifications.appendChild(div);

  });

  certificationsBlock.style.display =
  previewCertifications.innerHTML.trim() === ''
    ? 'none'
    : 'block';

  saveResumeData();

}


if(addCertificationBtn) {

addCertificationBtn.addEventListener('click', () => {

  const certificationsArrow =
  document.querySelector(
    '[data-target="certificationsContainer"]'
  );

certificationsContainer.classList.remove('collapsed');

if(certificationsArrow) {
  certificationsArrow.textContent = '▼';
}

  const card = document.createElement('div');

  card.classList.add('dynamic-card');

  card.innerHTML = `

    <input type="text" class="certificationInput" placeholder="Certification Name">

    <button class="remove-btn">
      Remove
    </button>

  `;

  certificationsContainer.appendChild(card);

  renderCertificationsPreview();


  card.querySelector('.remove-btn').addEventListener('click', () => {

    card.remove();

    renderCertificationsPreview();

  });

});

}


// LANGUAGES

const languagesContainer = document.getElementById('languagesContainer');
const addLanguageBtn = document.getElementById('addLanguageBtn');

function renderLanguagesPreview() {

  const languagesBlock =
  previewLanguages.closest('.preview-block');

  previewLanguages.innerHTML = '';

  const languages = document.querySelectorAll('.languageInput');

  languages.forEach(language => {
    language.addEventListener('input', renderLanguagesPreview);
    
    if(language.value.trim() === '') return;

    const div = document.createElement('div');

    div.classList.add('preview-item');

    div.innerHTML = `

      <p>
        ${language.value || 'Language'}
      </p>

    `;

    previewLanguages.appendChild(div);



    

  });

  languagesBlock.style.display =
  previewLanguages.innerHTML.trim() === ''
    ? 'none'
    : 'block';

  saveResumeData();

}


if(addLanguageBtn) {

addLanguageBtn.addEventListener('click', () => {

  const languagesArrow =
  document.querySelector(
    '[data-target="languagesContainer"]'
  );

languagesContainer.classList.remove('collapsed');

if(languagesArrow) {
  languagesArrow.textContent = '▼';
}

  const card = document.createElement('div');

  card.classList.add('dynamic-card');

  card.innerHTML = `

    <input type="text" class="languageInput" placeholder="Language">

    <button class="remove-btn">
      Remove
    </button>

  `;

  languagesContainer.appendChild(card);

  renderLanguagesPreview();


  card.querySelector('.remove-btn').addEventListener('click', () => {

    card.remove();

    renderLanguagesPreview();

  });

});

}

}

// RESTORE SAVED DATA

const savedResume = JSON.parse(
  localStorage.getItem('resumeData')
);


if(savedResume) {

  // PERSONAL

  fullName.value = savedResume.personal.fullName || '';
  email.value = savedResume.personal.email || '';
  phone.value = savedResume.personal.phone || '';
  linkedin.value = savedResume.personal.linkedin || '';
  summary.value = savedResume.personal.summary || '';

  updatePreview();


  // EDUCATION

  savedResume.education.forEach(item => {

    addEducationBtn.click();

    const cards = educationContainer.querySelectorAll('.dynamic-card');

    const latest = cards[cards.length - 1];

    latest.querySelector('.eduCollege').value = item.college;
    latest.querySelector('.eduDegree').value = item.degree;
    latest.querySelector('.eduYear').value = item.year;

  });

  renderEducationPreview();


  // EXPERIENCE

  savedResume.experience.forEach(item => {

    addExperienceBtn.click();

    const cards = experienceContainer.querySelectorAll('.dynamic-card');

    const latest = cards[cards.length - 1];

    latest.querySelector('.expCompany').value = item.company;
    latest.querySelector('.expRole').value = item.role;
    latest.querySelector('.expDuration').value = item.duration;
    latest.querySelector('.expDescription').value = item.description;

  });

  renderExperiencePreview();


  // SKILLS

  savedResume.skills.forEach(skill => {

    addSkillBtn.click();

    const skills = skillsContainer.querySelectorAll('.skillInput');

    skills[skills.length - 1].value = skill;

  });

  renderSkillsPreview();


  // PROJECTS

  savedResume.projects.forEach(project => {

    addProjectBtn.click();

    const cards = projectsContainer.querySelectorAll('.project-card');

    const latest = cards[cards.length - 1];

    latest.querySelector('.projectTitle').value = project.title;
    latest.querySelector('.projectStack').value = project.stack;
    latest.querySelector('.projectDescription').value = project.description;

  });

  renderProjectsPreview();


  // CERTIFICATIONS

  savedResume.certifications.forEach(cert => {

    addCertificationBtn.click();

    const certs = certificationsContainer.querySelectorAll('.certificationInput');

    certs[certs.length - 1].value = cert;

  });

  renderCertificationsPreview();


  // LANGUAGES

  savedResume.languages.forEach(language => {

    addLanguageBtn.click();

    const languages = languagesContainer.querySelectorAll('.languageInput');

    languages[languages.length - 1].value = language;

  });

  renderLanguagesPreview();

}

// TEMPLATE SWITCHING

const templateCards =
  document.querySelectorAll('.template-card');

const resumePreview =
  document.getElementById('resumePreview');


templateCards.forEach(card => {

  card.addEventListener('click', () => {

    templateCards.forEach(c => {
      c.classList.remove('active-template');
    });

    card.classList.add('active-template');

    const selectedTemplate =
      card.dataset.template;


    resumePreview.classList.remove(
      'minimal-template',
      'modern-template'
    );


    resumePreview.classList.add(
      `${selectedTemplate}-template`
    );



    localStorage.setItem(
      'selectedTemplate',
      selectedTemplate
    );

  });

});


// RESTORE TEMPLATE

const savedTemplate =
  localStorage.getItem('selectedTemplate');


if(savedTemplate) {

  resumePreview.classList.remove(
    'minimal-template',
    'modern-template'
  );

  resumePreview.classList.add(
    `${savedTemplate}-template`
  );


  templateCards.forEach(card => {

    card.classList.remove('active-template');

    if(card.dataset.template === savedTemplate) {
      card.classList.add('active-template');
    }

  });

}

// PDF DOWNLOAD

const downloadResumeBtn =
  document.getElementById('downloadResumeBtn');


if(downloadResumeBtn) {

downloadResumeBtn.addEventListener('click', async () => {

  const element =
    document.getElementById('resumePreview');


  const currentName =
    fullName.value.trim() || 'resume';

  downloadResumeBtn.innerText =
  'Generating PDF...';

  downloadResumeBtn.disabled = true;


  const options = {

    margin: 0,

    filename: `${currentName}.pdf`,

    image: {
      type: 'jpeg',
      quality: 1
    },

    html2canvas: {
      scale: 2,
      useCORS: true
    },

    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait'
    }

  };


html2pdf()
  .set(options)
  .from(element)
  .save()
  .then(() => {

    downloadResumeBtn.innerText =
      'Download Resume PDF';

    downloadResumeBtn.disabled = false;

  });

});

}

// TEMPLATE PAGE NAVIGATION

const chooseTemplateBtn =
  document.getElementById('chooseTemplateBtn');


if(chooseTemplateBtn) {

  chooseTemplateBtn.addEventListener('click', () => {

    window.location.href =
      'templates.html';

  });

}


document
  .querySelectorAll('.collapse-btn')
  .forEach(btn => {

    btn.addEventListener('click', () => {

      const targetId =
        btn.dataset.target;

      const container =
        document.getElementById(targetId);

      if(!container) return;

      container.classList.toggle('collapsed');

      btn.textContent =
        container.classList.contains('collapsed')
          ? '▶'
          : '▼';

    });

});