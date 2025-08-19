import { Dogs } from "./dogs";
import { Owl } from "./owl";
import { Crocodile } from "./crocodile";
import { Animal } from "./animal";

const myDog:Dogs = new Dogs('Bob', 10);
const myOwl:Owl = new Owl('Michael Jackson', 25);
const myCrocodile:Crocodile = new Crocodile('Arom Bado', 100);

myDog.bark();
myDog.eat();
myOwl.fly();
myOwl.eat();
myCrocodile.eat();
myCrocodile.swing();

const bixos:Animal[] = [myCrocodile, myDog, myOwl];

for(const bixo of bixos){
    bixo.eat()
    
}