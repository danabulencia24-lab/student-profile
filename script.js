// STUDENT OBJECT
const student = {
    firstName: "Roldan",
    lastName: "Abulencia",
    age: 22,
    course: "BS Information Technology",
    studentID: "2024-00024",
    subjects: ["Web Systems", "Database", "Networking", "Programming"],
    year: 2
};

// DISPLAY INFO
document.getElementById("fullName").innerText =
    student.firstName + " " + student.lastName;

document.getElementById("age").innerText = student.age;
document.getElementById("course").innerText = student.course;
document.getElementById("studentID").innerText = student.studentID;

// SUBJECT LOOP
let list = document.getElementById("subjectsList");
student.subjects.forEach(sub => {
    let li = document.createElement("li");
    li.textContent = sub;
    list.appendChild(li);
});

// TOTAL SUBJECTS
document.getElementById("totalSubjects").innerText = student.subjects.length;

// GRADE CHECK (IF ELSE)
function checkGrade() {
    let grade = document.getElementById("gradeInput").value;
    let result = (grade >= 75) ? "PASSED" : "FAILED";
    document.getElementById("status").innerText = result;
}

// SWITCH (YEAR LEVEL)
let yearText;
switch(student.year) {
    case 1: yearText = "Freshman"; break;
    case 2: yearText = "Sophomore"; break;
    case 3: yearText = "Junior"; break;
    case 4: yearText = "Senior"; break;
}
document.getElementById("yearLevel").innerText = yearText;

// BUTTON EVENT
function showSummary() {
    alert(
        "Name: " + student.firstName + " " + student.lastName +
        "\nCourse: " + student.course +
        "\nSubjects: " + student.subjects.length
    );
}

// DATE (REAL-TIME)
function updateTime() {
    document.getElementById("dateTime").innerText =
        "Date & Time: " + new Date().toLocaleString();
}
setInterval(updateTime, 1000);

// MATH OBJECT
document.getElementById("round").innerText =
    "Round(4.7): " + Math.round(4.7);

document.getElementById("sqrt").innerText =
    "Sqrt(81): " + Math.sqrt(81);

document.getElementById("pow").innerText =
    "2^4: " + Math.pow(2,4);

// THEME TOGGLE - CYCLE THROUGH THREE THEMES
let currentTheme = 0;
function changeTheme() {
    if (currentTheme === 0) {
        document.body.classList.add("red-theme");
        currentTheme = 1;
    } else if (currentTheme === 1) {
        document.body.classList.remove("red-theme");
        document.body.classList.add("gray-theme");
        currentTheme = 2;
    } else {
        document.body.classList.remove("gray-theme");
        currentTheme = 0;
    }
}

// PROFILE IMAGE UPLOAD
document.getElementById("uploadPic").addEventListener("change", function(event) {
    let reader = new FileReader();
    reader.onload = function() {
        document.getElementById("profilePic").src = reader.result;
    }
    reader.readAsDataURL(event.target.files[0]);
});

// CLICKABLE BOX TOGGLE COLOR
const box = document.getElementById("red-theme");
let isColorChanged = false;

box.addEventListener("click", function() {
    if (!isColorChanged) {
        box.style.background = "blue"; // change color
        isColorChanged = true;
    } else {
        box.style.background = "red";  // back to original
        isColorChanged = false;
    }
});