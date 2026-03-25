let students = [
    {
        id: 1,
        name: "Juan Pérez",
        grade: 20,
        age: 23,
        email: "juan.perez@ejemplo.com",
        phone: "+51 987654321",
        enrollmentNumber: "2025001",
        course: "Diseño y Desarrollo de Software C24",
        year: 3,
        subjects: ["Algoritmos", "Bases de Datos", "Redes"],
        gpa: 3.8,
        status: "Activo",
        admissionDate: "2022-03-01"
    },
    {
        id: 2,
        name: "María García",
        grade: 18,
        age: 22,
        email: "maria.garcia@ejemplo.com",
        phone: "+51 987123456",
        enrollmentNumber: "2025002",
        course: "Diseño y Desarrollo de Software C24",
        year: 2,
        subjects: ["Algoritmos", "Matemáticas"],
        gpa: 3.5,
        status: "Activo",
        admissionDate: "2023-03-01"
    },
    {
        id: 3,
        name: "Carlos López",
        grade: 14,
        age: 24,
        email: "carlos.lopez@ejemplo.com",
        phone: "+51 987654789",
        enrollmentNumber: "2025003",
        course: "Diseño y Desarrollo de Software C24",
        year: 3,
        subjects: ["Bases de Datos", "Redes"],
        gpa: 2.8,
        status: "Inactivo",
        admissionDate: "2022-03-01"
    }
];

function getAll() {
    return students;
}

function getById(id) {
    return students.find(s => s.id === id);
}

function create(student) {
    const newId = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;
    student.id = newId;
    students.push(student);
    return student;
}

function update(id, updateData) {
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        students[index] = { ...students[index], ...updateData };
        return students[index];
    }
    return null;
}

function remove(id) {
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        return students.splice(index, 1)[0];
    }
    return null;
}

// Nueva función: Listar estudiantes por estado
function getByStatus(status) {
    return students.filter(s => s.status.toLowerCase() === status.toLowerCase());
}

// Nueva función: Listar estudiantes por promedio (grade)
function getByGrade(grade) {
    return students.filter(s => s.grade >= grade);
}

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove,
    getByStatus,
    getByGrade
};