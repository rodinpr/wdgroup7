
/* ========================================
   01. Navigation Menu
======================================== */

const menu = document.querySelector('#menu');
const menuButton = document.querySelector('#menuButton');

menuButton.addEventListener('click', () => {

    menu.hidden = !menu.hidden;

    menuButton.setAttribute(
        'aria-expanded',
        String(!menu.hidden)
    );

});


/* ========================================
   02. Login Dialog Elements
======================================== */

const dialog = document.querySelector('#loginDialog');
const form = document.querySelector('#loginForm');


/* ========================================
   03. User Role Selection
======================================== */

document.querySelectorAll('[data-role]').forEach(button => {

    button.addEventListener('click', () => {

        form.reset();

        document.querySelector('#message').textContent =
            'ورود آزمایشی؛ اطلاعات واقعی وارد نکنید.';

        document.querySelector('#roleTitle').textContent =
            'ورود ' + button.dataset.role;

        dialog.showModal();

    });

});


/* ========================================
   04. Close Login Dialog
======================================== */

document.querySelector('#closeDialog').addEventListener('click', () => {

    dialog.close();

});


/* ========================================
   05. Login Form Submission
======================================== */

form.addEventListener('submit', event => {

    event.preventDefault();

    document.querySelector('#message').textContent =
        'این نسخه نمایشی است؛ پنل کاربری هنوز متصل نشده است.';

    form.reset();

});


/* ========================================
   06. Render School Announcements
======================================== */

for (const item of announcements) {

    const row = document.createElement('article');
    row.className = 'notice';

    const title = document.createElement('strong');
    title.textContent = item.title;

    const category = document.createElement('small');
    category.textContent = item.category;

    row.append(title, category);

    document.querySelector('#newsList').append(row);

}
