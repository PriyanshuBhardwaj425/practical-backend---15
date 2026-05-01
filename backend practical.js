const express = require('express');
const app = express();
const port = 3000;
app.use(express.json())
let students = [
    { id: 1, name: "Aman", course: "MERN", age: 21 },
    { id: 2, name: "Riya", course: "Data Science", age: 22 },
    { id: 3, name: "Karan", course: "Devops", age: 23 },
    { id: 4, name: "Sneha", course: "UI/UX", age: 20 },
];
function findStudent(id) {
    return students.find(student => student.id === id);
}
app.get('/students', (req, res) => {
    res.status(200).json(students);
});
app.get('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    
  if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid ID format" });
    }
    
 const student = findStudent(id);
    
    if (!student) {
        return res.status(404).json({ error: "Student not found" });
    }
    
 const { name, course, age } = req.body;
 if (!name && !course && age === undefined) {
        return res.status(400).json({ error: "At least one field is required" });
    }
    
    students[studentIndex] = {
        id: id,
        name: name || students[studentIndex].name,
        course: course || students[studentIndex].course,
        age: age !== undefined ? age : students[studentIndex].age
    };
    
    res.status(200).json(students[studentIndex]);
});

app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid ID format" });
    }
    
    const studentIndex = students.findIndex(s => s.id === id);
    
    if (studentIndex === -1) {
        return res.status(404).json({ error: "Student not found" });
    }
    
    const deletedStudent = students.splice(studentIndex, 1)[0];
    res.status(200).json({ message: "Student deleted successfully", student: deletedStudent });
});
app.listen(PORT, () => {
    console.log(`Server running on http://localhost3001:${PORT}`);
});
    

    