import { renderMap, skipDay } from "./render.js";
import { map, addBuilding } from "./map.js";

renderMap();

const worldGrid = document.querySelector('#world-grid');
const btnSkipDay = document.querySelector('#btn-skip-day')
const sawmill = document.querySelector('.sawmill')
const appleGarden = document.querySelector('.apple-garden')

let isActiveSawmill = false;
let isActiveAppleGarden = false;

sawmill.addEventListener('click', () => {
    isActiveSawmill = true;
})

appleGarden.addEventListener('click', () => {
    isActiveAppleGarden = true;
})


worldGrid.addEventListener('click', (event) => {
    if(isActiveSawmill){
        const point = event.target
        isActiveAppleGarden = false
        addBuilding('sawmill', point.dataset.x, point.dataset.y)
    }
    if(isActiveAppleGarden){
        const point = event.target
        isActiveSawmill = false
        addBuilding('apple-garden', point.dataset.x, point.dataset.y)
    }
})

worldGrid.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    isActiveSawmill = false;
    isActiveAppleGarden = false;
})

btnSkipDay.addEventListener('click', () => {
    skipDay()
})
