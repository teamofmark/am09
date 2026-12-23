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
document.addEventListener('DOMContentLoaded', () => {
    const testimonialsSection = document.querySelector('#testimonials');
    if (!testimonialsSection) return;

    const figure = testimonialsSection.querySelector('figure');
    const quoteEl = figure?.querySelector('blockquote p');
    const nameEl = figure?.querySelector('figcaption strong');
    const roleEl = figure?.querySelector('figcaption span');
    const prevBtn = testimonialsSection.querySelector(':scope > button:first-of-type');
    const nextBtn = testimonialsSection.querySelector(':scope > button:last-of-type');
    const thumbButtons = Array.from(testimonialsSection.querySelectorAll('ul button'));

    if (!figure || !quoteEl || !nameEl || !roleEl || !prevBtn || !nextBtn || thumbButtons.length === 0) {
        return;
    }

    // 1. 5명분 후기 데이터 (3번째 항목이 초기 활성화된 JANE GALADRIEL)
    const testimonials = [
        {
            quote: 'Working with this creative team transformed our entire digital presence. From early wireframes to the final pixel-perfect launch, every milestone was handled with clarity, speed, and thoughtful craftsmanship that exceeded expectations.',
            name: 'MARCUS VANCE',
            role: 'FOUNDER PIXELCRAFT'
        },
        {
            quote: 'Their attention to detail and user experience is unmatched. They took our rough product concept and turned it into a clean, intuitive platform that our customers genuinely enjoy using every single day.',
            name: 'ELENA ROSTOVA',
            role: 'HEAD OF PRODUCT NOVA'
        },
        {
            quote: "This is Photoshop's version of Lorem Ipsum. Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auctor, nisi elit consequat ipsum, nec sagittis sem nibh id elit. Duis sed odio sit amet nibh vulputate cursus a sit amet mauris. Morbi accumsan ipsum velit. Nam nec tellus a odio tincidunt auctor a ornare odio. Sed non mauris vitae erat consequat auctor eu in elit.",
            name: 'JANE GALADRIEL',
            role: 'CEO TENGKUREP'
        },
        {
            quote: 'Rarely do you find an agency that balances bold visual storytelling with rock-solid front-end engineering. Our conversion rates rose immediately after redesigning our core brand website together.',
            name: 'DANIEL KIM',
            role: 'CREATIVE DIRECTOR STUDIO K'
        },
        {
            quote: 'Communication was effortless throughout the entire project. They listened closely to our brand goals, challenged us with smart design ideas, and delivered a responsive site that shines across desktop and mobile.',
            name: 'SOPHIA MARTINEZ',
            role: 'BRAND STRATEGIST LUMEN'
        }
    ];

    if (thumbButtons.length !== testimonials.length) return;

    figure.setAttribute('aria-live', 'polite');

    // 접근성 라벨 및 이미지 alt 동기화
    thumbButtons.forEach((btn, index) => {
        const person = testimonials[index];
        btn.setAttribute('aria-label', `${person.name} 후기 보기`);
        const img = btn.querySelector('img');
        if (img) {
            img.alt = `${person.name} 프로필 사진`;
        }
    });

    let currentIndex = thumbButtons.findIndex((btn) => btn.getAttribute('aria-pressed') === 'true');
    if (currentIndex < 0) currentIndex = 2;

    let fadeTimer = null;

    const updateTestimonial = (targetIndex, immediate = false) => {
        const nextIndex = (targetIndex + testimonials.length) % testimonials.length;
        const data = testimonials[nextIndex];

        // 썸네일 버튼 활성 상태(aria-pressed) 즉시 전환 -> 원형 크기 애니메이션 시작
        thumbButtons.forEach((btn, index) => {
            btn.setAttribute('aria-pressed', String(index === nextIndex));
        });

        currentIndex = nextIndex;

        if (fadeTimer !== null) {
            clearTimeout(fadeTimer);
            fadeTimer = null;
        }

        if (immediate) {
            quoteEl.textContent = data.quote;
            nameEl.textContent = data.name;
            roleEl.textContent = data.role;
            figure.classList.remove('is-fading');
            return;
        }

        figure.classList.add('is-fading');

        fadeTimer = setTimeout(() => {
            quoteEl.textContent = data.quote;
            nameEl.textContent = data.name;
            roleEl.textContent = data.role;
            figure.classList.remove('is-fading');
            fadeTimer = null;
        }, 180);
    };

    // 2. 프로필 썸네일 클릭 전환
    thumbButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            if (index === currentIndex) return;
            updateTestimonial(index);
        });
    });

    // 3. 좌·우 화살표 순환 이동
    prevBtn.addEventListener('click', () => {
        updateTestimonial(currentIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
        updateTestimonial(currentIndex + 1);
    });

    // 초기 상태 동기화
    updateTestimonial(currentIndex, true);
});

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('#contact form');
    if (!contactForm) return;

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const defaultBtnText = submitBtn ? submitBtn.textContent : 'SUBMIT';

    const statusEl = document.createElement('p');
    statusEl.className = 'form-status';
    statusEl.setAttribute('role', 'status');
    statusEl.setAttribute('aria-live', 'polite');
    contactForm.appendChild(statusEl);

    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        statusEl.textContent = '';
        statusEl.classList.remove('is-success', 'is-error');

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'SENDING...';
        }

        try {
            const response = await fetch(contactForm.action, {
                method: contactForm.method || 'POST',
                body: new FormData(contactForm),
                headers: {
                    Accept: 'application/json'
                }
            });

            if (response.ok) {
                statusEl.textContent = '메시지가 성공적으로 전송되었습니다. 빠른 시일 내에 답변드리겠습니다.';
                statusEl.classList.add('is-success');
                contactForm.reset();
            } else {
                const result = await response.json().catch(() => null);
                const errorMessage = result?.errors?.map((err) => err.message).join(', ');
                statusEl.textContent = errorMessage || '전송 중 문제가 발생했습니다. 입력 내용을 확인 후 다시 시도해 주세요.';
                statusEl.classList.add('is-error');
            }
        } catch (error) {
            statusEl.textContent = '네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';
            statusEl.classList.add('is-error');
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = defaultBtnText;
            }
        }
    });
});