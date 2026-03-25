const http = require("http");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");

const PORT = 3000;

// Registrar helper 'gt' para comparar mayor que
handlebars.registerHelper('gt', function (a, b) {
    return a > b;
});

// Registrar helper 'add' para sumar índices
handlebars.registerHelper('add', function (a, b) {
    return a + b;
});

const server = http.createServer((req, res) => {
    // Ruta principal
    if (req.url === "/") {
        const filePath = path.join(__dirname, "views", "home.hbs");

        fs.readFile(filePath, "utf8", (err, templateData) => {
            if (err) {
                res.statusCode = 500;
                res.end("Error interno del servidor");
                return;
            }

            const template = handlebars.compile(templateData);
            const data = {
                title: "Servidor con Handlebars 🏠",
                welcomeMessage: "Bienvenido al laboratorio de Node.js",
                day: new Date().toLocaleDateString("es-PE"),
                students: ["Ana", "Luis", "Pedro", "María"],
            };

            const html = template(data);
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(html);
        });
    }
    // Ruta about
    else if (req.url === "/about") {
        const filePath = path.join(__dirname, "views", "about.hbs");

        fs.readFile(filePath, "utf8", (err, templateData) => {
            if (err) {
                res.statusCode = 500;
                res.end("Error interno del servidor");
                return;
            }

            const template = handlebars.compile(templateData);
            const data = {
                title: "Acerca de la Clase",
                course: "Desarrollo de Aplicaciones Web Avanzado",
                teacher: "Ing. Ricardo Coello Palomino",
                date: new Date().toLocaleDateString("es-PE"),
                semester: "V Ciclo - 2025"
            };

            const html = template(data);
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(html);
        });
    }
    // Ruta students
    else if (req.url === "/students") {
        const filePath = path.join(__dirname, "views", "students.hbs");

        fs.readFile(filePath, "utf8", (err, templateData) => {
            if (err) {
                res.statusCode = 500;
                res.end("Error interno del servidor");
                return;
            }

            const template = handlebars.compile(templateData);
            const data = {
                title: "Lista de Estudiantes",
                students: [
                    { name: "Ana García", grade: 18 },
                    { name: "Luis Pérez", grade: 14 },
                    { name: "Pedro Rodríguez", grade: 19 },
                    { name: "María López", grade: 12 },
                    { name: "Carlos Mendoza", grade: 16 },
                    { name: "Lucía Fernández", grade: 17 }
                ]
            };

            const html = template(data);
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(html);
        });
    }
    // Ruta no encontrada
    else {
        res.statusCode = 404;
        res.end("<h1>404 - Página no encontrada</h1>");
    }
});

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`  - http://localhost:${PORT}/`);
    console.log(`  - http://localhost:${PORT}/about`);
    console.log(`  - http://localhost:${PORT}/students`);
});