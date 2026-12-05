const menu = document.querySelector('#menu');
const menuButton = document.querySelector('#menuButton');

menuButton.addEventListener('click', () => {
    menu.hidden = !menu.hidden;

    menuButton.setAttribute(
        'aria-expanded',
        String(!menu.hidden)
    );
});

const dialog = document.querySelector('#loginDialog');
const form = document.querySelector('#loginForm');
const message = document.querySelector('#message');
const roleTitle = document.querySelector('#roleTitle');
const closeDialog = document.querySelector('#closeDialog');

let selectedRole = null;

const roleMap = {
    'دانش‌آموز': 'student',
    'دانش آموز': 'student',
    'دانش‌آموزان': 'student',
    'دانش آموزان': 'student',
    'اولیا': 'parent',
    'والدین': 'parent',
    'استاد': 'teacher',
    'اساتید': 'teacher',
    'معلم': 'teacher',
    'معلمان': 'teacher',
    'student': 'student',
    'parent': 'parent',
    'teacher': 'teacher'
};

const dashboardPages = {
    student: 'pages/student.html',
    parent: 'pages/parent.html',
    teacher: 'pages/teacher.html'
};

const roleNames = {
    student: 'دانش‌آموز',
    parent: 'اولیا',
    teacher: 'اساتید'
};

document.querySelectorAll('[data-role]').forEach(button => {
    button.addEventListener('click', () => {
        selectedRole = roleMap[button.dataset.role.trim()];

        if (!selectedRole) {
            return;
        }

        form.reset();

        message.textContent =
            'ورود آزمایشی؛ اطلاعات واقعی وارد نکنید.';

        roleTitle.textContent =
            'ورود ' + roleNames[selectedRole];

        dialog.showModal();
    });
});

closeDialog.addEventListener('click', () => {
    dialog.close();
    form.reset();
    selectedRole = null;
});

dialog.addEventListener('click', event => {
    if (event.target === dialog) {
        dialog.close();
        form.reset();
        selectedRole = null;
    }
});

dialog.addEventListener('close', () => {
    form.reset();
    selectedRole = null;
});

form.addEventListener('submit', event => {
    event.preventDefault();

    const usernameInput = form.querySelector(
        'input[name="username"], input[type="text"], input[type="email"]'
    );

    const passwordInput = form.querySelector(
        'input[type="password"]'
    );

    const username = usernameInput
        ? usernameInput.value.trim()
        : '';

    const password = passwordInput
        ? passwordInput.value.trim()
        : '';

    if (!username || !password) {
        message.textContent =
            'لطفاً نام کاربری و رمز عبور را وارد کنید.';

        return;
    }

    if (!selectedRole || !dashboardPages[selectedRole]) {
        message.textContent =
            'لطفاً نوع کاربری خود را انتخاب کنید.';

        return;
    }

    sessionStorage.setItem('userRole', selectedRole);
    sessionStorage.setItem('username', username);

    const destination = dashboardPages[selectedRole];

    message.textContent =
        'ورود موفقیت‌آمیز بود. در حال انتقال به پنل کاربری...';

    window.location.href = destination;
});

const newsList = document.querySelector('#newsList');

if (newsList) {
    newsList.replaceChildren();

    if (
        typeof announcements !== 'undefined' &&
        Array.isArray(announcements) &&
        announcements.length > 0
    ) {
        for (const item of announcements) {
            const row = document.createElement('article');
            row.className = 'notice';

            const title = document.createElement('strong');
            title.textContent = item.title;

            const category = document.createElement('small');
            category.textContent = item.category;

            row.append(title, category);
            newsList.append(row);
        }
    } else {
        const emptyMessage = document.createElement('p');

        emptyMessage.textContent =
            'در حال حاضر اطلاعیه‌ای وجود ندارد.';

        newsList.append(emptyMessage);
    }
}
