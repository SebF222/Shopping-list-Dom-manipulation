const form = document.getElementById('Form')
const shoppinglist = document.getElementById('shopping-list')
const itemInput = document.getElementById('item-input')
const addBtn = document.getElementById('add-btn')
const clearBtn = document.getElementById('clear-btn')
const totalCount = document.getElementById('total-count')
const completedCount = document.getElementById('completed-count')
const remainingCount = document.getElementById('remaining-count')
const remove = document.getElementById('remove-prev-btn')

let list = {
    items:[]
};

function addedItem(e) {
    e.preventDefault()
    let input = document.getElementById("item-input")
    let item = input.value;


    
    if (item == ""){
        console.log("add an item")
    }
    else{
        list.items.push({ name: item, completed: false}) 
        console.log(item)
        console.log("added an item to shoppingList")
        console.log(list)

        displayItems()
        input.value = ""
    }
   
};

addBtn.addEventListener('click',(e)=> addedItem(e))

function displayItems() {
    shoppinglist.innerHTML = ''

    list.items.forEach((item, index) =>{
        let li = document.createElement('li')
        li.textContent = item.name

        if (item.completed) {
            li.style.textDecoration = 'line-through'
            li.style.color = 'gray'
        }

        let completeBtn = document.createElement('button')
        completeBtn.textContent = item.completed ? 'Not Complete' : 'Completed'
        completeBtn.onclick = () => toggleComplete(index)
        
        li.appendChild(completeBtn)
        shoppinglist.appendChild(li)
    })

    updateStats()
}

function toggleComplete(index) {
    list.items[index].completed = !list.items[index].completed
    displayItems()
    
}

function removeItem(index) {

    if (index !== -1) {
        list.items.splice(index, 1)
        console.log(list)
    } else {
        console.log("item not found")
    }
    displayItems()

};

remove.addEventListener('click',(e)=> removeItem(e))



function clearitem(e){
    e.preventDefault()
    
    if (list.items.length === 0){
        console.log("list is empty")
    }else {
    list.items = []
    displayItems()
    console.log("items deleted")
    console.log(list)
    }
}
clearBtn.addEventListener('click',(e)=> clearitem(e))



function updateStats() {
    let total = list.items.length
    let completed = list.items.filter(item => item.completed).length
    let remaining = total - completed 

    totalCount.textContent = total 
    completedCount.textContent = completed
    remainingCount.textContent = remaining

}
