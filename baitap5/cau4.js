function multiply(x) {
    let result = x;
    function inner(y) {
        result *= y;
        return inner;
    }
    inner.value = function () {
        return result;
    };
    return inner;
}
const m = multiply(2);
console.log(m(3)(4)(5).value());
