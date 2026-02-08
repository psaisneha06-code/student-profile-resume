function addStudent() {
    let student = {
        name: document.getElementById("name").value,
        roll: document.getElementById("roll").value,
        branch: document.getElementById("branch").value,
        year: document.getElementById("year").value,
        skills: document.getElementById("skills").value,
        email: document.getElementById("email").value
    };

    let students = JSON.parse(localStorage.getItem("students")) || [];

    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    alert("Student Added Successfully!");
}

function showAllStudents() {
    let students = JSON.parse(localStorage.getItem("students")) || [];

    if (students.length === 0) {
        document.getElementById("output").innerHTML = "<p>No student data found.</p>";
        return;
    }

    let outputHTML = "<h2>All Students</h2>";

    students.forEach((s, index) => {
        outputHTML += `
            <div style="border:1px solid gray; padding:10px; margin:10px;">
                <h3>Student ${index + 1}</h3>
                <p><b>Name:</b> ${s.name}</p>
                <p><b>Roll No:</b> ${s.roll}</p>
                <p><b>Branch:</b> ${s.branch}</p>
                <p><b>Year:</b> ${s.year}</p>
                <p><b>Skills:</b> ${s.skills}</p>
                <p><b>Email:</b> ${s.email}</p>
            </div>
        `;
    });

    document.getElementById("output").innerHTML = outputHTML;
}

function clearAllStudents() {
    localStorage.removeItem("students");
    alert("All Student Data Cleared!");
}
function clearAllStudents() {
    localStorage.removeItem("students");
    document.getElementById("output").innerHTML = "<p>All students cleared!</p>";
    alert("All Students Cleared Successfully!");
}