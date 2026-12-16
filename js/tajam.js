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