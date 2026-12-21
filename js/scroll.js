document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    if (!header) return;

    const updateHeaderScroll = () => {
        const isScrolled = window.scrollY > 0;
        if (header.classList.contains('is-scrolled') !== isScrolled) {
            header.classList.toggle('is-scrolled', isScrolled);
        }
    };

    // 페이지 진입 시 스크롤 위치가 이미 내려가 있는 경우(새로고침 등) 즉시 반영
    updateHeaderScroll();

    window.addEventListener('scroll', updateHeaderScroll, { passive: true });
});