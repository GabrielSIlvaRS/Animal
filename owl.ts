import { Animal } from "./animal";

export class Owl extends Animal{
    constructor(name:string, weight:number){
        super(name, weight);
    }
    fly():void{
        console.log(`${this.name}the owl is flying...`);
    }
}