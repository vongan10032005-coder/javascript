function Car() {
    this.name = 'General Car';
    this.speed = 0;
}

Car.prototype.setSpeed = function (speed) {
    this.speed = speed;
    console.log('Set Speed ' + speed);
};

Car.prototype.getSpeed = function () {
    console.log(this.speed);
};

console.log(Car.prototype.constructor.name);

var car = new Car();
car.setSpeed(100);
car.getSpeed();

Car.prototype.setGasLevel = function (level) {
    this.level = level;
};

Car.prototype.getGasLevel = function () {
    if (this.level !== undefined) {
        console.log(this.level);
    } else {
        console.log('Level not defined!');
    }
};

car.getGasLevel();
car.setGasLevel('full');
car.getGasLevel();

Car.prototype.fuelInjection = (function () {
    let fuelInjection = 'active'; 
    return {
        getFuelInjectionState: function () {
            console.log('Injection state: ' + fuelInjection);
        },
        setFuelInjectionState: function (state) {
            fuelInjection = state;
        }
    };
})();

car.fuelInjection.getFuelInjectionState();
car.fuelInjection.setFuelInjectionState('passive');
car.fuelInjection.getFuelInjectionState();
