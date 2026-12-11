import {map} from "./map.js"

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
