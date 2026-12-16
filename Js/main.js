import { renderMap, skipDay } from "./render.js";
import { map, addBuilding } from "./map.js";

renderMap();

const worldGrid = document.querySelector('#world-grid');
const btnSkipDay = document.querySelector('#btn-skip-day')
const sawmill = document.querySelector('.sawmill')
const appleGarden = document.querySelector('.apple-garden')
const quarry = document.querySelector('.quarry')

let isActiveSawmill = false;
let isActiveAppleGarden = false;
let isActiveQuarry = false;

sawmill.addEventListener('click', () => {
    isActiveSawmill = true;
})

appleGarden.addEventListener('click', () => {
    isActiveAppleGarden = true;
})

quarry.addEventListener('click', () => {
    isActiveQuarry = true;
})


worldGrid.addEventListener('click', (event) => {
    const point = event.target
    if(isActiveSawmill){
        isActiveAppleGarden = false
        addBuilding('sawmill', point.dataset.x, point.dataset.y)
    }
    if(isActiveAppleGarden){
        isActiveSawmill = false
        addBuilding('apple-garden', point.dataset.x, point.dataset.y)
    }
    if(isActiveQuarry){
        isActiveSawmill = false
        addBuilding('quarry', point.dataset.x, point.dataset.y)
    }
})

worldGrid.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    isActiveSawmill = false;
    isActiveAppleGarden = false;
    isActiveQuarry = false;
})

btnSkipDay.addEventListener('click', () => {
    skipDay()
})
