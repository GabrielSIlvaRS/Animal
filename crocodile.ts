import { Animal } from "./animal";

export class Crocodile extends Animal{
    constructor(name:string, weight:number){
        super(name, weight);
    }
    swing():void{
        console.log(`The Crocodile chamado ${this.name} esta nadando...`)
    }
}