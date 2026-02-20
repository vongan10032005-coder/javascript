var avar="something global";
afunc();
function afunc(){
    console.log(avar);
    var avar="something local";
    console.log(avar);
}