var date = new Date();
Date.prototype.getFullDate = function() {
    return "" + this.getDate() + "." + (this.getMonth() + 1) + "." + this.getFullYear();
};

console.log(date.getFullDate()); 

var o1 = {};
console.log(o1.__proto__.constructor.name);
var o3 = new String();
console.log(o3.__proto__.constructor.name);