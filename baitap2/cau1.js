function timMinMax(arr){
    let max=arr[0];
    let min=arr[0];
    for(let x of arr){
        if(x>max) max=x;
        if(x<min) min=x;
    }
    return [max,min];
}
console.log(timMinMax([2,3,4,5]));

//1a.kiem tra chan le
function sochan(x){
    return x%2===0;
}
console.log(sochan(4));
console.log(sochan(5));

//1b.loc so chan/le
function sochanle(arr,loai){
    return arr.filter(x => loai===1 ? x%2===0 : x%2!==0);
}
console.log(sochanle([2,3,4,5],0));
console.log(sochanle([2,3,4,5],1));