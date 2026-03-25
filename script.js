// ===== DOM ELEMENTS (основные) =====
const openLoginBtn      = document.getElementById('openLogin');
const modalOverlay      = document.getElementById('modalOverlay');
const loginModal        = document.getElementById('loginModal');
const registerModal     = document.getElementById('registerModal');
const closeModalBtn     = document.getElementById('closeModal');
const closeRegisterBtn  = document.getElementById('closeRegister');
const showRegisterLink  = document.getElementById('showRegister');
const showLoginLink     = document.getElementById('showLogin');
const loginForm         = document.getElementById('loginForm');
const registerForm      = document.getElementById('registerForm');

const downloadLauncherBtn = document.getElementById('downloadLauncherBtn');
const downloadAnticheatBtn = document.getElementById('downloadAnticheatBtn');
const downloadModal       = document.getElementById('downloadModal');
const notification        = document.getElementById('notification');

const sections   = document.querySelectorAll('section[id]');
const navLinks   = document.querySelectorAll('.nav-link');
const header     = document.querySelector('.header');
const faqItems   = document.querySelectorAll('.faq-item');
const filterBtns = document.querySelectorAll('.filter-btn');
const gameCards  = document.querySelectorAll('.game-card');

// Для скримера и профиля
let screamerOverlay;
let userProfile;
let userNameEl;
let loginBtnHeader;

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== ACTIVE NAV LINK ON SCROLL =====
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== MODAL FUNCTIONS =====
let mouseDownOnOverlay = false;

function openModal() {
    if (!modalOverlay || !loginModal || !registerModal) return;
    modalOverlay.classList.add('active');
    loginModal.classList.remove('hidden');
    registerModal.classList.add('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

if (openLoginBtn)  openLoginBtn.addEventListener('click', openModal);
if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
if (closeRegisterBtn) closeRegisterBtn.addEventListener('click', closeModal);

if (showRegisterLink) {
    showRegisterLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.classList.add('hidden');
        registerModal.classList.remove('hidden');
    });
}

if (showLoginLink) {
    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        registerModal.classList.add('hidden');
        loginModal.classList.remove('hidden');
    });
}

// Закрытие по клику по фону
if (modalOverlay) {
    modalOverlay.addEventListener('mousedown', (e) => {
        mouseDownOnOverlay = (e.target === modalOverlay);
    });

    modalOverlay.addEventListener('mouseup', (e) => {
        if (mouseDownOnOverlay && e.target === modalOverlay) {
            closeModal();
        }
        mouseDownOnOverlay = false;
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// ===== NOTIFICATION =====
function showNotification(text, isError = false) {
    if (!notification) return;
    const textEl = notification.querySelector('.notification-text');
    if (textEl) textEl.textContent = text;

    if (isError) {
        notification.style.background = 'linear-gradient(135deg, #e74c3c, #ff6b6b)';
    } else {
        notification.style.background = 'linear-gradient(135deg, var(--success), #00d9a5)';
    }

    notification.classList.add('show');
    setTimeout(() => {
        notification.classList.remove('show');
    }, 2500);
}

// ===== DOWNLOAD =====
function startDownload(filePath, fileName, finishText) {
    if (!downloadModal) return;

    downloadModal.classList.add('active');

    const link = document.createElement('a');
    link.href = filePath;
    if (fileName) link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
        downloadModal.classList.remove('active');
        if (finishText) {
            showNotification(finishText);
        }
    }, 2500);
}

if (downloadLauncherBtn) {
    downloadLauncherBtn.addEventListener('click', () => {
        startDownload(
            'assets/VaultLauncher.exe',
            'VaultLauncher.exe',
            'Загрузка лаунчера завершена!'
        );
    });
}

if (downloadAnticheatBtn) {
    downloadAnticheatBtn.addEventListener('click', () => {
        startDownload(
            'assets/VaultGuardian.exe',
            'VaultGuardian.exe',
            'Загрузка античита завершена!'
        );
    });
}

// ===== GAMES FILTER =====
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.dataset.filter;
        
        gameCards.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.classList.remove('hidden');
                card.style.animation = 'fadeIn 0.4s ease';
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ===== FAQ ACCORDION =====
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) item.classList.add('active');
    });
});

// ===== HEADER SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.padding = '0.7rem 5%';
        header.style.background = 'rgba(10, 10, 15, 0.98)';
    } else {
        header.style.padding = '1rem 5%';
        header.style.background = 'rgba(10, 10, 15, 0.9)';
    }
});

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = { threshold: 0.2 };

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.game-card, .news-card, .faq-item, .feature-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.5s ease';
    observer.observe(el);
});

// Add fadeIn animation
const styleEl = document.createElement('style');
styleEl.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(styleEl);

// ===== ПРОСТАЯ "БД" В localStorage =====
function getUsers() {
    try {
        return JSON.parse(localStorage.getItem('vaultUsers')) || [];
    } catch (e) {
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem('vaultUsers', JSON.stringify(users));
}

// ===== ДОПОЛНИТЕЛЬНАЯ ЛОГИКА ПОСЛЕ ЗАГРУЗКИ DOM =====
document.addEventListener('DOMContentLoaded', () => {
    // Скример
    screamerOverlay = document.getElementById('screamerOverlay');

    // Профиль / юзер
    userProfile    = document.getElementById('userProfile');
    userNameEl     = document.getElementById('userName');
    loginBtnHeader = document.getElementById('openLogin');

    // Поля форм
    const regUsername   = document.getElementById('regUsername');
    const regEmail      = document.getElementById('regEmail');
    const regPassword   = document.getElementById('regPassword');
    const loginUsername = document.getElementById('loginUsername');
    const loginPassword = document.getElementById('loginPassword');

    // ------ РЕГИСТРАЦИЯ ------
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const username = (regUsername?.value || '').trim();
            const email    = (regEmail?.value || '').trim();
            const password = regPassword?.value || '';

            if (username.length < 3) {
                showNotification('Имя должно быть не короче 3 символов', true);
                return;
            }
            if (password.length < 6) {
                showNotification('Пароль должен быть не короче 6 символов', true);
                return;
            }

            const users = getUsers();
            const exists = users.find(
                u => u.username.toLowerCase() === username.toLowerCase()
            );

            if (exists) {
                showNotification('Пользователь с таким именем уже существует', true);
                return;
            }

            users.push({ username, email, password });
            saveUsers(users);

            showNotification('Аккаунт создан! Теперь войдите.', false);

            // переключаемся на форму логина
            registerModal.classList.add('hidden');
            loginModal.classList.remove('hidden');
        });
    }

    // ------ ЛОГИН + СКРИМЕР + ПРОФИЛЬ ------
    if (loginForm && screamerOverlay) {
        // Стираем старый "фейковый" обработчик если был
        loginForm.onsubmit = null;

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const username = (loginUsername?.value || '').trim();
            const password = loginPassword?.value || '';

            if (!username || !password) {
                showNotification('Введите логин и пароль', true);
                return;
            }

            const users = getUsers();
            const user = users.find(
                u => u.username.toLowerCase() === username.toLowerCase()
            );

            if (!user || user.password !== password) {
                showNotification('Неверный логин или пароль', true);
                return;
            }

            // Закрываем модалку
            closeModal();

            // Скример
            setTimeout(() => {
                screamerOverlay.classList.add('active');
            }, 300);

            setTimeout(() => {
                screamerOverlay.classList.remove('active');

                // Успешный логин: показываем профиль
                if (userProfile && loginBtnHeader && userNameEl) {
                    userNameEl.textContent = user.username;
                    userProfile.classList.remove('hidden');
                    loginBtnHeader.style.display = 'none';
                }

                showNotification('Добро пожаловать, ' + user.username + '!');
            }, 3500);
        });
    }
});