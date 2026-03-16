document.addEventListener('DOMContentLoaded', function() {
    const indexButton = document.getElementById('menu-button');
    const aboutButton = document.getElementById('about-button');
    const resumeButton = document.getElementById('resume-button');
    const socialsButton = document.getElementById('socials-button');

    if (indexButton) {
        menuButton.addEventListener('click', function() {
            window.location.href = 'index.html';
        });
    }
    if (aboutButton) {
        aboutButton.addEventListener('click', function() {
            window.location.href = 'about.html';
        });
    } 
    if (resumeButton) {
        resumeButton.addEventListener('click', function() {
            window.location.href = 'resume.html';
        });
    }
    if (contactButton) {
        contactButton.addEventListener('click', function() {
            window.location.href = 'socials.html';
        });
    }
});




