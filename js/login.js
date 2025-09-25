let email = document.querySelector("#email")
let password = document.querySelector("#password")
let loginbtn = document.querySelector("#sign-in")
let getemail = localStorage.getItem("email")
let getpassword = localStorage.getItem("password")


loginbtn.addEventListener("click" , function(e){
    e.preventDefault()
    if(email.value ===""||password.value ===""){
        alert("please fill data")
    }else{
        if(getemail&&getemail.trim()===email.value &&  getpassword&& getpassword.trim()===  password.value){
            setTimeout( () => {
                window.location = "index.html"
            } , 1500)
        }
    }
})
// loginbtn.addEventListener("click", function(){
//     console.log("manra")
// })
console.log("man")