function daonguocchuoi(arr){
    let ketqua="";
    for(let i=arr.length-1;i>=0;i--){
        ketqua+=arr[i];
    }
    return ketqua;
}
console.log(daonguocchuoi(".abc"));