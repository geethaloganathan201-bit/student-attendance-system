let students = [];

function addStudent() {

    const name = document.getElementById("studentName").value;
    const roll = document.getElementById("rollNumber").value;
    const department = document.getElementById("department").value;

    if (name === "" || roll === "" || department === "") {
        alert("Please fill all fields");
        return;
    }

    const student = {
        name: name,
        roll: roll,
        department: department
    };

    students.push(student);

    displayStudents();

    document.getElementById("studentName").value = "";
    document.getElementById("rollNumber").value = "";
    document.getElementById("department").value = "";
}


function displayStudents() {

    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach((student, index) => {

        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.roll}</td>
                <td>${student.department}</td>

                <td>
                    <button onclick="editStudent(${index})">Edit</button>

                    <button onclick="deleteStudent(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });
}


function editStudent(index) {

    const student = students[index];

    const newName = prompt("Enter Student Name", student.name);
    const newRoll = prompt("Enter Roll Number", student.roll);
    const newDepartment = prompt("Enter Department", student.department);

    if (
        newName !== null &&
        newRoll !== null &&
        newDepartment !== null
    ) {

        students[index].name = newName;
        students[index].roll = newRoll;
        students[index].department = newDepartment;

        displayStudents();
    }
}


function deleteStudent(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {

        students.splice(index, 1);

        displayStudents();
    }
}