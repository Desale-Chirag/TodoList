const todolist = [];
const local = JSON.parse(localStorage.getItem('list')) || [];
for(let i = 0 ; i < local.length ; i++){
    todolist.push(local[i]);
}
renderTodo();
function saveTodo(){
    localStorage.setItem('list',JSON.stringify(todolist));
}
function addTodo(){
    const inputElement = document.querySelector('.js-text-input');
    const dateElement = document.querySelector('.js-date-input');
    let names = inputElement.value;
    let dates = dateElement.value;
    todolist.push({ 
        name : names,
        date : dates
    });
    renderTodo();
    saveTodo();
    console.log(todolist);
    inputElement.value = '';
    dateElement.value = '';

}
function renderTodo(){
    let TodolistHTML = '';
    todolist.forEach(function(todoObj,index){
        let name = todoObj.name;
        let date = todoObj.date;
        const HTML=`
        <div class="css-todo-name">${name}</div>
        <div class="css-todo-date">${date}</div>
        <button class="css-todo-btn"onclick="
        todolist.splice(${index},1);
        renderTodo();
        saveTodo();
        ">Delete</button>
        `;
        TodolistHTML = TodolistHTML + HTML;
    })
    let show = document.querySelector('.js-div');
    show.innerHTML = TodolistHTML;
}