import { save, state } from "./state.js";
import { studentRenderer } from "./renderer.js";
import { age, klass, name, gender, score, display } from "./dom.js";
import {  getStudents, getId} from "./state.js";




function getNextId(){
    state.lastId = state.lastId + 1
    save()
    return state.lastId
}
export function addStudents(){
    const nameInput = name.value.toUpperCase()
    const klassInput = klass.value
    const ageInput = Number(age.value)
    const scoreInput = Number(score.value)
    const genderInput = gender.value
    if (!nameInput || !scoreInput ||!ageInput || scoreInput > 100 ){
        alert('Fill all fields with the correct value')
        return null
    }
    display.innerHTML = ''
    const newStudent = ({
        id : getNextId(),
        name: nameInput,
        klass: klassInput,
        age: ageInput,
        gender: genderInput,
        score: scoreInput,
        active: true 
    })

    return newStudent
                

}
console.log('mapper.js loaded successfully')
