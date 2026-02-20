class Circle {
  draw() {
    console.log("Vẽ hình tròn");
  }
}
class Rectangle {
  draw() {
    console.log("Vẽ hình chữ nhật");
  }
}

class ShapeFactory {
  static createShape(type) {
    if (type === "circle") return new Circle();
    if (type === "rectangle") return new Rectangle();
  }
}

const s1 = ShapeFactory.createShape("circle");
s1.draw();

const s2 = ShapeFactory.createShape("rectangle");
s2.draw();
