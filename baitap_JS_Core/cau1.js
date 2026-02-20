class Pet {
    constructor(name, sound) {
        this.name = name;
        this.sound = sound;
    }
    introduce() {
        console.log(`Tôi tên là ${this.name}.`);
    }

    talk(customSound) {
        console.log(customSound || this.sound);
    }
}
class Dog extends Pet {
    constructor(name, sound, type) {
        super(name, sound);
        this.type = type;
    }
    loaiVat() {
        console.log(`Tôi là động vật ${this.type}`);
        this.introduce();
        this.talk(this.sound);
    }
}
class Cat extends Pet {
    constructor(name, sound, family) {
        super(name, sound);
        this.family = family;
    }
    describe() {
        console.log(`Thông tin: Tên là ${this.name}, thuộc chi ${this.family}, kêu ${this.sound}`);
    }
}
const myDog = new Dog("Lu", "Gâu gâu", "bốn chân");
myDog.loaiVat();

const myCat = new Cat("Mimi", "Meo meo", "Mèo nhà");
myCat.describe();