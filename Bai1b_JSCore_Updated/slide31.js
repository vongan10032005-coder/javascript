function square(width) {
    var squareObject = {};
    squareObject.getArea = function() {
        if (width > 0) return width * width;
    };
    squareObject.width = width;
    return squareObject;
}

var myBox = square(5);
console.log(myBox.getArea());

function cube(width) {
    var cubeObject = square(width); 
    var squareArea = cubeObject.getArea; 
    cubeObject.getVolume = function() {
        if (width > 0) return squareArea() * width;
    };
    cubeObject.getArea = function() {
        if (width > 0) return squareArea() * 6; 
    };
    
    return cubeObject;
}

var myCube = cube(5);
console.log(myCube.getArea());
console.log(myCube.getVolume());
