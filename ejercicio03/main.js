const http = require("http");
const repo = require("./repository/studentsRepository");

const PORT = 4000;

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    const { method, url } = req;

    // RUTA: GET /students
    if (url === "/students" && method === "GET") {
        res.statusCode = 200;
        res.end(JSON.stringify(repo.getAll()));
    }

    // RUTA: GET /students/:id
    else if (url.startsWith("/students/") && method === "GET") {
        const id = parseInt(url.split("/")[2]);
        const student = repo.getById(id);

        if (student) {
            res.statusCode = 200;
            res.end(JSON.stringify(student));
        } else {
            res.statusCode = 404;
            res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
        }
    }

    // RUTA: POST /students (con validaciones)
    else if (url === "/students" && method === "POST") {
        let body = "";
        req.on("data", chunk => (body += chunk));
        req.on("end", () => {
            try {
                const newStudent = JSON.parse(body);

                // Validación de campos requeridos
                const requiredFields = ["name", "email", "course", "phone"];
                const missingFields = requiredFields.filter(field => !newStudent[field]);

                if (missingFields.length > 0) {
                    res.statusCode = 400;
                    res.end(JSON.stringify({
                        error: "Campos requeridos faltantes",
                        missing: missingFields,
                        message: "Los campos name, email, course y phone son obligatorios"
                    }));
                    return;
                }

                // Validación de email
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(newStudent.email)) {
                    res.statusCode = 400;
                    res.end(JSON.stringify({
                        error: "Email inválido",
                        message: "El correo electrónico no tiene un formato válido"
                    }));
                    return;
                }

                // Validación de teléfono (mínimo 9 dígitos)
                const phoneRegex = /^\+?\d{9,}$/;
                if (!phoneRegex.test(newStudent.phone.replace(/\s/g, ''))) {
                    res.statusCode = 400;
                    res.end(JSON.stringify({
                        error: "Teléfono inválido",
                        message: "El número de teléfono debe tener al menos 9 dígitos"
                    }));
                    return;
                }

                // Asignar valores por defecto para campos opcionales
                newStudent.grade = newStudent.grade || 0;
                newStudent.age = newStudent.age || 0;
                newStudent.subjects = newStudent.subjects || [];
                newStudent.status = newStudent.status || "Activo";
                newStudent.admissionDate = newStudent.admissionDate || new Date().toISOString().split('T')[0];
                newStudent.enrollmentNumber = newStudent.enrollmentNumber || `2025${Date.now()}`;
                newStudent.gpa = newStudent.gpa || 0;
                newStudent.year = newStudent.year || 1;

                const created = repo.create(newStudent);
                res.statusCode = 201;
                res.end(JSON.stringify(created));
            } catch (error) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: "JSON inválido" }));
            }
        });
    }

    // RUTA: PUT /students/:id
    else if (url.startsWith("/students/") && method === "PUT") {
        const id = parseInt(url.split("/")[2]);
        let body = "";
        req.on("data", chunk => (body += chunk));
        req.on("end", () => {
            try {
                const updateData = JSON.parse(body);
                const updated = repo.update(id, updateData);

                if (updated) {
                    res.statusCode = 200;
                    res.end(JSON.stringify(updated));
                } else {
                    res.statusCode = 404;
                    res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
                }
            } catch (error) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: "JSON inválido" }));
            }
        });
    }

    // RUTA: DELETE /students/:id
    else if (url.startsWith("/students/") && method === "DELETE") {
        const id = parseInt(url.split("/")[2]);
        const deleted = repo.remove(id);

        if (deleted) {
            res.statusCode = 200;
            res.end(JSON.stringify(deleted));
        } else {
            res.statusCode = 404;
            res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
        }
    }

    // NUEVA RUTA: POST /ListByStatus
    else if (url === "/ListByStatus" && method === "POST") {
        let body = "";
        req.on("data", chunk => (body += chunk));
        req.on("end", () => {
            try {
                const { status } = JSON.parse(body);

                if (!status) {
                    res.statusCode = 400;
                    res.end(JSON.stringify({
                        error: "Campo requerido",
                        message: "Se requiere el campo 'status' en el cuerpo de la solicitud"
                    }));
                    return;
                }

                const studentsByStatus = repo.getByStatus(status);
                res.statusCode = 200;
                res.end(JSON.stringify({
                    status: status,
                    count: studentsByStatus.length,
                    students: studentsByStatus
                }));
            } catch (error) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: "JSON inválido" }));
            }
        });
    }

    // NUEVA RUTA: POST /ListByGrade
    else if (url === "/ListByGrade" && method === "POST") {
        let body = "";
        req.on("data", chunk => (body += chunk));
        req.on("end", () => {
            try {
                const { grade } = JSON.parse(body);

                if (grade === undefined || grade === null) {
                    res.statusCode = 400;
                    res.end(JSON.stringify({
                        error: "Campo requerido",
                        message: "Se requiere el campo 'grade' en el cuerpo de la solicitud"
                    }));
                    return;
                }

                if (typeof grade !== 'number' || grade < 0 || grade > 20) {
                    res.statusCode = 400;
                    res.end(JSON.stringify({
                        error: "Valor inválido",
                        message: "El campo 'grade' debe ser un número entre 0 y 20"
                    }));
                    return;
                }

                const studentsByGrade = repo.getByGrade(grade);
                res.statusCode = 200;
                res.end(JSON.stringify({
                    minGrade: grade,
                    count: studentsByGrade.length,
                    students: studentsByGrade
                }));
            } catch (error) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: "JSON inválido" }));
            }
        });
    }

    // Ruta no encontrada
    else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: "Ruta no encontrada" }));
    }
});

server.listen(PORT, () => {
    console.log(`API corriendo en http://localhost:${PORT}`);
    console.log(`Endpoints disponibles:`);
    console.log(`  GET    /students`);
    console.log(`  GET    /students/:id`);
    console.log(`  POST   /students`);
    console.log(`  PUT    /students/:id`);
    console.log(`  DELETE /students/:id`);
    console.log(`  POST   /ListByStatus`);
    console.log(`  POST   /ListByGrade`);
});