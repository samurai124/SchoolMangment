const fName = document.getElementById('first-name');
const lName = document.getElementById('last-name');
const group = document.getElementById('group');
const saveBtn = document.getElementById('save-info');

let students_serialized = JSON.stringify(students)
function saveInfo(){
    students.push({name: fName.value , lname : lName.value , group: group.value})
    let students_serialized = JSON.stringify(students)
    localStorage.setItem('students', students_serialized)
}

saveBtn.addEventListener('click',(e)=>{
    e.preventDefault();
    console.log("test");
    saveInfo()
})
console.log(localStorage.getItem("first_name"))
const test1=localStorage.getItem("array")