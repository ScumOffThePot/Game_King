import { renderPaintMap, renderHud } from "./render.js";
import { exchequer, willExchequer } from "./Resources.js";
import { appleGarden, sawmill, quarry } from "./buildings.js";

export const map = [
    [0,3,3,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,1,1,0,0,0,0,0,0,0,0,3,3,0],
    [0,0,1,1,1,1,0,0,0,0,0,1,1,0,0],
    [0,0,0,0,1,1,0,0,0,0,1,1,1,0,0],
    [0,0,0,0,0,0,0,0,0,0,1,1,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,2,2,0,0,0,2,0,0,0,0,0],
    [0,0,0,0,0,2,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,20,0,0,0,0,0,0,4],
    [0,0,0,0,0,0,0,0,0,0,0,2,2,0,4],
    [0,0,0,0,0,0,0,0,3,0,0,0,2,4,0],
    [0,0,0,0,0,2,0,0,0,1,1,0,4,4,4],
    [0,0,1,1,0,2,2,2,0,1,1,1,0,4,4],
    [0,0,1,1,0,0,2,0,0,0,1,1,1,4,4],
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
        case 'quarry':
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
                map[y][x] = 7;
                sawmill.count += 1;
                willExchequer.wood = sawmill.count * sawmill.timberHarvesting;
                exchequer.wood = exchequer.wood - sawmill.cost;
                renderHud();
                return true
            }
            break
        case 'apple-garden':
            if(map[y][x] === 2 && exchequer.wood >= appleGarden.cost){
                map[y][x] = 8;
                appleGarden.count += 1;
                willExchequer.food = appleGarden.count * appleGarden.appleHarvesting;
                exchequer.wood = exchequer.wood - appleGarden.cost;
                renderHud();
                return true
            }
            break
        case 'quarry':
            if(map[y][x] === 3 && exchequer.wood >= quarry.cost){
                map[y][x] = 9;
                quarry.count += 1;
                willExchequer.stone = quarry.count * quarry.stoneHarvesting;
                exchequer.wood = exchequer.wood - quarry.cost;
                renderHud();
                return true
            }
            break
    }

}