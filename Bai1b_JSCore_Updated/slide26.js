function add(v1, v2) { return v1 + v2; }

function curriedAdd(v2) {
    return add(5, v2);
}
console.log(curriedAdd(10));