function plus(x,y){
    if(!x) throw("x is undefined");
    y=y|| 0;
    return x+y;
}
try{
    console.log(plus());
}catch(error){
    console.log(error);
}
console.log(plus(1));