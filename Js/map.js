import { renderPaintMap, renderHud } from "./render.js";
import { exchequer, willExchequer } from "./Resources.js";
import { appleGarden, sawmill } from "./buildings.js";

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
            if(check(x,y,name)){
                renderPaintMap(x,y,name);
            }
            break
        case 'apple-garden':
            if(check(x,y,name)){
                renderPaintMap(x,y,name);
            }
            break
        default:
            break
    }
}

function check(x,y,name){
    switch (name){
        case 'sawmill':
            if(map[y][x] === 1 && exchequer.wood >= sawmill.cost){
                map[y][x] = 3;
                sawmill.count += 1;
                willExchequer.wood = sawmill.count * sawmill.timberHarvesting;
                exchequer.wood = exchequer.wood - sawmill.cost;
                renderHud();
                return true
            }
            break
        case 'apple-garden':
            if(map[y][x] === 2 && exchequer.wood >= appleGarden.cost){
                map[y][x] = 4;
                appleGarden.count += 1;
                willExchequer.food = appleGarden.count * appleGarden.appleHarvesting;
                exchequer.wood = exchequer.wood - appleGarden.cost;
                renderHud();
                return true
            }
            break
    }

}