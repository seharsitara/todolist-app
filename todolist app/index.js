const input=document.getElementById('inputbox');
const button=document.getElementById('btn');
const listContainer=document.getElementById('list-container');

function addList(){
    if(input.value===''){
        alert('Please write something');

    }
    else{
    let li=document.createElement('li');
    li.innerHTML=input.value;
    listContainer.appendChild(li);
    let span=document.createElement('span');
    span.innerHTML="\u00d7";
    li.appendChild(span);
    }


}

button.addEventListener('click',function(e){
    
  addList();
  input.value='';
  saveData();
})
listContainer.addEventListener('click',function(e){
     if(e.target.tagName =='LI'){
        e.target.classList.toggle("checked");
        saveData();
     }
     else if(e.target.tagName =='SPAN'){
        e.target.parentElement.remove();
        saveData();
     }
},false);

function saveData(){
    localStorage.setItem('data',listContainer.innerHTML)
}

function showData(){
    let data=localStorage.getItem('data');
    if(data){
        listContainer.innerHTML=data;    }

    
}



showData();
