import { activeStudents, avgScore, highestScore, lowestScore, modalBody, studentModal, totalStudents } from "./dom.js";
import { getStudents } from "./state.js";

export function openStudentModal(studentId){
    const student = getStudents().find(s=>s.id == Number(studentId))
    if (!student) return
    modalBody.innerHTML =`
    <p><b>Name:</b>${student.name}</p>
    <p><b>Age:</b>${student.age}</p>
    <p><b>Gender:</b>${student.gender}</p>
    <p><b>Class:</b>${student.klass}</p>
    <p><b>Score:</b>${student.score}</p>
    <p><b>Status:</b>${student.active ? 'Active' : 'Inactive'}</p>`

    studentModal.classList.remove('hidden')
}

export function openEditModal(studentId){
    const student = getStudents().find(s => s.id === Number(studentId))
    if(!student) return

   
    modalBody.innerHTML = `
        <h3>Edit ${student.name}</h3>

        <label>Name</label>
        <input id="editName" value="${student.name}">

        <label>Age</label>
        <input id="editAge" type="number" value="${student.age}">

        <label>Class</label>
        <select id="editKlass">
            <option ${student.klass === 'JSS1' ? 'selected' : ''}>JSS1</option>
            <option ${student.klass === 'JSS2' ? 'selected' : ''}>JSS2</option>
            <option ${student.klass === 'JSS3' ? 'selected' : ''}>JSS3</option>
            <option ${student.klass === 'SSS1' ? 'selected' : ''}>SSS1</option>
            <option ${student.klass === 'SSS2' ? 'selected' : ''}>SSS2</option>
            <option ${student.klass === 'SSS3' ? 'selected' : ''}>SSS3</option>
        </select>

        <label>Gender</label>
        <select id="editGender">
            <option ${student.gender === 'Male' ? 'selected' : ''}>Male</option>
            <option ${student.gender === 'Female' ? 'selected' : ''}>Female</option>
        </select>

        <label>Score</label>
        <input id="editScore" type="number" value="${student.score}">

        <br><br>
        <button class="saveBtn" data-id="${student.id}">Save</button>
        <button id="cancelBtn">Cancel</button>
    `
    studentModal.classList.remove('hidden')
}
export function closestudentModal(){
    studentModal.classList.add('hidden')
}

export function openDeleteModal(studentId){
    const student = getStudents().find(s=>s.id == Number(studentId))
    if (!student) return
    modalBody.innerHTML = 
    `<h3>Delete Student</h3>
    <p>Are you sure you want to delete student ${student.name}?</p>
    <button class="confirmDeleteBtn" data-id="${student.id}">Yes, Delete</button>
    <button class='cancelBtn'>Cancel</button>`

    studentModal.classList.remove('hidden')
}

export function openBulkDeleteModal(count){
    modalBody.innerHTML = `
    <h3>Delete ${count} Students</h3>
    <p>Are you sure you want to delete ${count} students</p>
    <p>This cannot be undone</p>
    <br>
    <button id='confirmBulkDeleteBtn'>Yes, Delete All</button>
    <button id='cancelBtn'>Cancel</button>`

    studentModal.classList.remove('hidden')
}

export function updateDashboardStats(){
    totalStudents.textContent = getStudents().length
    activeStudents.textContent = getStudents().reduce((acc, curr)=>{
       return acc + (curr.active ? 1 : 0)
    },0)
    const totalScore = getStudents().reduce((acc,curr)=>{
        return acc + (curr.score)
    },0)
    avgScore.textContent = totalScore > 0 ? (totalScore/getStudents().length).toFixed(2) : 0
    const score = getStudents().map(s=>s.score)
    highestScore.textContent = score.length  > 0 ? Math.max(...score) : 0
    lowestScore.textContent = score.length > 0 ? Math.min(...score) : 0
}