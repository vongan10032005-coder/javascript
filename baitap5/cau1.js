function counter(){
    let count=0;
    function dem(){
        return ++count;
    }
    dem.reset=function(){
        count=0;
    };
    return dem;
}
const c=counter();
console.log(c());
console.log(c());
console.log(c());
c.reset();
console.log(c());
