let temp;
 let productcontainer = document.querySelector(".products");
let products = [
    {
        id : 1, 
        title : "bag laptop",
        imgurl : "images/baglaptop.jpg" ,
        price : "200$" ,
        category : "bag",
        count: 1,
    
    },
    {
        id : 2, 
        title : "bink headphone",
        imgurl : "images/bink headphone.jpg" ,
        price : "100$" ,
        category : "headphone",
         count: 1,
    },
        {
        id : 3, 
        title : "black watch",
        imgurl : "images/black watch.jpg" ,
        price : "500$" ,
        category : "watch",
         count: 1,
    },
        {
        id : 4, 
        title : "black headphone",
        imgurl : "images/blackheadphone.jpg" ,
        price : "300$" ,
        category : "Headphone",
         count: 1,
    },
        {
        id : 5, 
        title : "Iphone 15",
        imgurl : "images/iphone15.jpg" ,
        price : "900$" ,
        category : "mobile",
         count: 1,
    },
        {
        id : 6, 
        title : "camira",
        imgurl : "images/camira.jpg" ,
        price : "800$" ,
        category : "camira",
         count: 1,
    },
        {
        id : 7, 
        title : "i phone13 promax",
        imgurl : "images/iphone13promax.jpg" ,
        price : "1000$" ,
        category : "mobile",
         count: 1,
    },
        {
        id : 8, 
        title : "selver watch",
        imgurl : "images/selver watch.jpg" ,
        price : "500$" ,
        category : "watch",
         count: 1,
    },
        {
        id : 9, 
        title : "Brown watch",
        imgurl : "images/brown watch.jpg" ,
        price : "400$" ,
        category : "watch",
         count: 1,
    },

]




function drawcard(){
    let y = products.map((item) => {
    return `  <div class="product-item  col-4">
            <div class="card" style="width: 20rem;">
               <img src="${item.imgurl}" class="card-img-top" >
              <div class="card-body  ">
                 <h3 class="card-title"> ${item.title}</h3>
                 <p class="card-price">price : ${item.price}</p>
                 <p class="card-catogry"> category : ${item.category}</p>
                 <div class="fav">
                    <i class="fas fa-heart" id="favicon" onclick="addTofavt(${item.id})"></i>
                    <button class="btn btn-primary" id="btn-remove" onclick="addToCart(${item.id})">add to cart</button>
                 </div>
               </div>
            </div>
         </div> `
   })

   productcontainer.innerHTML = y.join("");

}
drawcard();


let badge = document.querySelector(".padge");
let iteminfo = document.querySelector(".item-info");
let remove = document.querySelectorAll("#btn-remove");

let cart =[];

function addToCart(id){
    let chosenitem = products.find((item) => item.id ===id);
    iteminfo.innerHTML += `  <div class="t-p ">
                      <p class="info-title"> ${chosenitem.title}</p>
                      <p class="info-price">price : </p>
                      </div>
                      <div class="counter">
                        <button class="sign" id="minus">-</button>
                        <p id="count">${chosenitem.count}</p>
                        <button class="sign" onclick = "cartplus(${chosenitem.id})">+</button>
                      </div>`;

        let x = chosenitem;
        cart.push(x);

       let z = localStorage.setItem("cartproduct" , JSON.stringify(cart) );
       let cartpro =JSON.parse(localStorage.getItem("cartproduct"))

 console.log(cartpro)
      
        badge.style.display = "block";
        badge.innerHTML = cartpro.length;
        // console.log( cartproductlength.length)
        // console.log(badge)

}

   remove.forEach(function(button){
           button.addEventListener("click", function(){

            if( button.innerHTML = "Add to cart"){
           button.innerHTML = "Remove from cart";
           button.style.backgroundColor = "red";
            }else{
  
           button.innerHTML = "Add to cart";
           button.style.backgroundColor = "blue";



            }
         
          })
  
       })




let carticon = document.querySelector(".shopping-cart");
let viewproduct = document.querySelector(".add-to-cart");


carticon.addEventListener("click" , function opencart(){
    if(iteminfo.innerHTML !=""){
        if(viewproduct.style.display == "block"){
            viewproduct.style.display = "none"
        }else{
            viewproduct.style.display = "block"
        }

    }

})




    function getCart() {
      return JSON.parse(localStorage.getItem('cartproduct')) || cart;
    }

    // حفظ العربة في localStorage
    function saveCart() {
      localStorage.setItem('cartproduct', JSON.stringify(cart));
    }



 

function cartplus(id){
   let cartpro = getCart()
     let itemplus = cartpro.find((item)=> item.id === id);

     let priceinfo = document.querySelector(".info-price")
     if(itemplus){
       
     itemplus.count +=  1;
     let price =parseInt(itemplus.price) ;
   var totalprice = "";

     totalprice = price*itemplus.count;
      priceinfo.innerHTML = totalprice;
       console.log( totalprice)
     }
     cart.push(itemplus)
      saveCart();
    //  addToCart();
}











  //    function cartplus() {
  //     let cart = getCart();
  //     let list = document.querySelector("#count");
  //     let price = document.querySelector(".info-price")
  //     // const count = document.getElementById('cart-count');

  //     // list.innerHTML = ''; // مسح القائمة القديمة
  //     let totalCount = 1;

  //     cart.forEach(item => {
  //       const li = document.createElement('li');
  //       li.textContent = `${item.count}`;
  //       list.appendChild(li);
  //       totalCount += 1;
  //       // let totalprice = "";
  //       // price.textContent = `${item.price}`;
  //       // totalprice += price;

  //     });

  //     list.textContent = totalCount;
  //       // saveCart(cart);
  //     // cartplus();
  //     // plusToCart()
  //   }


  // function plusToCart(id) {
  //     const cart = getCart();
  //     const existingItem = cart.find(item => item.id === id);

  //     if (existingItem) {
  //       existingItem.quantity += 1; // زيادة الكمية
  //     } else {
  //       // cart.push(); // منتج جديد
  //     }

  //     saveCart(cart);
  //     cartplus();
  //   }
  


// ///////////////fav///////////////////////
let favpro = document.querySelectorAll("#favicon");

fav =[];

function addTofavt(id){
    let chosenicon = products.find((icon) => icon.id ===id);


       
        fav.push(chosenicon);

        localStorage.setItem("favicon" , JSON.stringify(fav) );
      

//  console.log(favpro)
      
      
 

}






   favpro.forEach(function(icon){
           icon.addEventListener("click", function(){
            // button.innerHTML = "Remove from cart";
          icon.style.color = "red";
       
          })
  
       })




// search 

shearchMode = "title";

function getsearch(id){
    let search = document.querySelector("#search");
    let searchBtn = document.querySelector("#x");
   if(id == "searchtitle"){
    shearchMode = "title";
   }else{
    shearchMode = "category";
   }
 search.focus();
 searchBtn.placeholder ="search by " + shearchMode;
 search.value ="";
 drawcard()
}

 let y ="";
function searchdata(value){
 for( i=0; i<products.length ; i++){
 if(shearchMode = "title"){
     if( products[i].title.includes(value.toLowerCase())){
        console.log(products[i].title)
        
    
        y += `  <div class="product-item  col-4">
                <div class="card" style="width: 20rem;">
                   <img src="${products[i].imgurl}" class="card-img-top" >
                  <div class="card-body  ">
                     <h3 class="card-title"> ${products[i].title}</h3>
                     <p class="card-price">price : ${products[i].price}</p>
                     <p class="card-catogry"> category : ${products[i].category}</p>
                     <div class="fav">
                        <i class="fas fa-heart"></i>
                        <button class="btn btn-primary" id="btn-remove" onclick="addToCart(${products[i].id})">add to cart</button>
                     </div>
                   </div>
                </div>
             </div> `

    
  }
    }else{
   
     if( products[i].category.includes(value.toLowerCase())){
        // console.log(products[i].title)
    
        y += `  <div class="product-item  col-4">
                <div class="card" style="width: 20rem;">
                   <img src="${products[i].imgurl}" class="card-img-top" >
                  <div class="card-body  ">
                     <h3 class="card-title"> ${products[i].title}</h3>
                     <p class="card-price">price : ${products[i].price}</p>
                     <p class="card-catogry"> category : ${products[i].category}</p>
                     <div class="fav">
                        <i class="fas fa-heart"></i>
                        <button class="btn btn-primary" id="btn-remove" onclick="addToCart(${products[i].id})">add to cart</button>
                     </div>
                   </div>
                </div>
             </div> `

  
  }
    }
      productcontainer.innerHTML = y;
    }


}

