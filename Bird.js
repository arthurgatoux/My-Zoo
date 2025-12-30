import Animal from './Animal.js';

export default class Bird extends Animal {
    constructor(name, species) {
        super(name, species);
    }
    fly() {
        return 'I believe I can fly!';
    }
    makeNoise() {
        return 'Coco want a cake!';
    }
}