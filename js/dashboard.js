const userRole = sessionStorage.getItem('userRole');
const username = sessionStorage.getItem('username');

function loadData(key, fallback) {
    try {
        const saved = JSON.parse(
            localStorage.getItem('wdgroup7_' + key)
        );

        return Array.isArray(saved) ? saved : fallback;
    } catch {
        return fallback;
    }
}

function saveData(key, value) {
    localStorage.setItem(
        'wdgroup7_' + key,
        JSON.stringify(value)
    );
}

let gradeData = loadData('grades', grades);
let attendanceData = loadData('attendance', attendance);
let homeworkData = loadData('homework', homework);

function get(id) {
    return document.getElementById(id);
}

function setText(id, value) {
    const element = get(id);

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
    if (!container) return;

    const row = document.createElement('tr');

    values.forEach(value => {
        row.appendChild(
            createElement('td', '', value)
        );
    });

    container.appendChild(row);
}

function fullName(student) {
    return student.firstName + ' ' + student.lastName;
}

function findStudent(id) {
    return students.find(item => item.id === Number(id));
}

function findClass(id) {
    return classes.find(item => item.id === Number(id));
}

function getAverage(items) {
    if (!items.length) return '—';

    return (
        items.reduce((sum, item) => sum + item.score, 0)
        / items.length
    ).toFixed(2);
}

function renderHomework(items, showStudent = false) {
    const completed = items.filter(
        item => item.status === 'انجام شده'
    ).length;

    const total = items.length;
    const pending = total - completed;

    const percent = total
        ? Math.round(completed / total * 100)
        : 0;

    setText('totalHomework', total);
    setText('completedHomework', completed);
    setText('pendingHomework', pending);
    setText('homeworkPercent', percent + '%');

    const circle = get('homeworkCircle');

    if (circle) {
        circle.style.background = `
            conic-gradient(
                var(--primary) ${percent}%,
                #e5e7eb ${percent}%
            )
        `;
    }

    const list = get('homeworkList');

    if (!list) return;

    list.replaceChildren();

    items.forEach(item => {
        const card = createElement(
            'article',
            'homework-item'
        );

        card.append(
            createElement('h3', '', item.title),
            createElement('p', '', 'درس: ' + item.subject),
            createElement('p', '', item.description),
            createElement(
                'p',
                '',
                'مهلت تحویل: ' + item.deadline
            )
        );

        if (showStudent) {
            const student = findStudent(item.studentId);

            if (student) {
                card.appendChild(
                    createElement(
                        'p',
                        '',
                        'دانش‌آموز: ' + fullName(student)
                    )
                );
            }
        }

        const statusClass = item.status === 'انجام شده'
            ? 'status completed'
            : 'status pending';

        card.appendChild(
            createElement('span', statusClass, item.status)
        );

        list.appendChild(card);
    });

    if (!items.length) {
        list.appendChild(
            createElement('p', '', 'تکلیفی ثبت نشده است.')
        );
    }
}

function renderAnnouncements() {
    const list = get('announcementsList');

    if (!list) return;

    list.replaceChildren();

    announcements.forEach(item => {
        const card = createElement('article', 'notice');

        card.append(
            createElement('h3', '', item.title),
            createElement('p', '', item.description),
            createElement('p', '', item.category),
            createElement('p', '', item.date)
        );

        list.appendChild(card);
    });
}

function renderStudentInformation(student) {
    if (!student) {
        setText('welcomeTitle', 'اطلاعات دانش‌آموز موجود نیست');
        return;
    }

    const studentGrades = gradeData.filter(
        item => item.studentId === student.id
    );

    const studentAttendance = attendanceData.filter(
        item => item.studentId === student.id
    );

    const studentHomework = homeworkData.filter(
        item => item.studentId === student.id
    );

    const studentSchedule = schedule.filter(
        item => item.classId === student.classId
    );

    setText(
        'studentName',
        'نام دانش‌آموز: ' + fullName(student)
    );

    setText(
        'studentGrade',
        'پایه: ' + student.grade + ' | رشته: ' + student.major
    );

    setText('totalSessions', studentAttendance.length);

    setText(
        'presentCount',
        studentAttendance.filter(
            item => item.status === 'حاضر'
        ).length
    );

    setText(
        'absentCount',
        studentAttendance.filter(
            item => item.status === 'غایب'
        ).length
    );

    setText(
        'lateCount',
        studentAttendance.filter(
            item => item.status === 'تأخیر'
        ).length
    );

    setText(
        'cancelledCount',
        studentAttendance.filter(
            item => item.status === 'تشکیل نشده'
        ).length
    );

    setText('averageGrade', getAverage(studentGrades));

    const gradesList = get('gradesList');

    if (gradesList) {
        gradesList.replaceChildren();

        studentGrades.forEach(item => {
            const card = createElement('div', 'grade-item');

            const header = createElement(
                'div',
                'grade-header'
            );

            header.append(
                createElement(
                    'span',
                    '',
                    item.subject + ' | نوبت ' + item.semester
                ),
                createElement(
                    'strong',
                    '',
                    item.score + ' / 20'
                )
            );

            const bar = createElement('div', 'progress-bar');
            const fill = createElement('div', 'progress-fill');

            fill.style.width =
                Math.max(0, Math.min(100, item.score * 5)) + '%';

            bar.appendChild(fill);
            card.append(header, bar);
            gradesList.appendChild(card);
        });
    }

    const scheduleList = get('scheduleList');

    if (scheduleList) {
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
    }

    const attendanceList = get('attendanceList');

    if (attendanceList) {
        attendanceList.replaceChildren();

        studentAttendance.forEach(item => {
            addTableRow(attendanceList, [
                item.date,
                item.status
            ]);
        });
    }

    renderHomework(studentHomework);
    renderAnnouncements();
}

function loadStudentDashboard() {
    setText('welcomeTitle', username + '، خوش آمدید');

    renderStudentInformation(students[0]);
}

function loadParentDashboard() {
    const parent = parents[0];

    if (!parent) {
        setText('welcomeTitle', 'اطلاعات اولیا موجود نیست');
        return;
    }

    const student = findStudent(parent.studentId);

    setText('welcomeTitle', username + '، خوش آمدید');

    setText(
        'parentName',
        'نام ولی: ' + parent.fullName + ' | ' + parent.relation
    );

    renderStudentInformation(student);
}

function loadTeacherDashboard() {
    const teacher = teachers[0];

    if (!teacher) {
        setText('welcomeTitle', 'اطلاعات استاد موجود نیست');
        return;
    }

    const teacherStudents = students.filter(
        item => teacher.classIds.includes(item.classId)
    );

    const studentIds = teacherStudents.map(
        item => item.id
    );

    const teacherClasses = classes.filter(
        item => teacher.classIds.includes(item.id)
    );

    const teacherSchedule = schedule.filter(
        item => item.teacherId === teacher.id
    );

    setText('welcomeTitle', username + '، خوش آمدید');
    setText('teacherName', 'نام استاد: ' + teacher.fullName);
    setText('teacherSubject', 'درس: ' + teacher.subject);

    setText('totalStudents', teacherStudents.length);
    setText('totalClasses', teacherClasses.length);

    setText(
        'totalTeachingSessions',
        teacherSchedule.length
    );

    const studentsList = get('studentsList');

    studentsList.replaceChildren();

    teacherStudents.forEach(student => {
        addTableRow(studentsList, [
            student.id,
            fullName(student),
            student.grade,
            student.major
        ]);
    });

    ['gradeStudent', 'attendanceStudent'].forEach(id => {
        const select = get(id);

        select.replaceChildren();

        teacherStudents.forEach(student => {
            const option = createElement(
                'option',
                '',
                fullName(student)
            );

            option.value = student.id;

            select.appendChild(option);
        });
    });

    const classSelect = get('homeworkClass');

    classSelect.replaceChildren();

    teacherClasses.forEach(item => {
        const option = createElement(
            'option',
            '',
            item.name
        );

        option.value = item.id;

        classSelect.appendChild(option);
    });

    const scheduleList = get('scheduleList');

    scheduleList.replaceChildren();

    teacherSchedule.forEach(item => {
        const schoolClass = findClass(item.classId);

        addTableRow(scheduleList, [
            item.day,
            schoolClass ? schoolClass.name : 'نامشخص',
            item.subject,
            item.startTime,
            item.endTime
        ]);
    });

    function refreshTeacherData() {
        const teacherGrades = gradeData.filter(
            item =>
                item.subject === teacher.subject &&
                studentIds.includes(item.studentId)
        );

        const teacherHomework = homeworkData.filter(
            item =>
                item.subject === teacher.subject &&
                studentIds.includes(item.studentId)
        );

        setText('totalGrades', teacherGrades.length);
        setText('averageGrade', getAverage(teacherGrades));

        const list = get('teacherGradesList');

        list.replaceChildren();

        teacherGrades.forEach(item => {
            const student = findStudent(item.studentId);

            addTableRow(list, [
                student ? fullName(student) : 'نامشخص',
                item.subject,
                item.score,
                item.semester
            ]);
        });

        renderHomework(teacherHomework, true);
    }

    get('gradeForm').addEventListener('submit', event => {
        event.preventDefault();

        const studentId = Number(get('gradeStudent').value);
        const score = Number(get('gradeScore').value);
        const semester = Number(get('gradeSemester').value);

        if (
            !studentIds.includes(studentId) ||
            !Number.isFinite(score) ||
            score < 0 ||
            score > 20
        ) {
            setText('gradeMessage', 'اطلاعات وارد شده معتبر نیست.');
            return;
        }

        const existing = gradeData.find(
            item =>
                item.studentId === studentId &&
                item.subject === teacher.subject &&
                item.semester === semester
        );

        if (existing) {
            existing.score = score;
        } else {
            gradeData.push({
                studentId,
                subject: teacher.subject,
                score,
                semester
            });
        }

        saveData('grades', gradeData);

        event.target.reset();

        setText('gradeMessage', 'نمره با موفقیت ثبت شد.');

        refreshTeacherData();
    });

    get('attendanceForm').addEventListener('submit', event => {
        event.preventDefault();

        const studentId = Number(
            get('attendanceStudent').value
        );

        const date = get('attendanceDate').value.trim();
        const status = get('attendanceStatus').value;

        if (
            !studentIds.includes(studentId) ||
            !/^\d{4}\/\d{2}\/\d{2}$/.test(date)
        ) {
            setText(
                'attendanceMessage',
                'اطلاعات یا قالب تاریخ معتبر نیست.'
            );

            return;
        }

        const existing = attendanceData.find(
            item =>
                item.studentId === studentId &&
                item.date === date
        );

        if (existing) {
            existing.status = status;
        } else {
            attendanceData.push({
                studentId,
                date,
                status
            });
        }

        saveData('attendance', attendanceData);

        event.target.reset();

        setText(
            'attendanceMessage',
            'حضور و غیاب با موفقیت ثبت شد.'
        );
    });

    get('homeworkForm').addEventListener('submit', event => {
        event.preventDefault();

        const classId = Number(get('homeworkClass').value);
        const title = get('homeworkTitle').value.trim();

        const description = get(
            'homeworkDescription'
        ).value.trim();

        const deadline = get(
            'homeworkDeadline'
        ).value.trim();

        if (
            !teacher.classIds.includes(classId) ||
            !title ||
            !description ||
            !/^\d{4}\/\d{2}\/\d{2}$/.test(deadline)
        ) {
            setText(
                'homeworkMessage',
                'لطفاً اطلاعات تکلیف را صحیح وارد کنید.'
            );

            return;
        }

        const classStudents = teacherStudents.filter(
            item => item.classId === classId
        );

        if (!classStudents.length) {
            setText(
                'homeworkMessage',
                'دانش‌آموزی در این کلاس ثبت نشده است.'
            );

            return;
        }

        let nextId = homeworkData.reduce(
            (max, item) => Math.max(max, item.id),
            0
        ) + 1;

        classStudents.forEach(student => {
            homeworkData.push({
                id: nextId++,
                classId,
                studentId: student.id,
                subject: teacher.subject,
                title,
                description,
                deadline,
                status: 'در انتظار'
            });
        });

        saveData('homework', homeworkData);

        event.target.reset();

        setText(
            'homeworkMessage',
            'تکلیف برای دانش‌آموزان کلاس ثبت شد.'
        );

        refreshTeacherData();
    });

    refreshTeacherData();
    renderAnnouncements();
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

    get('logoutButton').addEventListener('click', logout);

    if (pageRole === 'student') {
        loadStudentDashboard();
    }

    if (pageRole === 'parent') {
        loadParentDashboard();
    }

    if (pageRole === 'teacher') {
        loadTeacherDashboard();
    }
});
