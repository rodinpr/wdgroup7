const userRole = sessionStorage.getItem('userRole');
const username = sessionStorage.getItem('username');

function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}

function addTableRow(container, values) {
    const row = document.createElement('tr');

    values.forEach(value => {
        row.appendChild(createElement('td', '', value));
    });

    container.appendChild(row);
}

function loadStudentDashboard() {
    const student = students[0];

    if (!student) {
        setText('welcomeTitle', 'اطلاعات دانش‌آموز موجود نیست');
        return;
    }

    const studentGrades = grades.filter(
        item => item.studentId === student.id
    );

    const studentAttendance = attendance.filter(
        item => item.studentId === student.id
    );

    const studentHomework = homework.filter(
        item => item.studentId === student.id
    );

    const studentSchedule = schedule.filter(
        item => item.classId === student.classId
    );

    const presentCount = studentAttendance.filter(
        item => item.status === 'حاضر'
    ).length;

    const absentCount = studentAttendance.filter(
        item => item.status === 'غایب'
    ).length;

    const lateCount = studentAttendance.filter(
        item => item.status === 'تأخیر'
    ).length;

    const cancelledCount = studentAttendance.filter(
        item => item.status === 'تشکیل نشده'
    ).length;

    const averageGrade = studentGrades.length
        ? studentGrades.reduce(
            (sum, item) => sum + item.score, 0
        ) / studentGrades.length
        : null;

    const totalHomework = studentHomework.length;

    const completedHomework = studentHomework.filter(
        item => item.status === 'انجام شده'
    ).length;

    const pendingHomework = totalHomework - completedHomework;

    const homeworkPercent = totalHomework
        ? Math.round(completedHomework / totalHomework * 100)
        : 0;

    setText('welcomeTitle', `${username}، خوش آمدید`);

    setText(
        'studentName',
        `نام دانش‌آموز: ${student.firstName} ${student.lastName}`
    );

    setText(
        'studentGrade',
        `پایه: ${student.grade} | رشته: ${student.major}`
    );

    setText('totalSessions', studentAttendance.length);
    setText('presentCount', presentCount);
    setText('absentCount', absentCount);
    setText('lateCount', lateCount);
    setText('cancelledCount', cancelledCount);

    setText(
        'averageGrade',
        averageGrade === null ? '—' : averageGrade.toFixed(2)
    );

    setText('totalHomework', totalHomework);
    setText('completedHomework', completedHomework);
    setText('pendingHomework', pendingHomework);
    setText('homeworkPercent', `${homeworkPercent}%`);

    const homeworkCircle = document.getElementById('homeworkCircle');

    homeworkCircle.style.background = `
        conic-gradient(
            #087f5b ${homeworkPercent}%,
            #e5e7eb ${homeworkPercent}%
        )
    `;

    const gradesList = document.getElementById('gradesList');

    gradesList.replaceChildren();

    studentGrades.forEach(item => {
        const gradeItem = createElement('div', 'grade-item');
        const gradeHeader = createElement('div', 'grade-header');

        gradeHeader.append(
            createElement('span', '', item.subject),
            createElement('strong', '', `${item.score} / 20`)
        );

        const progressBar = createElement('div', 'progress-bar');
        const progressFill = createElement('div', 'progress-fill');

        progressFill.style.width =
            `${Math.max(0, Math.min(100, item.score * 5))}%`;

        progressBar.appendChild(progressFill);
        gradeItem.append(gradeHeader, progressBar);
        gradesList.appendChild(gradeItem);
    });

    const scheduleList = document.getElementById('scheduleList');

    scheduleList.replaceChildren();

    studentSchedule.forEach(item => {
        const teacher = teachers.find(
            person => person.id === item.teacherId
        );

        addTableRow(scheduleList, [
            item.day,
            item.subject,
            teacher ? teacher.fullName : 'نامشخص',
            item.startTime,
            item.endTime
        ]);
    });

    const homeworkList = document.getElementById('homeworkList');

    homeworkList.replaceChildren();

    studentHomework.forEach(item => {
        const card = createElement('article', 'homework-item');

        card.append(
            createElement('h3', '', item.title),
            createElement('p', '', `درس: ${item.subject}`),
            createElement('p', '', item.description),
            createElement('p', '', `مهلت تحویل: ${item.deadline}`),
            createElement('strong', '', item.status)
        );

        homeworkList.appendChild(card);
    });

    const attendanceList = document.getElementById('attendanceList');

    attendanceList.replaceChildren();

    studentAttendance.forEach(item => {
        addTableRow(attendanceList, [
            item.date,
            item.status
        ]);
    });

    const announcementsList = document.getElementById('announcementsList');

    announcementsList.replaceChildren();

    announcements.forEach(item => {
        const card = createElement('article', 'notice');

        card.append(
            createElement('h3', '', item.title),
            createElement('p', '', item.description),
            createElement('p', '', item.category),
            createElement('p', '', item.date)
        );

        announcementsList.appendChild(card);
    });
}

function logout() {
    sessionStorage.removeItem('userRole');
    sessionStorage.removeItem('username');

    window.location.replace('../index.html');
}

document.addEventListener('DOMContentLoaded', () => {
    const pageRole = document.body.dataset.role;

    if (!username || userRole !== pageRole) {
        window.location.replace('../index.html');
        return;
    }

    document.getElementById('logoutButton')
        .addEventListener('click', logout);

    if (pageRole === 'student') {
        loadStudentDashboard();
    }
});
