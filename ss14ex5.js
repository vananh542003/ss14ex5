
let students = [];


function addStudent(name, age, id) {
    const student = {
        name: name,
        age: age,
        id: id
    };
    students.push(student);
    console.log(" Đã thêm sinh viên:", student);
}


function showStudents() {
    console.log(" Danh sách sinh viên:"); 
    if (students.length === 0) {
        console.log("Chưa có sinh viên nào hết bé ơi 😢");
        return;
    }
    
    students.forEach((sv, index) => {
        console.log(`${index + 1}. Tên: ${sv.name}, Tuổi: ${sv.age}, ID: ${sv.id}`);
    });
}

function deleteStudent(id) {
    const index = students.findIndex(sv => sv.id === id);

    if (index === -1) {
        console.log(" Không tìm thấy sinh viên có ID:", id);
        return;
    }

    const removed = students.splice(index, 1);
    console.log("🗑️ Đã xóa sinh viên:", removed[0]);
}
