import { Animal } from "./animal";

//Usamos a palavra preservada 'extends' para identificar que uma classe é filha da outra.
export class Dogs extends Animal {
    // Dog como é filho da classe animal, já puxa os atributos 'name' e 'weight'
    constructor(name: string, weight: number) {
        // O metodo 'super' chama o construtor da classe pai
        // Assim reutilizamos ela na classe filhas
        super(name, weight);
    }
    bark(): void {
        console.log(`${this.name} is barking...`)
    }
}