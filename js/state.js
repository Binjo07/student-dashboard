export const state = {
    students : [],
    lastId : 0
}
const STORAGE_KEY = 'students'
export const ID_KEY = 'id'




const loadId = localStorage.getItem(ID_KEY)
if (loadId){
    state.lastId = JSON.parse(loadId)
}

export function getId(){
    return state.lastId
}


const loadStudents = localStorage.getItem(STORAGE_KEY)
if (loadStudents){
    state.students = JSON.parse(loadStudents)
}





export function getStudents (){
    return state.students
}


export function save(){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.students))
    localStorage.setItem(ID_KEY, JSON.stringify(state.lastId))
}
export function addStudentToStore(newStudent){
    state.students.push(newStudent)
    save()
}

export function updateStudentInStore(id, updatedData){
    const index = state.students.findIndex(s=>s.id === Number(id))
    state.students[index] = updatedData
    save()
}

export function deleteStudentFromStore(id){
    state.students = state.students.filter(s=>s.id !== Number(id))
    save()
}

export function deleteManyStudentsFromStore(idsArray){
    const idsAsNumbers = idsArray.map(Number) 
    state.students = state.students.filter(student => !idsAsNumbers.includes(student.id))
    save()
}

export function toggleStudentStatus(id){
    const student = state.students.find(s=>s.id===Number(id))
    if (student){
        student.active = !student.active
        save()
    }
}