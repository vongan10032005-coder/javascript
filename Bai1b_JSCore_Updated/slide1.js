try{
    var amount=-1;
    if(amount<0)
        throw("Amount is negative!");
}catch(e){
    console.log(e);
}finally{
   console.log("Done!");
}