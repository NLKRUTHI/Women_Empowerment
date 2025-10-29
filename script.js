document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        document.querySelectorAll('section').forEach(section => {
            section.style.transform = 'translateX(100%)';
        });

        const target = document.querySelector(this.getAttribute('href'));
        target.style.transform = 'translateX(0)';
    });
});

window.addEventListener('load', () => {
    document.querySelector('#home').style.transform = 'translateX(0)';
});
