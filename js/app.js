import { addStudents } from "./mapper.js";
import { addBtn, age, alphaFilter, closeModalBtn, gender, genderfilter, klass, klassFilter, name, nameFilter, next, prev, score, statusFilter, studentModal } from "./dom.js";
import { getStudents,  addStudentToStore, updateStudentInStore, deleteStudentFromStore, deleteManyStudentsFromStore, toggleStudentStatus } from "./state.js";
import {  studentRenderer } from "./renderer.js";
import { sortingAndFiltering } from "./filterService.js";
import { closestudentModal, openBulkDeleteModal, openDeleteModal, openEditModal, openStudentModal, updateDashboardStats } from "./utils.js";

 let currentPage = 1
 function getPage(array){
    const perPage = 10
    const start = (currentPage - 1) * perPage
    const end = start + perPage
    const totalPages  = Math.ceil(array.length/perPage)
    return {
        students: array.slice(start, end),
        totalPages
    }
}

function handleAddStudent(){
    const newStudent = addStudents()
    addStudentToStore(newStudent)
    currentPage = 1
    applyfilters()
    name.value = '';
    age.value = '';
    score.value = ''
    
}
function applyfilters(){
    const filters ={
        name: nameFilter.value,
        active: statusFilter.value,
        gender: genderfilter.value,
        alpha: alphaFilter.value,
        klass: klassFilter.value
    }

    const processedStudents = sortingAndFiltering(getStudents(), filters)
    const {students, totalPages} = getPage(processedStudents)
    studentRenderer(students)
    next.disabled = currentPage >= totalPages
    prev.disabled = currentPage <= 1
}

function updateSelectedCount(){
    const count = document.querySelectorAll('.rowCheckbox:checked').length
    const counterSpan = document.getElementById('selectedCount')
    const selectAllBox = document.getElementById('selectAllCheckbox')
    
    if(counterSpan) counterSpan.textContent = count
    if(selectAllBox){
        const total = document.querySelectorAll('.rowCheckbox').length
        selectAllBox.checked = count === total && total > 0
    }
}

addBtn.addEventListener('click', handleAddStudent)
document.addEventListener('DOMContentLoaded', ()=>{
  applyfilters()
  updateSelectedCount()
  updateDashboardStats()

})
next.addEventListener('click', ()=>{
  
    const filters ={
        name: nameFilter.value,
        active: statusFilter.value,
        gender: genderfilter.value,
        alpha: alphaFilter.value,
        klass: klassFilter.value
    }
    const processedStudents = sortingAndFiltering(getStudents(), filters)
    const totalPages = Math.ceil(processedStudents.length / 10)

    if (currentPage < totalPages){
        currentPage = currentPage + 1
        applyfilters()
    }
})

prev.addEventListener('click', ()=>{
    if (currentPage > 1){
            currentPage = currentPage - 1
    applyfilters()

    }

})
closeModalBtn.addEventListener('click', closestudentModal)
studentModal.addEventListener('click', (e) =>{
    if (e.target === studentModal){
        closestudentModal()
    }
})
document.addEventListener('keydown', (e)=>{
    if (e.key === 'Escape'){
        closestudentModal()
    }
})

document.addEventListener('click', (e) =>{
    if (e.target.classList.contains('viewBtn')){
        const id = e.target.dataset.id
        console.log('View Clicked:',id)
        openStudentModal(id)
    }

    if (e.target.classList.contains('editBtn')){
        const id = e.target.dataset.id
        openEditModal(id)
    }

    if(e.target.classList.contains('saveBtn')){
        const id = e.target.dataset.id
        const newName = document.getElementById('editName').value
         const newAge = document.getElementById('editAge').value
         const newKlass = document.getElementById('editKlass').value
         const newGender = document.getElementById('editGender').value
          const newScore = document.getElementById('editScore').value

         const oldStudent = getStudents().find(s=>s.id===Number(id))
         const updatedStudent = {
            id: Number(id),
            name: newName,
            age: Number(newAge),
            klass: newKlass,
            gender: newGender,
            score: Number(newScore),
            active: oldStudent.active
         }
         updateStudentInStore(id, updatedStudent)
         applyfilters()
         closestudentModal()

    }

    if (e.target.classList.contains('deleteBtn')){
        const id = e.target.dataset.id
        openDeleteModal(id)
    }
    if (e.target.classList.contains('confirmDeleteBtn')){
        const id = Number(e.target.dataset.id)
        deleteStudentFromStore(id)
        applyfilters()
        closestudentModal()
    }
    if (e.target.classList.contains('cancelBtn')){
        const id = e.target.dataset.id
        closestudentModal()
    }

if (e.target.id === 'bulkDeleteBtn'){
    const selectedBoxes = document.querySelectorAll('.rowCheckbox:checked')
    const idsToDelete = Array.from(selectedBoxes).map(cb => Number(cb.dataset.id))
    if (idsToDelete.length === 0){
        return alert('Please select at least 1 student')
    }
    window.idsToDeleteTemp = idsToDelete
    openBulkDeleteModal(idsToDelete.length)
}

if(e.target.id === 'confirmBulkDeleteBtn'){
    deleteManyStudentsFromStore(window.idsToDeleteTemp)
    currentPage = 1
    applyfilters()
    closestudentModal()
    updateSelectedCount()
    updateDashboardStats()
}
if (e.target.classList.contains('toggleBtn')){
    const id = e.target.dataset.id
    toggleStudentStatus(id)
    applyfilters()
    updateSelectedCount()
    updateDashboardStats()
}
})
document.addEventListener('change', (e) =>{
    console.log(e.target.className, e.target.id)
    if (e.target.id === 'selectAllCheckbox'){
        const isChecked = e.target.checked
         console.log(isChecked)
        document.querySelectorAll('.rowCheckbox').forEach(cb=>cb.checked = isChecked)
        updateSelectedCount()
        updateDashboardStats()
    }
    if (e.target.classList.contains('rowCheckbox')){
        updateSelectedCount()
        updateDashboardStats()
    }
})
nameFilter.addEventListener('input', ()=>{currentPage = 1; applyfilters()})
alphaFilter.addEventListener('change', ()=>{currentPage = 1; applyfilters()})
genderfilter.addEventListener('change', ()=>{currentPage = 1; applyfilters()})
klassFilter.addEventListener('change', ()=>{currentPage = 1; applyfilters()})
statusFilter.addEventListener('change', ()=>{currentPage = 1; applyfilters()})

console.log('app.js successfully loaded')

