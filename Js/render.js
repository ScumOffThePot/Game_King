import {map} from "./map.js"
import { exchequer, willExchequer } from "./Resources.js";

const hudWood = document.querySelector('#wood');
const willWood = document.querySelector('#will-wood');
const day = document.querySelector('#day');

const globalMap = document.createDocumentFragment();

const worldScreen = document.querySelector('#world-grid')

export function renderMap(){
    map.forEach((rows, y) => {
        rows.forEach((col, x) => {
            const divMap = document.createElement('div');
            divMap.dataset.y = y;
            divMap.dataset.x = x;
            divMap.classList.add('cell');
            switch (col){
                case 1:
                    divMap.classList.add('wood');
                    break
                case 2:
                    divMap.classList.add('king');
                    break

            }
            globalMap.append(divMap)
        })
    });
    worldScreen.append(globalMap);
    console.log(map);
}

export function renderPaintMap(x,y){
    const div = document.querySelector(`.cell[data-y="${y}"][data-x="${x}"]`);
    div.classList.add('sawmill');
}

export function renderHud(){
    willWood.textContent = willExchequer.wood;
    hudWood.textContent = exchequer.wood;
    day.textContent = exchequer.day; 

}

export function skipDay(){
    exchequer.wood += willExchequer.wood;
    exchequer.day += 1;
    console.log(exchequer)
    console.log(willExchequer)
    renderHud()
}