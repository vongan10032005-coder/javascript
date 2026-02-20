console.log(function(){
    return 2+2;
}());
console.log(function(x,y){
    return x+y;
}(4,5));
var anonresult=function(){
    return 'Mai Ha Thi';
}();
console.log(anonresult);

//========================
function plus(x,y){
    return x+y;
}
console.log(plus(function(){ return 5;}(),5));

function plus(x,y){if(typeof x=="function") return x()+y; else return x+y;}
console.log(plus(function(){return 5;},5));
console.log(plus(function(){return 2;}(),5));