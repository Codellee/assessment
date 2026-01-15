export function initHamburgerIcon() {
    const iconActive = document.getElementById('nhi-main-container');
    const dropdownContainer = document.getElementById('nhi-dropdown-container');

    iconActive.addEventListener('click', () => {
        iconActive.classList.toggle('is-active');
        dropdownContainer.classList.toggle('is-active');
    });

    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        let currentScrollTop = window.scrollY || document.documentElement.scrollTop;

        if (currentScrollTop > lastScrollTop || currentScrollTop < lastScrollTop) {
            iconActive.classList.remove('is-active');
            dropdownContainer.classList.remove('is-active');
        }

        lastScrollTop = currentScrollTop <= 0 ? 0 : currentScrollTop;
    });

    function logWindowWidth() {
        let windowWidth = window.innerWidth;

        if (windowWidth >= 1299){
              iconActive.classList.remove('is-active');
            dropdownContainer.classList.remove('is-active');
        }
    }
    window.onload = logWindowWidth;
    window.addEventListener('resize', logWindowWidth);

}
