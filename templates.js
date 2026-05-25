const templateButtons =
  document.querySelectorAll('.select-template-btn');


templateButtons.forEach(button => {

  button.addEventListener('click', () => {

    const selectedTemplate =
      button.dataset.template;


    localStorage.setItem(
      'selectedTemplate',
      selectedTemplate
    );


    window.location.href =
      `templates.html?type=${selectedTemplate}`;

  });

});