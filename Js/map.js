import { renderPaintMap, renderHud } from "./render.js";
import { exchequer, willExchequer } from "./Resources.js";
import { sawmill } from "./buildings.js";

export const map = [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,1,1,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,1,1,1,1,0,0,0,0,0,1,1,0,0],
    [0,0,0,0,1,1,0,0,0,0,1,1,1,0,0],
    [0,0,0,0,0,0,0,0,0,0,1,1,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,2,2,0,0,0,2,0,0,0,0,0],
    [0,0,0,0,0,2,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,9,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,2,2,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,2,0,0],
    [0,0,0,0,0,2,0,0,0,1,1,0,0,0,0],
    [0,0,1,1,0,2,2,2,0,1,1,1,0,0,0],
    [0,0,1,1,0,0,2,0,0,0,1,1,1,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
];

export function addBuilding(name,x,y){
    switch (name){
        case 'sawmill':
            if(check(x,y)){
                renderPaintMap(x,y,name);
            }
            break
        default:
            break
    }
}

function check(x,y){
    if(map[y][x] === 1 && exchequer.wood >= sawmill.cost){
        map[y][x] = 3;
        sawmill.count += 1;
        willExchequer.wood = sawmill.count * sawmill.timberHarvesting;
        exchequer.wood = exchequer.wood - sawmill.cost;
        console.log(sawmill);
        renderHud();
        return true
    }
    else{
        return console.log('Невозможно построить не на клетке леса')
    }

}