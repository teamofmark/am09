document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const nav = header?.querySelector('nav');

    if (!header || !nav) return;

    if (!nav.id) {
        nav.id = 'primary-nav';
    }

    // 1. 햄버거 버튼 동적 생성 및 헤더 연결
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'gnb-toggle';
    toggleBtn.setAttribute('aria-label', '메뉴 열기');
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-controls', nav.id);
    toggleBtn.innerHTML = '<span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>';

    header.appendChild(toggleBtn);

    // 2. 열기 / 닫기 / 토글 함수
    const openMenu = () => {
        nav.classList.add('is-open');
        toggleBtn.setAttribute('aria-expanded', 'true');
        toggleBtn.setAttribute('aria-label', '메뉴 닫기');
    };

    const closeMenu = (restoreFocus = false) => {
        if (!nav.classList.contains('is-open')) return;
        nav.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.setAttribute('aria-label', '메뉴 열기');
        if (restoreFocus) {
            toggleBtn.focus();
        }
    };

    // 3. 버튼 클릭 토글
    toggleBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        const isOpen = nav.classList.contains('is-open');
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // 4. 메뉴 링크 클릭 시 패널 닫기
    nav.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
            closeMenu();
        }
    });

    // 5. 패널 및 버튼 바깥 영역 클릭 시 닫기
    document.addEventListener('click', (event) => {
        if (!nav.classList.contains('is-open')) return;
        if (!nav.contains(event.target) && !toggleBtn.contains(event.target)) {
            closeMenu();
        }
    });

    // 6. ESC 키 입력 시 닫기 (포커스 버튼으로 복귀)
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu(true);
        }
    });

    // 7. 태블릿 이상(768px~)으로 화면 확장 시 열린 상태 자동 정리
    const tabletQuery = window.matchMedia('(min-width: 768px)');
    tabletQuery.addEventListener('change', (event) => {
        if (event.matches) {
            closeMenu();
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const homeSection = document.querySelector('#home');
    if (!homeSection) return;

    const slides = Array.from(homeSection.querySelectorAll('ul li'));
    const dots = Array.from(homeSection.querySelectorAll('ol button'));

    if (slides.length === 0 || slides.length !== dots.length) return;

    const AUTOPLAY_DELAY = 5000;
    let currentIndex = slides.findIndex((slide) => slide.classList.contains('is-active'));
    if (currentIndex < 0) currentIndex = 0;

    let timerId = null;
    let isPaused = false;

    const goToSlide = (targetIndex) => {
        const nextIndex = (targetIndex + slides.length) % slides.length;

        slides.forEach((slide, index) => {
            const isActive = index === nextIndex;
            slide.classList.toggle('is-active', isActive);
            slide.setAttribute('aria-hidden', String(!isActive));

            const link = slide.querySelector('a');
            if (link) {
                link.tabIndex = isActive ? 0 : -1;
            }

            dots[index].setAttribute('aria-pressed', String(isActive));
        });

        currentIndex = nextIndex;
    };

    const stopAutoplay = () => {
        if (timerId !== null) {
            clearInterval(timerId);
            timerId = null;
        }
    };

    const startAutoplay = () => {
        stopAutoplay();
        if (isPaused || document.hidden) return;

        timerId = setInterval(() => {
            goToSlide(currentIndex + 1);
        }, AUTOPLAY_DELAY);
    };

    // 하단 점 버튼 클릭 시 해당 슬라이드로 이동 & 타이머 재시작
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            if (index !== currentIndex) {
                goToSlide(index);
            }
            startAutoplay();
        });
    });

    // 마우스 호버 및 키보드 포커스 시 자동 넘김 일시 정지
    homeSection.addEventListener('mouseenter', () => {
        isPaused = true;
        stopAutoplay();
    });

    homeSection.addEventListener('mouseleave', () => {
        isPaused = false;
        startAutoplay();
    });

    homeSection.addEventListener('focusin', () => {
        isPaused = true;
        stopAutoplay();
    });

    homeSection.addEventListener('focusout', (event) => {
        if (!homeSection.contains(event.relatedTarget)) {
            isPaused = false;
            startAutoplay();
        }
    });

    // 다른 탭 이동 시 타이머 꼬임 방지
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stopAutoplay();
        } else {
            startAutoplay();
        }
    });

    goToSlide(currentIndex);
    startAutoplay();
});