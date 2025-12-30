import Animal from "./Animal.js";

export default class Snake extends Animal {
    constructor(name, species) {
        super(name, species);
    }
    makeNoise() {
        return 'Ssss';
    }
}