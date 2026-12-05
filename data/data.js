const students = [
    {
        id: 1001,
        firstName: 'علی',
        lastName: 'محمدی',
        grade: 'دوازدهم',
        major: 'شبکه و نرم‌افزار',
        classId: 12
    },
    {
        id: 1002,
        firstName: 'محمد',
        lastName: 'احمدی',
        grade: 'دوازدهم',
        major: 'شبکه و نرم‌افزار',
        classId: 12
    },
    {
        id: 1003,
        firstName: 'امیرحسین',
        lastName: 'رضایی',
        grade: 'یازدهم',
        major: 'شبکه و نرم‌افزار',
        classId: 11
    },
    {
        id: 1004,
        firstName: 'مهدی',
        lastName: 'کریمی',
        grade: 'یازدهم',
        major: 'شبکه و نرم‌افزار',
        classId: 11
    },
    {
        id: 1005,
        firstName: 'آرمان',
        lastName: 'حسینی',
        grade: 'دهم',
        major: 'شبکه و نرم‌افزار',
        classId: 10
    }
];

const teachers = [
    {
        id: 2001,
        fullName: 'رضا کاظمی',
        subject: 'برنامه‌نویسی',
        classIds: [10, 11, 12]
    },
    {
        id: 2002,
        fullName: 'حسین مرادی',
        subject: 'ریاضی',
        classIds: [10, 11, 12]
    },
    {
        id: 2003,
        fullName: 'محمد اکبری',
        subject: 'زبان انگلیسی',
        classIds: [10, 11, 12]
    },
    {
        id: 2004,
        fullName: 'علی جعفری',
        subject: 'شبکه‌های کامپیوتری',
        classIds: [11, 12]
    },
    {
        id: 2005,
        fullName: 'مهدی صادقی',
        subject: 'طراحی وب',
        classIds: [10, 11, 12]
    }
];

const parents = [
    {
        id: 3001,
        fullName: 'حسن محمدی',
        relation: 'پدر',
        studentId: 1001
    },
    {
        id: 3002,
        fullName: 'مریم احمدی',
        relation: 'مادر',
        studentId: 1002
    },
    {
        id: 3003,
        fullName: 'رضا رضایی',
        relation: 'پدر',
        studentId: 1003
    },
    {
        id: 3004,
        fullName: 'فاطمه کریمی',
        relation: 'مادر',
        studentId: 1004
    },
    {
        id: 3005,
        fullName: 'احمد حسینی',
        relation: 'پدر',
        studentId: 1005
    }
];

const classes = [
    {
        id: 10,
        name: 'دهم کامپیوتر',
        grade: 'دهم',
        major: 'شبکه و نرم‌افزار',
        capacity: 25
    },
    {
        id: 11,
        name: 'یازدهم کامپیوتر',
        grade: 'یازدهم',
        major: 'شبکه و نرم‌افزار',
        capacity: 25
    },
    {
        id: 12,
        name: 'دوازدهم کامپیوتر',
        grade: 'دوازدهم',
        major: 'شبکه و نرم‌افزار',
        capacity: 30
    }
];

const grades = [
    {
        studentId: 1001,
        subject: 'برنامه‌نویسی',
        score: 19.5,
        semester: 1
    },
    {
        studentId: 1001,
        subject: 'ریاضی',
        score: 18,
        semester: 1
    },
    {
        studentId: 1001,
        subject: 'زبان انگلیسی',
        score: 17.5,
        semester: 1
    },
    {
        studentId: 1001,
        subject: 'شبکه‌های کامپیوتری',
        score: 19,
        semester: 1
    },
    {
        studentId: 1001,
        subject: 'طراحی وب',
        score: 20,
        semester: 1
    },
    {
        studentId: 1002,
        subject: 'برنامه‌نویسی',
        score: 18,
        semester: 1
    },
    {
        studentId: 1002,
        subject: 'ریاضی',
        score: 16.5,
        semester: 1
    },
    {
        studentId: 1002,
        subject: 'طراحی وب',
        score: 19,
        semester: 1
    },
    {
        studentId: 1003,
        subject: 'برنامه‌نویسی',
        score: 17,
        semester: 1
    },
    {
        studentId: 1003,
        subject: 'ریاضی',
        score: 18.5,
        semester: 1
    },
    {
        studentId: 1004,
        subject: 'زبان انگلیسی',
        score: 19,
        semester: 1
    },
    {
        studentId: 1004,
        subject: 'طراحی وب',
        score: 18,
        semester: 1
    },
    {
        studentId: 1005,
        subject: 'برنامه‌نویسی',
        score: 18.5,
        semester: 1
    },
    {
        studentId: 1005,
        subject: 'ریاضی',
        score: 17,
        semester: 1
    }
];

const schedule = [
    {
        classId: 12,
        teacherId: 2001,
        day: 'شنبه',
        subject: 'برنامه‌نویسی',
        startTime: '08:00',
        endTime: '09:30'
    },
    {
        classId: 12,
        teacherId: 2002,
        day: 'یکشنبه',
        subject: 'ریاضی',
        startTime: '08:00',
        endTime: '09:30'
    },
    {
        classId: 12,
        teacherId: 2003,
        day: 'دوشنبه',
        subject: 'زبان انگلیسی',
        startTime: '10:00',
        endTime: '11:30'
    },
    {
        classId: 12,
        teacherId: 2004,
        day: 'سه‌شنبه',
        subject: 'شبکه‌های کامپیوتری',
        startTime: '08:00',
        endTime: '09:30'
    },
    {
        classId: 12,
        teacherId: 2005,
        day: 'چهارشنبه',
        subject: 'طراحی وب',
        startTime: '10:00',
        endTime: '11:30'
    },
    {
        classId: 11,
        teacherId: 2001,
        day: 'شنبه',
        subject: 'برنامه‌نویسی',
        startTime: '10:00',
        endTime: '11:30'
    },
    {
        classId: 11,
        teacherId: 2002,
        day: 'یکشنبه',
        subject: 'ریاضی',
        startTime: '10:00',
        endTime: '11:30'
    },
    {
        classId: 11,
        teacherId: 2005,
        day: 'دوشنبه',
        subject: 'طراحی وب',
        startTime: '08:00',
        endTime: '09:30'
    },
    {
        classId: 10,
        teacherId: 2001,
        day: 'سه‌شنبه',
        subject: 'برنامه‌نویسی',
        startTime: '10:00',
        endTime: '11:30'
    },
    {
        classId: 10,
        teacherId: 2002,
        day: 'چهارشنبه',
        subject: 'ریاضی',
        startTime: '08:00',
        endTime: '09:30'
    }
];

const attendance = [
    { studentId: 1001, date: '1405/09/01', status: 'حاضر' },
    { studentId: 1001, date: '1405/09/02', status: 'حاضر' },
    { studentId: 1001, date: '1405/09/03', status: 'حاضر' },
    { studentId: 1001, date: '1405/09/04', status: 'غایب' },
    { studentId: 1001, date: '1405/09/07', status: 'حاضر' },
    { studentId: 1001, date: '1405/09/08', status: 'حاضر' },
    { studentId: 1001, date: '1405/09/09', status: 'تأخیر' },
    { studentId: 1001, date: '1405/09/10', status: 'حاضر' },
    { studentId: 1001, date: '1405/09/11', status: 'تشکیل نشده' },
    { studentId: 1001, date: '1405/09/14', status: 'حاضر' },
    { studentId: 1001, date: '1405/09/15', status: 'حاضر' },
    { studentId: 1001, date: '1405/09/16', status: 'حاضر' },
    { studentId: 1001, date: '1405/09/17', status: 'حاضر' },

    { studentId: 1002, date: '1405/09/07', status: 'حاضر' },
    { studentId: 1002, date: '1405/09/08', status: 'تأخیر' },

    { studentId: 1003, date: '1405/09/07', status: 'حاضر' },
    { studentId: 1003, date: '1405/09/08', status: 'غایب' },

    { studentId: 1004, date: '1405/09/07', status: 'حاضر' },
    { studentId: 1004, date: '1405/09/08', status: 'حاضر' },

    { studentId: 1005, date: '1405/09/07', status: 'تأخیر' },
    { studentId: 1005, date: '1405/09/08', status: 'حاضر' }
];

const homework = [
    {
        id: 1,
        classId: 12,
        studentId: 1001,
        subject: 'طراحی وب',
        title: 'طراحی صفحه ورود',
        description: 'طراحی صفحه ورود با HTML و CSS',
        deadline: '1405/09/20',
        status: 'انجام شده'
    },
    {
        id: 2,
        classId: 12,
        studentId: 1001,
        subject: 'ریاضی',
        title: 'تمرین فصل دوم',
        description: 'حل تمرین‌های فصل دوم کتاب ریاضی',
        deadline: '1405/09/22',
        status: 'در انتظار'
    },
    {
        id: 3,
        classId: 12,
        studentId: 1002,
        subject: 'برنامه‌نویسی',
        title: 'تمرین JavaScript',
        description: 'ساخت ماشین حساب ساده با JavaScript',
        deadline: '1405/09/25',
        status: 'در انتظار'
    },
    {
        id: 4,
        classId: 11,
        studentId: 1003,
        subject: 'طراحی وب',
        title: 'طراحی صفحه شخصی',
        description: 'ساخت صفحه معرفی شخصی با HTML و CSS',
        deadline: '1405/09/23',
        status: 'انجام شده'
    },
    {
        id: 5,
        classId: 11,
        studentId: 1004,
        subject: 'زبان انگلیسی',
        title: 'تمرین واژگان',
        description: 'نوشتن معنی واژگان درس سوم',
        deadline: '1405/09/24',
        status: 'در انتظار'
    },
    {
        id: 6,
        classId: 10,
        studentId: 1005,
        subject: 'برنامه‌نویسی',
        title: 'تمرین متغیرها',
        description: 'تعریف متغیرها و انجام عملیات محاسباتی',
        deadline: '1405/09/26',
        status: 'انجام شده'
    }
];

const announcements = [
    {
        id: 1,
        title: 'برنامه امتحانات نوبت اول',
        category: 'اطلاعیه آموزشی',
        description: 'برنامه امتحانات نوبت اول از طریق پنل دانش‌آموزان قابل مشاهده است.',
        date: '1405/09/15'
    },
    {
        id: 2,
        title: 'جلسه اولیا و مربیان',
        category: 'رویداد مدرسه',
        description: 'جلسه اولیا و مربیان با هدف بررسی وضعیت تحصیلی دانش‌آموزان برگزار خواهد شد.',
        date: '1405/09/20'
    },
    {
        id: 3,
        title: 'برگزاری مسابقات ورزشی',
        category: 'فعالیت فرهنگی',
        description: 'ثبت‌نام مسابقات ورزشی بین کلاس‌های مدرسه آغاز شد.',
        date: '1405/09/25'
    },
    {
        id: 4,
        title: 'کارگاه آموزش برنامه‌نویسی',
        category: 'اطلاعیه آموزشی',
        description: 'کارگاه آموزش مقدماتی برنامه‌نویسی برای دانش‌آموزان برگزار می‌شود.',
        date: '1405/09/26'
    },
    {
        id: 5,
        title: 'انتشار کارنامه نوبت اول',
        category: 'اطلاعیه تحصیلی',
        description: 'کارنامه دانش‌آموزان پس از پایان امتحانات در پنل اختصاصی منتشر خواهد شد.',
        date: '1405/11/10'
    }
];
