outerloop: for(var i=0;i<100;i++){
    innerloop: for(var j=0;j<100;j++){
        console.log("i: "+ i +"| j: "+j);
        if(j>10) break;
        if(j>5) continue outerloop;
    }
}