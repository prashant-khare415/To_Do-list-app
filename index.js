var inputBox = document.getElementById("input-box");
var listContainer = document.getElementById("list-container");

function addTask() {
    if (inputBox.value == "") {
        alert("Please write something!");
    } 
    else {
        var li = document.createElement("li");
        
        li.innerHTML = '<span class="circle"></span>' + 
                       '<span class="task-text">' + inputBox.value + '</span>' + 
                       '<span class="delete-btn">&times;</span>';

        listContainer.appendChild(li);
    }
    
    inputBox.value = ""; 
    saveData();
}

listContainer.onclick = function(e) {
    if (e.target.className == "delete-btn") {
        e.target.parentElement.remove(); 
        saveData();
    }
    else {
        var li = e.target;
        if (li.tagName != "LI") {
            li = li.parentElement;
        }
        
        if (li.className == "checked") {
            li.className = "";
        } else {
            li.className = "checked";
        }
        saveData();
    }
};

function saveData() {
    localStorage.setItem("myTodoList", listContainer.innerHTML);
}

function showTask() {
    var savedData = localStorage.getItem("myTodoList");
    if (savedData) {
        listContainer.innerHTML = savedData;
    }
}

showTask();