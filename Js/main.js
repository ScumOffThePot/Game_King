import { renderMap, skipDay } from "./render.js";
import { map, addBuilding } from "./map.js";

renderMap();

const worldGrid = document.querySelector('#world-grid');
const btnSkipDay = document.querySelector('#btn-skip-day')
const sawmill = document.querySelector('.sawmill')
const appleGarden = document.querySelector('.apple-garden')
const quarry = document.querySelector('.quarry')
const sideBar = document.querySelector('.side-bar');


sideBar.addEventListener('click', (event) => {
    const card = event.target.closest('.card');
    if(!card) return;

    const buildingName = card.dataset.building;
    active(arrBtnActive)

    const targetBtn = Object.values(arrBtnActive).find(item => item.name === buildingName);
    if (targetBtn){
        targetBtn.flag = true
    }
})

const arrBtnActive = {
    isActiveSawmill: {flag: false,
        name: 'sawmill',
        nameBtn: 'sawmill'
     },
    isActiveAppleGarden: {flag: false,
        name: 'apple-garden',
        nameBtn: 'appleGarden'
     },
    isActiveQuarry: {flag: false,
        name: 'quarry',
        nameBtn: 'quarry'
     },
}
// sawmill.addEventListener('click', () => {
//     active(arrBtnActive);
//     arrBtnActive.isActiveSawmill.flag = true;
// })

// appleGarden.addEventListener('click', () => {
//     active(arrBtnActive);
//     arrBtnActive.isActiveAppleGarden.flag = true;
// })

// quarry.addEventListener('click', () => {
//     active(arrBtnActive);
//     arrBtnActive.isActiveQuarry.flag = true;
// })

function active(obj){
    let arr = Object.values(obj);
    arr.forEach(element => {
        element.flag = false
    });

}


worldGrid.addEventListener('click', (event) => {
    const point = event.target
    console.log(Object.values(arrBtnActive).filter((item) => item.flag));
    let cc = Object.values(arrBtnActive).find(item => item.flag === true);
    if(cc != undefined){
        addBuilding(cc.name, point.dataset.x, point.dataset.y)
        cc.flag = false;
    }
})

worldGrid.addEventListener('contextmenu', (event) => {
    event.preventDefault();
})

btnSkipDay.addEventListener('click', () => {
    skipDay()
})
