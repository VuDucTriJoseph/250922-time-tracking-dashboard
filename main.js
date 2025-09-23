// let icon = document.getElementById("iconTask");
const iconLink = "./images/icon-#.svg";
// console.log(icon);

const cards = document.getElementById("cards");
const color = ["orange","blue","pink","green","purple","yellow"];

function changeSRCIcon(word){
    const imgSoure = iconLink.replace("#",word.toLowerCase().replace(" ","-"));
    // console.log(imgSoure);
    return imgSoure;
}
// icon.src = changeSRCIcon("Play");
// console.log(icon);

function createCard(card,i = 0, time = "weekly"){
    const classColor = color[i%color.length];
    const htmlcard =`
    <div class="card ${classColor}">
    <img id="iconTask" src="${changeSRCIcon(card.title)}" alt="task-icon">
    <div class="content">
      <p id="title">
        ${card.title}
      </p>
      <svg width="21" height="5" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 0a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm8 0a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm8 0a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z" fill="#BBC0FF" fill-rule="evenodd"/></svg>
      <p id="current">
        <span>${card.timeframes[time].current}</span>hrs 
      </p>
      <p id="previous">
        Last <span>${time}</title></span> - <span>${card.timeframes[time].previous}</span>hrs 
      </p>
    </div>
  </div>
    `;
    // console.log(htmlcard)
    return htmlcard;
};



fetch('/data.json').then((response) => {  
  if(!response.ok) return console.log('Oops! Something went wrong.');
  
  return response.json();
}).then((data) => {
  console.log(data);
  data.map((card,index)=>{
      cards.innerHTML += createCard(card,index);
  });
});