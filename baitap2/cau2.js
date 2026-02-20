function timtudainhat(cau){
    let arr=cau.split(" ");
    let tudainhat=arr[0];
    for(let i=1;i<arr.length;i++){
        if(arr[i].length>tudainhat.length){
            tudainhat=arr[i];
        }
    }
    return tudainhat;
}
console.log(timtudainhat("Cô Thi đẹp gái"));