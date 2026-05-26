// GET RESUME DATA

const resumeData =
  JSON.parse(localStorage.getItem('resumeData'));


// GET TEMPLATE TYPE

const params =
  new URLSearchParams(window.location.search);

const templateType =
  params.get('type') || 'minimal';


// ROOT CONTAINER

const templateRenderer =
  document.getElementById('templateRenderer');


// MINIMAL TEMPLATE

function renderMinimalTemplate(data) {

  templateRenderer.innerHTML = `

    <div class="resume-preview-live">

      <h1>
        ${data.personal.fullName || ''}
      </h1>

      <div class="preview-contact">

        <span>${data.personal.email || ''}</span>

        <span>${data.personal.phone || ''}</span>

        <span>${data.personal.linkedin || ''}</span>

      </div>


      ${data.personal.summary ? `
      <div class="preview-block">

        <h3>Professional Summary</h3>

        <p id="previewSummary">
          ${data.personal.summary}
        </p>

      </div>
      ` : ''}


      ${data.experience.length ? `
      <div class="preview-block">

        <h3>Experience</h3>

        ${data.experience.map(exp => `

          <div class="preview-item pdf-safe-block pdf-safe-block">

            <h4>${exp.role}</h4>

            <p>
              ${exp.company} • ${exp.duration}
            </p>

            <p>
              ${exp.description}
            </p>

          </div>

        `).join('')}

      </div>
      ` : ''}


      ${data.projects.length ? `
      <div class="preview-block">

        <h3>Projects</h3>

        ${data.projects.map(project => `

          <div class="preview-item pdf-safe-block">

            <h4>${project.title}</h4>

            <p>${project.stack}</p>

            <p>${project.description}</p>

          </div>

        `).join('')}

      </div>
      ` : ''}


      ${data.education.length ? `
      <div class="preview-block">

        <h3>Education</h3>

        ${data.education.map(edu => `

          <div class="preview-item pdf-safe-block">

            <h4>${edu.degree}</h4>

            <p>
              ${edu.college} • ${edu.year}
            </p>

          </div>

        `).join('')}

      </div>
      ` : ''}


      ${data.skills.length ? `
      <div class="preview-block">

        <h3>Skills</h3>

        ${data.skills.map(skill => `

          <span class="skill-tag">
            ${skill}
          </span>

        `).join('')}

      </div>
      ` : ''}


      ${data.certifications.length ? `
      <div class="preview-block">

        <h3>Certifications</h3>

        ${data.certifications.map(cert => `

          <div class="preview-item pdf-safe-block">
            <p>${cert}</p>
          </div>

        `).join('')}

      </div>
      ` : ''}


      ${data.languages.length ? `
      <div class="preview-block">

        <h3>Languages</h3>

        ${data.languages.map(language => `

          <div class="preview-item pdf-safe-block">
            <p>${language}</p>
          </div>

        `).join('')}

      </div>
      ` : ''}

    </div>

  `;

}

// SIDEBAR TEMPLATE

function renderSidebarTemplate(data) {

  templateRenderer.innerHTML = `

    <div class="resume-sidebar-template">

      <!-- SIDEBAR -->

      <div class="sidebar-column">

        <div class="sidebar-profile">

          <h2>
            ${data.personal.fullName || ''}
          </h2>

        </div>


        <div class="sidebar-block pdf-safe-block">

          <h3>Contact</h3>

          <p>${data.personal.email || ''}</p>

          <p>${data.personal.phone || ''}</p>

          <p>${data.personal.linkedin || ''}</p>

        </div>


        ${data.skills.length ? `
        <div class="sidebar-block pdf-safe-block">

          <h3>Skills</h3>

          ${data.skills.map(skill => `

            <span class="sidebar-skill">
              ${skill}
            </span>

          `).join('')}

        </div>
        ` : ''}


        ${data.languages.length ? `
        <div class="sidebar-block pdf-safe-block">

          <h3>Languages</h3>

          ${data.languages.map(language => `

            <p>${language}</p>

          `).join('')}

        </div>
        ` : ''}


        ${data.certifications.length ? `
        <div class="sidebar-block pdf-safe-block">

          <h3>Certifications</h3>

          ${data.certifications.map(cert => `

            <p>${cert}</p>

          `).join('')}

        </div>
        ` : ''}

      </div>



      <!-- MAIN CONTENT -->

      <div class="main-column">

        ${data.personal.summary ? `
        <div class="preview-block">

          <h3>Professional Summary</h3>

          <p>
            ${data.personal.summary}
          </p>

        </div>
        ` : ''}


        ${data.experience.length ? `
        <div class="preview-block">

          <h3>Experience</h3>

          ${data.experience.map(exp => `

            <div class="preview-item pdf-safe-block">

              <h4>${exp.role}</h4>

              <p>
                ${exp.company} • ${exp.duration}
              </p>

              <p>
                ${exp.description}
              </p>

            </div>

          `).join('')}

        </div>
        ` : ''}


        ${data.projects.length ? `
        <div class="preview-block">

          <h3>Projects</h3>

          ${data.projects.map(project => `

            <div class="preview-item pdf-safe-block">

              <h4>${project.title}</h4>

              <p>${project.stack}</p>

              <p>${project.description}</p>

            </div>

          `).join('')}

        </div>
        ` : ''}


        ${data.education.length ? `
        <div class="preview-block">

          <h3>Education</h3>

          ${data.education.map(edu => `

            <div class="preview-item pdf-safe-block">

              <h4>${edu.degree}</h4>

              <p>
                ${edu.college} • ${edu.year}
              </p>

            </div>

          `).join('')}

        </div>
        ` : ''}

      </div>

    </div>

  `;

}

// EXECUTIVE TEMPLATE

function renderExecutiveTemplate(data) {

  templateRenderer.innerHTML = `

    <div class="resume-executive-template">

      <div class="executive-header">

        <h1>
          ${data.personal.fullName || ''}
        </h1>

        <div class="executive-contact">

          <span>${data.personal.email || ''}</span>

          <span>${data.personal.phone || ''}</span>

          <span>${data.personal.linkedin || ''}</span>

        </div>

      </div>


      ${data.personal.summary ? `
      <div class="executive-section">

        <h3>Professional Summary</h3>

        <p>
          ${data.personal.summary}
        </p>

      </div>
      ` : ''}


      ${data.experience.length ? `
      <div class="executive-section">

        <h3>Experience</h3>

        ${data.experience.map(exp => `

          <div class="executive-item pdf-safe-block">

            <div class="executive-row">

              <h4>${exp.role}</h4>

              <span>${exp.duration}</span>

            </div>

            <p class="executive-company">
              ${exp.company}
            </p>

            <p>
              ${exp.description}
            </p>

          </div>

        `).join('')}

      </div>
      ` : ''}


      ${data.projects.length ? `
      <div class="executive-section">

        <h3>Projects</h3>

        ${data.projects.map(project => `

          <div class="executive-item pdf-safe-block">

            <div class="executive-row">

              <h4>${project.title}</h4>

              <span>${project.stack}</span>

            </div>

            <p>
              ${project.description}
            </p>

          </div>

        `).join('')}

      </div>
      ` : ''}


      ${data.education.length ? `
      <div class="executive-section">

        <h3>Education</h3>

        ${data.education.map(edu => `

          <div class="executive-item pdf-safe-block">

            <div class="executive-row">

              <h4>${edu.degree}</h4>

              <span>${edu.year}</span>

            </div>

            <p class="executive-company">
              ${edu.college}
            </p>

          </div>

        `).join('')}

      </div>
      ` : ''}


      ${data.skills.length ? `
      <div class="executive-section">

        <h3>Skills</h3>

        <div class="executive-skills">

          ${data.skills.map(skill => `

            <span class="executive-skill-tag">
              ${skill}
            </span>

          `).join('')}

        </div>

      </div>
      ` : ''}


      ${data.certifications.length ? `
      <div class="executive-section">

        <h3>Certifications</h3>

        ${data.certifications.map(cert => `

          <p>${cert}</p>

        `).join('')}

      </div>
      ` : ''}


      ${data.languages.length ? `
      <div class="executive-section">

        <h3>Languages</h3>

        <p>
          ${data.languages.join(' • ')}
        </p>

      </div>
      ` : ''}

    </div>

  `;

}


// RENDER TEMPLATE

if(templateType === 'minimal') {

  renderMinimalTemplate(resumeData);

}

if(templateType === 'sidebar') {

  renderSidebarTemplate(resumeData);

}

if(templateType === 'executive') {

  renderExecutiveTemplate(resumeData);

}

// BACK BUTTON

document
  .getElementById('backToBuilderBtn')
  .addEventListener('click', () => {

    window.location.href = 'builder.html';

});


// PDF DOWNLOAD

const downloadResumeBtn =
  document.getElementById('downloadResumeBtn');


downloadResumeBtn.addEventListener('click', async () => {

  let element;

if(templateType === 'minimal') {

  element =
    document.querySelector('.resume-preview-live');

}

if(templateType === 'sidebar') {

  element =
    document.querySelector('.resume-sidebar-template');

}

if(templateType === 'executive') {

  element =
    document.querySelector('.resume-executive-template');

}


  const currentName =
    resumeData.personal.fullName || 'resume';


  downloadResumeBtn.innerText =
    'Generating PDF...';

  downloadResumeBtn.disabled = true;


  const options = {

  margin: [8, 0, 5, 5],

  filename: `${currentName}.pdf`,

  image: {
    type: 'jpeg',
    quality: 1
  },

  html2canvas: {
    scale: 2,
    useCORS: true,
    scrollY: 0
  },

  jsPDF: {
    unit: 'mm',
    format: 'a4',
    orientation: 'portrait'
  },

  pagebreak: {

  mode: ['css', 'legacy'],

  avoid: [
    '.preview-block',
    '.preview-item',
    '.sidebar-block',
    '.pdf-safe-block'
  ]

}

};


  html2pdf()
    .set(options)
    .from(element)
    .save()
    .then(() => {

      downloadResumeBtn.innerText =
        'Download PDF';

      downloadResumeBtn.disabled = false;

    });

});