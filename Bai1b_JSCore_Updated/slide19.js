function global(){console.log(this);}
var o={"local":function(){console.log(this+this.x);},"x":10};
global();
o.local();

//=========================================

var student={
    name:'Mai ha Thi',
    getName: function(){
        console.log(this.name);
        return this.name;
    }
};
var _deStudent=student.getName();
