// let icon = document.getElementById("iconTask");
const iconLink = "./images/icon-#.svg";
// console.log(icon);

const cards = document.getElementById("cards");
const color = ["orange","blue","pink","green","purple","yellow"];
const timeFr = document.getElementById("timeChose");
// console.log(timeFr);
let fetchedData = null;

function changeSRCIcon(word){
    const imgSoure = iconLink.replace("#",word.toLowerCase().replace(" ","-"));
    // console.log(imgSoure);
    return imgSoure;
};
// icon.src = changeSRCIcon("Play");
// console.log(icon);
async function getData() {
    try {
      const response = await fetch("/data.json");
      const data = await response.json();

      // gán vào biến ngoài
      createCards(data);
      
      fetchedData = data;
      // console.log("Đã lưu vào biến:", fetchedData);
    } catch (error) {
      console.error("Có lỗi:", error);
    }
  };
  
function createCard(card,i = 0, time = "weekly"){
    const classColor = color[i%color.length];
    const htmlcard =`
    <div class="card ${classColor}">
    <img id="iconTask" src="${changeSRCIcon(card.title)}" alt="task-icon">
    <div class="content">
      <p id="title">
        ${card.title}
      </p>
      <div class="ic">
      <svg width="21" height="5" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 0a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm8 0a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm8 0a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z" fill="#BBC0FF" fill-rule="evenodd"/></svg></div>
      <p id="current">
        <span>${card.timeframes[time].current}</span>hrs 
      </p>
      <p id="previous">
        Last <span>${time.slice(0,-2).replace("i","y")}</title></span> - <span>${card.timeframes[time].previous}</span>hrs 
      </p>
    </div>
  </div>
    `;
    // console.log(htmlcard)
    return htmlcard;
};

function createCards(data,timeframes){
  // console.log(data);
  data.map((card,index)=>{
    cards.innerHTML += createCard(card,index,timeframes);
  });
}

getData();

timeFr.addEventListener('click', e =>{
  if (e.target.tagName === "P"){
  // 1. change card time
  const timeframes = e.target.innerText.toLowerCase()
  // console.log(e.target.innerText);
  cards.innerHTML = '';
  createCards(fetchedData,timeframes);
  
  // 2. add and remove class "hi"
  timeFr.querySelector(".hi")?.classList.remove("hi");
  e.target.classList.add("hi")
}
})