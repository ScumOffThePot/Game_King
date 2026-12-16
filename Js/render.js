import {map} from "./map.js"
import { exchequer, willExchequer } from "./Resources.js";
import { sawmill, appleGarden,arrBuilders } from "./buildings.js";

const hudWood = document.querySelector('#wood');
const willWood = document.querySelector('#will-wood');
const hudFood = document.querySelector('#food');
const willFood = document.querySelector('#will-food');
const day = document.querySelector('#day');
const sideBar = document.querySelector('.side-bar')
const nightOverlay = document.querySelector('.night-overlay')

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
                    divMap.classList.add('field');
                    break
                case 9:
                    divMap.classList.add('king');
                    break

            }
            globalMap.append(divMap)
        })
    });
    forRenderBar(arrBuilders)
    worldScreen.append(globalMap);
}



export function renderPaintMap(x,y,name){
    const div = document.querySelector(`.cell[data-y="${y}"][data-x="${x}"]`);
    div.classList.add(name);
}

export function renderHud(){
    willWood.textContent = willExchequer.wood;
    hudWood.textContent = exchequer.wood;

    //Добавление будующей еды в худ + обновление на текущее еду после скипа дня
    willFood.textContent = willExchequer.food;
    hudFood.textContent = exchequer.food

    day.textContent = exchequer.day; 

}

function night(){
    return new Promise((resolve) => {
        nightOverlay.classList.add('active')
        setTimeout(() => {
            renderHud()
        },800)
        setTimeout(() => {
            nightOverlay.classList.remove('active')
        }, 1600)
        setTimeout(() => {
            resolve();
        },2400)
    })
}

export async function skipDay(){
    exchequer.wood += willExchequer.wood;
    exchequer.food += willExchequer.food
    exchequer.day += 1;
    await night();
}

function forRenderBar(arr){
    arr.forEach((item) => {
        console.log(item)
        renderUnderBar(item.name)
    })
}

function renderUnderBar(name){
    const div = document.createElement('div');
    div.classList.add(name, 'card');
    div.textContent = name
    sideBar.append(div);
}