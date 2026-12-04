
class Student {
    #name;
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance){
        this.name = name;
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    
    set name(value) {
        if (!value || value.trim() === "") {
            throw new Error("يرجى إدخال اسم الطالب بشكل صحيح.");
        }
        this.#name = value.trim();
    }
    get name() {
        return this.#name;
    }

    
    #validateNumber(value, fieldName) {
        if (value === "" || value === null || isNaN(value)) {
            throw new Error(`حقل "${fieldName}" لا يمكن أن يكون فارغاً.`);
        }
        const num = Number(value);
        if (num < 0 || num > 100) {
            throw new Error(`قيمة "${fieldName}" يجب أن تكون بين 0 و 100.`);
        }
        return num;
    }

    
    set grade1(value) {
        this.#grade1 = this.#validateNumber(value, "درجة المادة الأولى");
    }
    get grade1() {
        return this.#grade1;
    }

    set grade2(value) {
        this.#grade2 = this.#validateNumber(value, "درجة المادة الثانية");
    }
    get grade2() {
        return this.#grade2;
    }

    set grade3(value) {
        this.#grade3 = this.#validateNumber(value, "درجة المادة الثالثة");
    }
    get grade3() {
        return this.#grade3;
    }

    set attendance(value) {
        this.#attendance = this.#validateNumber(value, "نسبة الحضور");
    }
    get attendance() {
        return this.#attendance;
    }

    
    getAverage() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}


const studentsList = [];


const studentNameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyCommitteeBtn = document.getElementById("mercyCommitteeBtn");

const errorBox = document.getElementById("errorBox");
const studentsListBox = document.getElementById("studentsListBox");
const mercyReportBox = document.getElementById("mercyReportBox");


function renderStudentsList() {
    if (studentsList.length === 0) {
        studentsListBox.innerHTML = `<p class="text-muted text-center my-3">لم يتم إضافة أي طالب بعد.</p>`;
        return;
    }

    studentsListBox.innerHTML = "";
    studentsList.forEach((student, index) => {
        const avg = student.getAverage().toFixed(2);
        studentsListBox.innerHTML += `
            <div class="student-item d-flex justify-content-between align-items-center">
                <div>
                    <strong>${index + 1}. ${student.name}</strong>
                    <div class="small text-muted">الحضور: ${student.attendance}%</div>
                </div>
                <span class="badge bg-primary rounded-pill">المتوسط: ${avg}</span>
            </div>
        `;
    });
}


function clearInputs() {
    studentNameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    attendanceInput.value = "";
}


addStudentBtn.onclick = function () {
    
    errorBox.classList.add("d-none");
    errorBox.textContent = "";

    try {
        
        const newStudent = new Student(
            studentNameInput.value,
            grade1Input.value,
            grade2Input.value,
            grade3Input.value,
            attendanceInput.value
        );

        
        studentsList.push(newStudent);
        renderStudentsList();
        clearInputs();

    } catch (error) {
        
        errorBox.textContent = `خطأ في الإدخال: ${error.message}`;
        errorBox.classList.remove("d-none");
    }
};

mercyCommitteeBtn.onclick = function () {

    const strugglingStudents = studentsList.filter(student => {
        const avg = student.getAverage();
        return avg >= 40 && avg <= 49;
    });

    
    if (strugglingStudents.length === 0) {
        mercyReportBox.innerHTML = `
            <div class="alert alert-secondary mb-0 text-center">
                لا يوجد طلاب متعثرون (متوسط درجاتهم بين 40 و 49) في القائمة الحالية.
            </div>
        `;
        return;
    }

    
    const boostedStudents = strugglingStudents.map(student => {
        return {
            name: student.name,
            oldAverage: student.getAverage(),
            newAverage: student.getAverage() + 5
        };
    });


    const totalNewAverages = boostedStudents.reduce((sum, item) => sum + item.newAverage, 0);
    const generalAverageAfterMercy = (totalNewAverages / boostedStudents.length).toFixed(2);


    const namesListHTML = boostedStudents
        .map(s => `<li><strong>${s.name}</strong> (من ${s.oldAverage.toFixed(1)} إلى <span class="text-success fw-bold">${s.newAverage.toFixed(1)}</span>)</li>`)
        .join("");

    
    mercyReportBox.innerHTML = `
        <div class="p-2">
            <p class="mb-2"><strong>عدد الطلاب المتعثرين:</strong> <span class="badge bg-warning text-dark fs-6">${boostedStudents.length}</span></p>
            <p class="mb-1"><strong>أسماء الطلاب المستفيدين من الرأفة:</strong></p>
            <ul class="mb-3">
                ${namesListHTML}
            </ul>
            <div class="alert alert-success mb-0">
                <strong>المتوسط العام للدرجات بعد الرأفة:</strong> ${generalAverageAfterMercy}
            </div>
        </div>
    `;
};
