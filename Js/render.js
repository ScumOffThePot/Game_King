import {map} from "./map.js"
import { exchequer, willExchequer } from "./Resources.js";
import { sawmill, appleGarden,arrBuilders } from "./buildings.js";

const hudWood = document.querySelector('#wood');
const willWood = document.querySelector('#will-wood');
const hudFood = document.querySelector('#food');
const willFood = document.querySelector('#will-food');
const hudStone = document.querySelector('#stone');
const willStone = document.querySelector('#will-stone');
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
                    divMap.classList.add('forest');
                    break
                case 2:
                    divMap.classList.add('field');
                    break
                case 3:
                    divMap.classList.add('stone')
                    break
                case 4:
                    divMap.classList.add('water')
                    break
                case 20:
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
    // for(let key in willExchequer){
    //     console.log(key);
    // }
    willWood.textContent = willExchequer.wood;
    hudWood.textContent = exchequer.wood;

    //Добавление будующей еды в худ + обновление на текущее еду после скипа дня
    willFood.textContent = willExchequer.food;
    hudFood.textContent = exchequer.food

    willStone.textContent = willExchequer.stone;
    hudStone.textContent = exchequer.stone;

    day.textContent = exchequer.day; 

}

function night(){
    return new Promise((resolve) => {
        nightOverlay.classList.add('active')
        setTimeout(() => {
            renderHud()
        },100)
        setTimeout(() => {
            nightOverlay.classList.remove('active')
        }, 100)
        setTimeout(() => {
            resolve();
        },2400)
    })
}

export async function skipDay(){
    for(let key in willExchequer){
        exchequer[key] += willExchequer[key];
    }
    exchequer.day += 1;
    await night();
}

function forRenderBar(arr){
    arr.forEach((item) => {
        renderUnderBar(item.name)
    })
}

function renderUnderBar(name){
    const div = document.createElement('div');
    div.classList.add(name, 'card');
    div.dataset.building = name
    div.textContent = name
    sideBar.append(div);
}