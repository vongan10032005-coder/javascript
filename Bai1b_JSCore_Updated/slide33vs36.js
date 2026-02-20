function Rect(x, y, w, h) {
    this.x = x; this.y = y;
    this.w = w; this.h = h;
    this.calcArea = function() { return this.w * this.h; }
}
var rect = new Rect(1, 2, 3, 4);
console.log(rect.constructor.name);
console.log(rect.w);