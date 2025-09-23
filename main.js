let icon = document.getElementById("iconTask");
const iconLink = "./images/icon-#.svg";
console.log(icon);
function changeSRCIcon(word){
    
    return iconLink.replace("#",word.toLowerCase());
}
icon.src = changeSRCIcon("Work");
// console.log(icon);