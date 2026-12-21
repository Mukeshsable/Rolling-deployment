const API_URL = "/api/students";

const form = document.getElementById("student-form");
const studentList = document.getElementById("student-list");
const message = document.getElementById("message");

async function loadStudents() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Failed to load students");

        const students = await response.json();
        studentList.replaceChildren();

        students.forEach(student => {
            const li = document.createElement("li");
            li.textContent = `${student.name} - ${student.email}`;

            const button = document.createElement("button");
            button.textContent = "Delete";
            button.onclick = () => deleteStudent(student.id);

            li.appendChild(button);
            studentList.appendChild(li);
        });
    } catch (error) {
        message.textContent = error.message;
    }
}

form.addEventListener("submit", async event => {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email })
        });

        const result = await response.json();

        if (!response.ok) throw new Error(result.error);

        form.reset();
        message.textContent = "Student added successfully!";
        loadStudents();
    } catch (error) {
        message.textContent = error.message;
    }
});

async function deleteStudent(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (response.ok) {
        message.textContent = "Student deleted!";
        loadStudents();
    }
}

loadStudents();
