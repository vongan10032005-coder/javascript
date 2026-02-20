function Person(name, age) {
    this.name = name;
    this.age = age;
    this.instanceProperty = "Instance Property";
}

Person.prototype.sayName = function() {
    console.log(this.name);
};
Person.prototype.prototypeProperty = "Prototype Property";

var person1 = new Person("Alex", 29);
var person2 = new Person("Tom", 20);

person1.sayName();
person2.sayName(); 
console.log("Shared method: " + (person1.sayName === person2.sayName));