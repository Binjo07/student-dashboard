import { state } from "./state.js";
export function sortingAndFiltering(students, {name, alpha, klass, active, gender, page =1, perPage = 10}){
    let processedStudents = [...students]
    if (name){
        processedStudents = processedStudents.filter(student=>student.name.toLowerCase().includes(name))
    }

    if (klass !== 'ALL'){
        processedStudents = processedStudents.filter(student=> student.klass === klass)
    }

    if (alpha === 'A-Z'){
        processedStudents = processedStudents.sort((a,b)=>{
            return a.name.localeCompare(b.name)
        })
    } else if (alpha === 'Z-A'){
        processedStudents = processedStudents.sort((a,b)=>{
            return b.name.localeCompare(a.name)
        })
    }

    if (active === true){
        processedStudents = processedStudents.filter(student=>student.active === true)
    } else if (active === false){
        processedStudents = processedStudents.filter(student=>student.active === false)
    }

    if (gender !== 'ALL'){
        processedStudents = processedStudents.filter(student=>student.gender === gender)
    }

    return processedStudents
    
}

console.log('filterService.js loaded successfully')