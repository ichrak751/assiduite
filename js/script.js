/* ========================= */
/* HELPER FUNCTIONS */
/* ========================= */

const qs = (selector) => document.querySelector("#" + selector);

/* ========================= */
/* LOGIN FORM VALIDATION */
/* ========================= */

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        // Empêcher le rechargement
        e.preventDefault();

        // INPUTS
        const email = document.getElementById("email");
        const password = document.getElementById("password");

        // MESSAGES
        const emailError =
            document.getElementById("emailError");

        const passwordError =
            document.getElementById("passwordError");

        // SUCCESS
        const successMessage =
            document.getElementById("successMessage");

        // SPINNER
        const spinner =
            document.getElementById("spinner");

        const btnText =
            document.getElementById("btnText");

        // RESET
        email.classList.remove("is-invalid");
        password.classList.remove("is-invalid");

        emailError.innerText = "";
        passwordError.innerText = "";

        let isValid = true;

        // =========================
        // EMAIL VALIDATION
        // =========================

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email.value.match(emailRegex)) {

            email.classList.add("is-invalid");

            emailError.innerText =
                "Adresse email invalide";

            isValid = false;
        }

        // =========================
        // PASSWORD VALIDATION
        // =========================

        if (password.value.trim() === "") {

            password.classList.add("is-invalid");

            passwordError.innerText =
                "Le mot de passe est obligatoire";

            isValid = false;
        }

        // =========================
        // SI FORMULAIRE VALIDE
        // =========================

        if (isValid) {

            // Afficher spinner
            spinner.classList.remove("d-none");

            btnText.innerText = "Connexion...";

            // Simulation serveur
            setTimeout(() => {

                // Cacher spinner
                spinner.classList.add("d-none");

                btnText.innerText = "Se connecter";

                // Message succès
                successMessage.classList.remove("d-none");

                // Reset formulaire
                loginForm.reset();

                // Cacher message après 5 sec
                setTimeout(() => {

                    successMessage.classList.add("d-none");

                }, 5000);

            }, 2000);
        }

    });

}
/* ========================= */
/* REGISTER FORM VALIDATION */
/* ========================= */

const registerForm =
    document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (e) {

        e.preventDefault();

        // INPUTS
        const name =
            document.getElementById("name");

        const email =
            document.getElementById("registerEmail");

        const password =
            document.getElementById("registerPassword");

        const confirmPassword =
            document.getElementById("confirmPassword");

        // ERRORS
        const nameError =
            document.getElementById("nameError");

        const emailError =
            document.getElementById("registerEmailError");

        const passwordError =
            document.getElementById("registerPasswordError");

        const confirmPasswordError =
            document.getElementById("confirmPasswordError");

        // SUCCESS
        const success =
            document.getElementById("registerSuccess");

        // SPINNER
        const spinner =
            document.getElementById("registerSpinner");

        const btnText =
            document.getElementById("registerBtnText");

        // RESET
        const inputs = [
            name,
            email,
            password,
            confirmPassword
        ];

        inputs.forEach(input => {

            input.classList.remove("is-invalid");

        });

        nameError.innerText = "";
        emailError.innerText = "";
        passwordError.innerText = "";
        confirmPasswordError.innerText = "";

        let isValid = true;

        // =========================
        // NAME VALIDATION
        // =========================

        if (name.value.trim().length < 3) {

            name.classList.add("is-invalid");

            nameError.innerText =
                "Le nom doit contenir au moins 3 caractères";

            isValid = false;
        }

        // =========================
        // EMAIL VALIDATION
        // =========================

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email.value.match(emailRegex)) {

            email.classList.add("is-invalid");

            emailError.innerText =
                "Adresse email invalide";

            isValid = false;
        }

        // =========================
        // PASSWORD VALIDATION
        // =========================

        const passwordRegex =
            /^(?=.*[A-Z])(?=.*\d).{8,}$/;

        if (!password.value.match(passwordRegex)) {

            password.classList.add("is-invalid");

            passwordError.innerText =
                "Mot de passe faible";

            isValid = false;
        }

        // =========================
        // CONFIRM PASSWORD
        // =========================

        if (confirmPassword.value !== password.value) {

            confirmPassword.classList.add("is-invalid");

            confirmPasswordError.innerText =
                "Les mots de passe ne correspondent pas";

            isValid = false;
        }

        // =========================
        // SUCCESS
        // =========================

        if (isValid) {

            spinner.classList.remove("d-none");

            btnText.innerText = "Inscription...";

            setTimeout(() => {

                spinner.classList.add("d-none");

                btnText.innerText = "S'inscrire";

                success.classList.remove("d-none");

                registerForm.reset();

                setTimeout(() => {

                    success.classList.add("d-none");

                }, 5000);

            }, 2000);

        }

    });

}
/* ========================= */
/* DASHBOARD FAKE DATA */
/* ========================= */

const formationsContainer =
    document.getElementById("formationsContainer");

const historyTable =
    document.getElementById("historyTable");

/* FAKE DATA */

const dashboardFormations = [

    {
        title: "JavaScript Avancé",
        progress: 90,
        sessions: 12
    },

    {
        title: "Bootstrap 5",
        progress: 75,
        sessions: 8
    },

    {
        title: "HTML CSS",
        progress: 95,
        sessions: 15
    }

];

/* ========================= */
/* LOAD FORMATIONS */
/* ========================= */

if (formationsContainer) {

    // COUNTS
    document.getElementById("formationsCount")
        .innerText = dashboardFormations.length;

    let totalSessions = 0;

    dashboardFormations.forEach((formation) => {

        totalSessions += formation.sessions;

        formationsContainer.innerHTML += `

            <div class="col-md-4">

                <div class="card border-0 shadow h-100">

                    <div class="card-body">

                        <h5>
                            ${formation.title}
                        </h5>

                        <p>
                            ${formation.sessions} sessions
                        </p>

                        <!-- PROGRESS -->
                        <div class="progress mb-2">

                            <div class="progress-bar"
                                style="width:${formation.progress}%">

                            </div>

                        </div>

                        <small>
                            ${formation.progress}% terminé
                        </small>

                    </div>

                </div>

            </div>

        `;
    });

    // TOTAL SESSIONS
    document.getElementById("sessionsCount")
        .innerText = totalSessions;
}

/* ========================= */
/* HISTORY TABLE */
/* ========================= */

const history = [

    {
        date: "10/05/2026",
        formation: "JavaScript",
        status: "Présent"
    },

    {
        date: "09/05/2026",
        formation: "Bootstrap",
        status: "Retard"
    },

    {
        date: "08/05/2026",
        formation: "HTML CSS",
        status: "Absent"
    }

];

if (historyTable) {

    history.forEach((item) => {

        let badgeClass = "";

        // BADGE COLORS
        if (item.status === "Présent") {

            badgeClass = "bg-success";

        } else if (item.status === "Absent") {

            badgeClass = "bg-danger";

        } else {

            badgeClass = "bg-warning";
        }

        historyTable.innerHTML += `

            <tr>

                <td>
                    ${item.date}
                </td>

                <td>
                    ${item.formation}
                </td>

                <td>

                    <span class="badge ${badgeClass}">
                        ${item.status}
                    </span>

                </td>

            </tr>

        `;
    });

}
/* ========================= */
/* HISTORY PAGE */
/* ========================= */

const historyBody =
    document.getElementById("historyBody");

const searchInput =
    document.getElementById("searchInput");

const statusFilter =
    document.getElementById("statusFilter");

/* FAKE DATA */

const attendanceHistory = [

    {
        date: "10/05/2026",
        formation: "JavaScript",
        hour: "09:00",
        status: "Présent"
    },

    {
        date: "09/05/2026",
        formation: "Bootstrap",
        hour: "10:00",
        status: "Retard"
    },

    {
        date: "08/05/2026",
        formation: "HTML CSS",
        hour: "14:00",
        status: "Absent"
    },

    {
        date: "07/05/2026",
        formation: "React",
        hour: "08:30",
        status: "Présent"
    }

];

/* ========================= */
/* DISPLAY TABLE */
/* ========================= */

function displayHistory(data) {

    // RESET
    historyBody.innerHTML = "";

    data.forEach((item) => {

        let badge = "";

        // BADGE COLORS
        if (item.status === "Présent") {

            badge = "bg-success";

        } else if (item.status === "Absent") {

            badge = "bg-danger";

        } else {

            badge = "bg-warning";
        }

        historyBody.innerHTML += `

            <tr>

                <td>
                    ${item.date}
                </td>

                <td>
                    ${item.formation}
                </td>

                <td>
                    ${item.hour}
                </td>

                <td>

                    <span class="badge ${badge}">
                        ${item.status}
                    </span>

                </td>

            </tr>

        `;
    });

}

/* FIRST DISPLAY */

if (historyBody) {

    displayHistory(attendanceHistory);

}

/* ========================= */
/* SEARCH FILTER */
/* ========================= */

if (searchInput) {

    searchInput.addEventListener("keyup", filterData);

}

if (statusFilter) {

    statusFilter.addEventListener("change", filterData);

}

/* ========================= */
/* FILTER FUNCTION */
/* ========================= */

function filterData() {

    const search =
        searchInput.value.toLowerCase();

    const status =
        statusFilter.value;

    const filtered =
        attendanceHistory.filter((item) => {

            const matchSearch =
                item.formation
                .toLowerCase()
                .includes(search);

            const matchStatus =
                status === "" ||
                item.status === status;

            return matchSearch && matchStatus;

        });

    displayHistory(filtered);

}
/* ========================= */
/* PROFILE PAGE */
/* ========================= */

const avatarInput =
    document.getElementById("avatarInput");

const avatarPreview =
    document.getElementById("avatarPreview");

/* ========================= */
/* IMAGE PREVIEW */
/* ========================= */

if (avatarInput) {

    avatarInput.addEventListener("change", function () {

        const file = this.files[0];

        if (file) {

            const reader = new FileReader();

            reader.addEventListener("load", function () {

                avatarPreview.src = reader.result;

            });

            reader.readAsDataURL(file);

        }

    });

}

/* ========================= */
/* PROFILE FORM */
/* ========================= */

const profileForm =
    document.getElementById("profileForm");

if (profileForm) {

    profileForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const success =
            document.getElementById("profileSuccess");

        success.classList.remove("d-none");

        setTimeout(() => {

            success.classList.add("d-none");

        }, 5000);

    });

}
/* ========================= */
/* TRAINER DASHBOARD */
/* ========================= */

const trainerTable =
    document.getElementById("trainerTable");

/* FAKE DATA */

const trainerSessions = [

    {
        formation: "JavaScript",
        date: "12/05/2026",
        salle: "Salle A",
        students: 25
    },

    {
        formation: "Bootstrap",
        date: "13/05/2026",
        salle: "Salle B",
        students: 18
    },

    {
        formation: "React JS",
        date: "14/05/2026",
        salle: "Salle C",
        students: 30
    }

];

/* ========================= */
/* DISPLAY TABLE */
/* ========================= */

if (trainerTable) {

    // STATS
    document.getElementById("trainerSessions")
        .innerText = trainerSessions.length;

    let totalStudents = 0;

    trainerSessions.forEach((session) => {

        totalStudents += session.students;

        trainerTable.innerHTML += `

            <tr>

                <td>
                    ${session.formation}
                </td>

                <td>
                    ${session.date}
                </td>

                <td>
                    ${session.salle}
                </td>

                <td>
                    ${session.students}
                </td>

                <td>

                    <a href="attendance.html"
                        class="btn btn-primary btn-sm">

                        Pointer

                    </a>

                </td>

            </tr>

        `;
    });

    // TOTAL STUDENTS
    document.getElementById("trainerStudents")
        .innerText = totalStudents;

}
/* ========================= */
/* ATTENDANCE PAGE */
/* ========================= */

const attendanceTable =
    document.getElementById("attendanceTable");

const saveBtn =
    document.getElementById("saveAttendance");

const successMsg =
    document.getElementById("attendanceSuccess");

/* FAKE DATA */

const students = [

    {
        name: "Ali Ben Ali",
        email: "ali@email.com"
    },

    {
        name: "Sara Trabelsi",
        email: "sara@email.com"
    },

    {
        name: "Mohamed Ali",
        email: "mohamed@email.com"
    }

];

/* ========================= */
/* LOAD TABLE */
/* ========================= */

if (attendanceTable) {

    students.forEach((student, index) => {

        attendanceTable.innerHTML += `

            <tr>

                <td>
                    ${student.name}
                </td>

                <td>
                    ${student.email}
                </td>

                <td>

                    <select class="form-select status-select">

                        <option value="Présent">
                            Présent
                        </option>

                        <option value="Absent">
                            Absent
                        </option>

                        <option value="Retard">
                            Retard
                        </option>

                    </select>

                </td>

                <td>

                    <input type="text"
                        class="form-control comment-input"
                        placeholder="Commentaire">

                </td>

            </tr>

        `;
    });

}

/* ========================= */
/* SAVE ATTENDANCE */
/* ========================= */

if (saveBtn) {

    saveBtn.addEventListener("click", () => {

        successMsg.classList.remove("d-none");

        setTimeout(() => {

            successMsg.classList.add("d-none");

        }, 4000);

    });

}
/* ========================= */
/* ADMIN DASHBOARD */
/* ========================= */

const activityTable =
    document.getElementById("activityTable");

if (activityTable) {

    // FAKE STATS
    document.getElementById("usersCount").innerText = 120;
    document.getElementById("formationsCount").innerText = 8;
    document.getElementById("sessionsCount").innerText = 24;
    document.getElementById("presenceCount").innerText = 340;

    // FAKE ACTIVITIES
    const activities = [

        {
            action: "Création formation",
            user: "Admin",
            date: "10/05/2026"
        },

        {
            action: "Ajout utilisateur",
            user: "Admin",
            date: "09/05/2026"
        },

        {
            action: "Modification session",
            user: "Formateur",
            date: "08/05/2026"
        }

    ];

    activities.forEach(a => {

        activityTable.innerHTML += `

            <tr>

                <td>${a.action}</td>

                <td>${a.user}</td>

                <td>${a.date}</td>

            </tr>

        `;
    });

}
let users = [
    { name: "Admin", email: "admin@mail.com", role: "Admin" },
    { name: "Formateur", email: "form@mail.com", role: "Formateur" },
    { name: "Ahmed", email: "ahmed@mail.com", role: "Apprenant" }
];

function renderUsers() {

    const usersTable = qs("usersTable");
    if (!usersTable) return;

    usersTable.innerHTML = "";

    users.forEach((u, i) => {

        usersTable.innerHTML += `
            <tr>
                <td>${u.name}</td>
                <td>${u.email}</td>
                <td>${u.role}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editUser(${i})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteUser(${i})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function addUser() {

    const name = prompt("Nom ?");
    const email = prompt("Email ?");
    const role = prompt("Role ?");

    if (!name || !email || !role) return;

    users.push({ name, email, role });
    renderUsers();
}

function deleteUser(i) {
    users.splice(i, 1);
    renderUsers();
}

function editUser(i) {

    const name = prompt("Nom", users[i].name);
    const email = prompt("Email", users[i].email);
    const role = prompt("Role", users[i].role);

    users[i] = { name, email, role };

    renderUsers();
}

// Initialiser le tableau au chargement
setTimeout(() => renderUsers(), 100);

/* ========================= */
/* FORMATIONS CRUD PAGE */
/* ========================= */

const formationsList = qs("formationsList");

let formations = [
    { title: "HTML CSS", desc: "Base web" },
    { title: "JavaScript", desc: "Frontend logic" }
];

function renderFormations() {

    if (!formationsList) return;

    formationsList.innerHTML = "";

    formations.forEach((f, i) => {

        formationsList.innerHTML += `
        <div class="col-md-4">
            <div class="card shadow p-3">
                <h5>${f.title}</h5>
                <p>${f.desc}</p>

                <button class="btn btn-warning btn-sm" onclick="editFormation(${i})">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteFormation(${i})">Delete</button>
            </div>
        </div>
        `;
    });
}

function addFormation() {

    const title = prompt("Titre ?");
    const desc = prompt("Description ?");

    if (!title || !desc) return;

    formations.push({ title, desc });
    renderFormations();
}

function deleteFormation(i) {
    formations.splice(i, 1);
    renderFormations();
}

function editFormation(i) {

    const title = prompt("Titre", formations[i].title);
    const desc = prompt("Description", formations[i].desc);

    formations[i] = { title, desc };

    renderFormations();
}

if (formationsList) renderFormations();