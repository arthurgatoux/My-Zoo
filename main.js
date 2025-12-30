import Animal from './Animal.js';
import Bird from './Bird.js';
import Snake from './Snake.js';

const myZoo = document.getElementById('myZoo');

const myLion = new Animal('Simba', 'Lion');
const myTiger = new Animal('Hector', 'Tiger');
const myParrot = new Bird('Coco', 'Parrot');
const mySnake = new Snake('Kaa', 'Snake');

myZoo.innerHTML += `
    <p>${myLion.makeNoise()}</p>
    <p>${myTiger.makeNoise()}</p>
    <p>${myParrot.fly()}</p>
    <p>${mySnake.makeNoise()}</p>
`;