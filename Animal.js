export default class Animal {
    constructor(name, species) {
        this.name = name;
        this.species = species;
    }
    makeNoise() {
        return 'Rawr';
    }
}