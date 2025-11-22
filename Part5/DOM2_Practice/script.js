// example 1

document
    .getElementById("changeTextButton")
    .addEventListener("click", function()
    {
        let paragraph = document.getElementById("myParagraph");
        paragraph.textContent = "The paragraph got changed"
    });


// example 2
// document
//     .getElementById("highlightFirstCity")
//     .addEventListener("click", function(){
//         let elmt = document.querySelector(".chai");
//         elmt.classList.add("highlight")
//     })

//              OR


document
    .getElementById("highlightFirstCity")
    .addEventListener("click", function(){
        let elmt = document.getElementById("citiesList");
        elmt.firstElementChild.classList.add("highlight")
    })



// example 3

document
    .getElementById("changeOrder")
    .addEventListener("click", function(){
        document.getElementById("coffeeType").innerText = "Espresso"
    })



// example 4

document
    .getElementById("addNewItem")
    .addEventListener("click", function(){
        let newItem = document.createElement("li");
        newItem.textContent = "Eggs"
        document.getElementById("shoppingList").append(newItem);

    })



// example 5

document
    .getElementById("removeLastTask")
    .addEventListener("click", function(){
        document.getElementById("taskList").lastElementChild.remove();
    })



// example 6

document
    .getElementById("clickMeButton")
    .addEventListener("dblclick", function(){
        alert("Event Occured")
    })



// example 7

document
    .getElementById("teaList")
    .addEventListener("click", function(event){
        if(event.target && event.target.matches(".teaItem")){
            alert("You selected: " + event.target.textContent)
        }
    })



// example 8

document
    .getElementById("feedbackForm")
    .addEventListener("submit", function(event){
        event.preventDefault();
        let feedback = document.getElementById("feedbackInput").value;
        document.getElementById("feedbackDisplay").textContent = `Feedback id: ${feedback}`;
    })



// example 9

document.addEventListener("DOMContentLoaded", function(){
    document.getElementById("domStatus").textContent = "DOM Fully Loaded"
})



// example 10

document
  .getElementById("toggleHighlight")
  .addEventListener("click", function () {
    let descriptionText = document.getElementById("descriptionText");
    descriptionText.classList.toggle("highlight");
  });