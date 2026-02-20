let x=5;
switch(x){
    case 1: {
        console.log("Chủ nhật");
        break;
    }
    case 2: {
        console.log("Thứ 2");
        break;
    }
    case 3: {
        console.log("Thứ 3");
        break;
    }
    case 4: {
        console.log("Thứ 4");
        break;
    }
    case 5: {
        console.log("Thứ 5");
        break;
    }
    case 6: {
        console.log("Thứ 6");
        break;
    }
    case 7: {
        console.log("Thứ 7");
        break;
    }
    default:{
        console.log("Không có");
    }
}


//===========================
var student={
    name: 'Mai ha Thi',
    properties:{
        age: 18,
        height: '165cm'
    },
    checkMature: function(){
        if(this.properties.age>=18){
            return true;
        }else{
            return false;
        }
    },
    getName: function(){
        console.log(this.name);
        return this.name;
    }
};
console.log(student.properties.age);
var _deStudent=student.checkMature(student.properties.age);
console.log(student.checkMature.name);
console.log(_deStudent);


//=============================
var o={
    0: "Chủ nhật",
    1: "Thứ 2",
    2: "Thứ 3",
    3: "Thứ 4",
    4: "Thứ 5",
    5: "Thứ 6",
    6: "Thứ 7"
}
console.log(o[2]);

//================================
const calculator={
    divide: function(x,y){
        if(y===0){
            return "Khong the chia cho 0";
        }
        return x/y;
    }
};
console.log(calculator.divide(10,2));


//================================
function plus(x,y){ return x+y;}
console.log(plus());
console.log(plus(5));
console.log(plus(5,7));
console.log(plus(1,2,3));

//====================================
var avar="something global";
afunc();
function afunc(){
    console.log(avar);
    var avar="something local";
    console.log(avar);
}

