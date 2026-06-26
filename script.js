const input =document.querySelector(".row input")
const button=document.querySelector(".row button")
const list=document.getElementById("list-container")

list.innerHTML='';

button.addEventListener('click',addTask);
input.addEventListener('keydown',(e)=>{
if (e.key==='Enter')addTask();
});


function addTask(){
    if(input.value.trim()=='')return;

    const li=document.createElement('li')
    li.className="taskbox";
   li.textContent=input.value.trim();


const del=document.createElement('span');
del.textContent='\u00d7';
del.className='delete-btn';
li.appendChild(del);
list.appendChild(li);
input.value='';
}

list.addEventListener('click',(e)=>{
    if (e.target.tagName=='LI'){
        e.target.classList.toggle('checked');
    }
    else if(e.target.classList.contains('delete-btn')){
        e.target.parentElement.remove();
    }
});
