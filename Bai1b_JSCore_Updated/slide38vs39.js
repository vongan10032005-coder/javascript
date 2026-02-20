function Constructor() {
    var privateVar = "secret"; 
    
    this.publicMethod = function() {
        console.log(privateVar); 
    };
}

var obj = new Constructor();
obj.publicMethod();