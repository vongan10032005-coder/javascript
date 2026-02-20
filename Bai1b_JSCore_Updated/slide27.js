function fOuter(){
    var x="Hello";
    function fInner(){
        x="World";
    }
    fInner();
    return x;
}
console.log(fOuter());