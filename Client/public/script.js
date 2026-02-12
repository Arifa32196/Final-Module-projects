var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
var sections = navLinks.map(function (link) {
    return document.querySelector(link.getAttribute('href'));
});
var themeToggle = document.querySelector('.theme-toggle');
var themeLabel = document.querySelector('.theme-label');

var onScroll = function () {
    var scrollPosition = window.scrollY + 120;

    sections.forEach(function (section, index) {
        if (!section) return;
        var start = section.offsetTop;
        var end = start + section.offsetHeight;
        if (scrollPosition >= start && scrollPosition < end) {
            navLinks.forEach(function (link) {
                link.classList.remove('active');
            });
            navLinks[index].classList.add('active');
        }
    });
};

var applyTheme = function (theme) {
    document.body.setAttribute('data-theme', theme);
    if (themeToggle) {
        var isDark = theme === 'dark';
        themeToggle.setAttribute('aria-pressed', String(isDark));
        if (themeLabel) {
            themeLabel.textContent = isDark ? 'Light mode' : 'Dark mode';
        }
    }
};

var getInitialTheme = function () {
    var stored = localStorage.getItem('theme');
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

var toggleTheme = function () {
    var next = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    applyTheme(next);
};

window.addEventListener('scroll', onScroll);
window.addEventListener('load', function () {
    applyTheme(getInitialTheme());
    onScroll();
});

if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
}
