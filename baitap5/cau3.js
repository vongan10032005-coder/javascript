function outer(x){
    let total=x;
    return function inner(y){
        total+=y;
        return total;
    };
}
const c=outer(10);
console.log(c(5));
console.log(c(2));
console.log(c(8));
