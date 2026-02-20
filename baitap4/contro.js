function say() {
    console.log(this.name);
}
const person1 = { name: "A" };
const person2 = { name: "B" };
say.call(person1);
say.call(person2);
const student = {
    firstName: "Thi",
    lastName: "Mai"
};
function greeting(city, country) {
    console.log(`Xin chào, tôi là ${this.firstName} ${this.lastName}, đến từ ${city}, ${country}`);
}
greeting.call(student, "Đà Nẵng", "Việt Nam");
greeting.call(student, "Hà Nội", "Việt Nam");


//=====================================
const greeting1='Xin chào';
const name='Thi';
function sayHi(){
    const name='Lan';
    function innerFunction(){
        const age=20;
        console.log(`${greeting1},mình là ${name},năm nay ${age} tuổi.`);
    }
    innerFunction();
}
sayHi();

//===================================
var checkNumericRange=function(value){
    if(typeof value!=='number')
        return false;
    else
        return value >=this.minimun && value <=this.maximum;
}
var range={minimun:10,maximum:20};
var boundCheckNumericRange=checkNumericRange.bind(range);
var result=boundCheckNumericRange(12);
console.log(result);

//========================================
var studentName={
    studentName:"Ha Thi"
}
var studentThis={
    studentName:"Huu Trung",
    printName: function(){
        console.log(this.studentName);
    }
};
var printStudentName=studentThis.printName.bind(studentName);
printStudentName();

//========================================
function add(a,b,c){
    return a+b+c;
}
console.log(add(1,2,3));
function addCurries(a){
    return function(b){
        return function(c){
            return a+b+c;
        }
    }
}
console.log(addCurries(1)(2)(3));
const add1=addCurries(1);
const add2=add1(2);
const add3=add2(3);
console.log(add3);

//===================================
var myFunction=function(){
    var name='Ha Thi';
    var myOtherfunction=function(){
        name='Huu Trung'
        console.log(`I am lexical ${name}`);
    };
    console.log(name);
    myOtherfunction();
};
myFunction();
function makeGreeting(greeting){
    return function(name){
        console.log(`${greeting},${name}!`);
    }
}
const sayHello=makeGreeting("Hello");
sayHello("Thi");

//====================================
var sayBye=function(name){
    var text='Bye, ' +name;
    return ()=>{
        console.log(text);
    }
}
sayBye('Me');
var calledMe=sayBye('Me');
calledMe();
function makeCounter(){
    let count=0;
    return()=>{
        count++;
        console.log(count);
    }
}
const counter=makeCounter();
counter(); 
counter();
counter(); 
