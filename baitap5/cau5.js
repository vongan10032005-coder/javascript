class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    getArea() {
        return this.width * this.height;
    }
    setDimensions(width, height) {
        this.width = width;
        this.height = height;
    }
}
const rect = new Rectangle(10,5);
console.log(rect.getArea()); 
rect.setDimensions(3, 7);
console.log(rect.getArea()); 
