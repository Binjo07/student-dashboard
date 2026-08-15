import { getStudents } from "./state.js"
import { display } from "./dom.js"
export function studentRenderer(student){

    if(!student){
        return null
    }
    display.innerHTML = ''

    student.forEach(data => {

        const statusText = data.active ? 'Active' : 'Inactive'
        const statusClass = data.active ? 'Active' : 'inactive'
        const toggleText = data.active ? 'Deactivate' : 'Activate'
        let row = `
        <tr>
            <td>${data.id}</td>
            <td>${data.name}</td>
            <td>${data.age}</td>
            <td>${data.klass}</td>
            <td>${data.gender}</td>
            <td>${data.score}</td>
            <td><span class="${statusClass}">${statusText}</span></td>
            <td>
            <button class ="viewBtn" data-id="${data.id}">View</button>
            <button class ="editBtn" data-id="${data.id}">Edit</button>
            <button class ="toggleBtn" data-id = "${data.id}">${toggleText}</button>
            <button class ="deleteBtn" data-id="${data.id}">Delete</button>
            <input type="checkbox" class="rowCheckbox" data-id="${data.id}">
            </td>
        </tr>
            
        `
       display.innerHTML += row
    })


}
