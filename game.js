let body=document.querySelector("body");

body.addEventListener("click",function(){
console.log("body clicked");
console.log(getrandomnum());



    if(getrandomnum()==1){
    let box1=document.querySelector(".box1");
    box1.style.backgroundColor="white ";
}

else if(getrandomnum()==2){
    let box2=document.querySelector(".box2");
    box2.style.backgroundColor="white";
}
else if(getrandomnum()==3){
    let box3=document.querySelector(".box3");
    box3.style.backgroundColor="white";
}
else if(getrandomnum()==4){
    let box4=document.querySelector(".box4");
    box4.style.backgroundColor="white";


}});








function getrandomnum(){
    let randomnum=Math.floor(Math.random()*4)+1;
    return randomnum;
}



