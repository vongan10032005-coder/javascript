function makeTimer(callback,delay){
    let timerId=null;
    function start(){
        if(timerId===null){
            timerId=setTimeout(()=>{
                callback();
                timerId=null;
            },delay);
        }
    }
    function cancel(){
        if(timerId !==null){
            clearTimeout(timerId);
            timerId=null;
        }
    }
    return{
        start,
        cancel
    };
}
const timer=makeTimer(()=>{
    console.log("Hết giờ!");
},3000);
timer.start();
setTimeout(()=>{
    timer.cancel();
    console.log("Đã huỷ timer");
},1000);