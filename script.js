//Acessing the elements by their ids and classes
const Btn1 =document.querySelector("#linkdein");
const Btn2 =document.querySelector("#git");
const Btn3 =document.querySelector("#leetcode");


Btn1.innerHTML = '<i class="fab fa-linkedin fa-2x"></i>';
Btn2.innerHTML = '<i class="fab fa-github fa-2x"></i>';
Btn3.innerHTML = '<i class="fas fa-code fa-2x"></i>';


Btn1.addEventListener("click",()=>{
    window.open("https://www.linkedin.com/in/sahil-saini-a47b40324" ,"_blank");

});

Btn2.addEventListener("click",()=>{
    window.open("https://github.com/Sahil-Dev404","_blank");
});

Btn3.addEventListener("click",()=>{
    window.open("https://leetcode.com/u/Qf6NdHQGRd/","_blank");
});
