document.getElementById("submitAttendance").onclick = function() {

    let students = document.querySelectorAll("tbody tr");

    students.forEach(function(row) {

        let selected = row.querySelector(
            'input[type="radio"]:checked'
        );

        if (!selected) {
            alert("Please mark attendance");
        }
    });

    console.log("Attendance submitted");
};


document.getElementById("resetBtn").onclick = function() {

    let buttons = document.querySelectorAll(
        'input[type="radio"]'
    );

    buttons.forEach(function(button) {
        button.checked = false;
    });
};