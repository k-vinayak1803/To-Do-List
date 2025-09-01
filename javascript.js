let icon = document.getElementById("icon")
let input = document.getElementById("input")
let list = document.getElementById("list")

icon.addEventListener("click",()=>{
    input.disabled=false;
    input.style.display="block";
    input.focus();
    icon.style.display="none"
    input.style.color="black";
})

input.addEventListener("keydown",(e)=>{

    
    if (e.key === "Enter" && input.value.trim() !== "")
        {
            const taskText = input.value.trim();
            
            const task = document.createElement("li");
            task.classList.add("list-item");  // Assign class:List-item to li tag
            
            task.textContent =taskText ;  //Assign text
            
            list.appendChild(task); 

            input.disabled=true;
            input.value = "";    
            icon.style.display ="block"  //Reappear Add Icon
            input.style.color="transparent";
        }
        else if (e.key === "Enter" && input.value.trim() === "")
            {
                icon.style.display = "block" 
            }
})  

list.addEventListener("click", (e) => {
    if (e.target && e.target.matches(".list-item")) 
        //(e.target.classList.contains("list-item"))
        {
        e.target.remove();     // Removes the clicked <li>
    }
});



