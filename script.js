document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('nav ul li a');
    const toggleLoreBtn = document.getElementById('toggle-lore-btn');
    const loreDetails = document.getElementById('lore-details');

    function updateActiveNav() {
        let current = 'intro';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 120) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();

    if (toggleLoreBtn && loreDetails) {
        toggleLoreBtn.addEventListener('click', () => {
            const isExpanded = toggleLoreBtn.getAttribute('aria-expanded') === 'true';
            toggleLoreBtn.setAttribute('aria-expanded', String(!isExpanded));
            loreDetails.hidden = isExpanded;
            toggleLoreBtn.textContent = isExpanded ? 'Show Project Highlights' : 'Hide Project Highlights';
        });
    }
});