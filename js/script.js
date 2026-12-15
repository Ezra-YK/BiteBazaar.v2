// Hello People Welcome to My JavaScript file 

var bazaar= "BiteBazaar";
    
var Name=(prompt("Enter Your Name"))

window.alert("Hello "+ Name +"!\n\nWelcome you to our "+bazaar + "!\nHope You Enjoy!!! ")

let ExploreMenu= confirm("Do you Wanna see through our Menu "+ Name)

if (ExploreMenu){
    window.alert("Here Is your Menu " + Name + "!!\n\nThanks for choosing Us")
}
else {
    window.alert("No issues " + Name + "!\n\nYou can explore our menu Whenever you're ready")
}

let choice = prompt("Choose a BiteBazaar Category:\n" +
"1. Starters\n"+
"2. Main Course\n"+
"3. Fresh Juice\n"+
"4. Hot Drinks\n"+
"5. Desserts"
);

switch (choice) {
    case "1":
        alert("You have selected Starters!");
        break;
    case "2":
        alert("You have selected Main Course!");
        break;
    case "3":
        alert("You have selected Fresh Juice!");
        break;
    case "4":
        alert("You have selected Hot Drinks!");
        break;
    case "5":
        alert("You have selected Desserts!");
        break;
    default:
        alert("Invalid category selection.");
}