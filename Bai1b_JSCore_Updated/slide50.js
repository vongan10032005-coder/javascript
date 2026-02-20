function Car() {
}

Car.prototype = {
    constructor: Car,
    speed: 0,
    printSpeed: function () {
        console.log(this.speed);
    }
};

var car = new Car();

car.instanceMethod = function () {
    console.log('An instance method');
};

car.speed = 50;
car.printSpeed();
car.instanceMethod();


function Cabriolet() {
}

Cabriolet.prototype = new Car();
Cabriolet.prototype.topState = 'closed';

Cabriolet.prototype.openTop = function () {
    this.topState = 'opened';
    console.log('Top: ' + this.topState);
};

Cabriolet.prototype.closeTop = function () {
    this.topState = 'closed';
    console.log('Top: ' + this.topState);
};

var cabriolet = new Cabriolet();
cabriolet.speed = 120;
cabriolet.printSpeed();
cabriolet.openTop();
cabriolet.closeTop();


function TeslaCabriolet() {
}

TeslaCabriolet.prototype = new Cabriolet();
TeslaCabriolet.prototype.name = 'Tesla http://www.teslamotors.com/roadster';

TeslaCabriolet.prototype.sayName = function () {
    console.log(this.name);
};

var tesla = new TeslaCabriolet();
tesla.openTop();
tesla.sayName();
