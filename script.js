// Page scripts go here

setTimeout(() => {
    reminder.style.transition= "all 5s ease-in"; 
    reminder.textContent = "(click anywhere)";
  }, 3000);

document.addEventListener("click", function() {
    if (main_text.textContent === "like what do you want") {
        main_text.textContent = "Yeah Probably";
    } else{
        main_text.textContent = "like what do you want";
    }
});