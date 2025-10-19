console.log("Привет, мир!");
let name = prompt("Как вас зовут?");
alert("Привет, " + name + "!");
document.getElementById("myBtn").addEventListener("click",
function() {
    alert("Кнопка нажата!");
});
let clickCount = 0;
const button = document.getElementById("counterBtn").addEventListener("click", function() {
    clickCount++;
    console.log("Количество нажатий: " + clickCount);
});