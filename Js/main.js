import { renderMap, skipDay } from "./render.js";
import { map, addBuilding } from "./map.js";

const sawmill = document.querySelector('#sawmill')
const worldGrid = document.querySelector('#world-grid');
const btnSkipDay = document.querySelector('#btn-skip-day')

renderMap();
let isActiveSawmill = false;

sawmill.addEventListener('click', () => {
    isActiveSawmill = true;
})


worldGrid.addEventListener('click', (event) => {
    if(isActiveSawmill){
        const point = event.target
        addBuilding('sawmill', point.dataset.x, point.dataset.y)
    }
})

worldGrid.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    isActiveSawmill = false;
})

btnSkipDay.addEventListener('click', () => {
    skipDay()
})
