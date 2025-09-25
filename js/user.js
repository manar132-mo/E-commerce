let userinfo = document.querySelector("#user-info");
let userdata = document.querySelector("#user");
let link = document.querySelector(".link");
if(localStorage.getItem("username")){
    link.remove();
    userinfo.style.display="flex";
    userdata.innerHTML = "Hello , " +  localStorage.getItem("username")
};
 let logoutbtn = document.querySelector(".mn");
logoutbtn.addEventListener("click" , function(){
    localStorage.clear();

    setTimeout(() =>{
        window.location = "login.html";
    }, 1500)
})