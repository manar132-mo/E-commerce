 let productcontainer = document.querySelector(".products");

 let cartpro =JSON.parse(localStorage.getItem("cartproduct"));

 if(cartpro){

    cartitem()
 }

 function cartitem(){
    let y = cartpro.map((item) => {
    return `  <div class="product-item  col-4">
            <div class="card" style="width: 20rem;">
               <img src="${item.imgurl}" class="card-img-top" >
              <div class="card-body  ">
                 <h3 class="card-title"> ${item.title}</h3>
                 <p class="card-price">price : ${item.price}</p>
                 <p class="card-catogry"> category : ${item.category}</p>
                 <div class="fav">
                    <i class="fas fa-heart"></i>
                    <button class="btn btn-danger" onclick="remove(${item.id})" id="btn-remove" >Remove from cart</button>
                 </div>
               </div>
            </div>
         </div> `
   })


// let item ="";
   productcontainer.innerHTML = y.join();

   //     for(item=0 ; i< cartpro.length ; item++){

   //      if(cartpro[item].id ==item.id){
   //          console.log(item)
   //      }
   //  }

 }




let productfav =document.querySelector(".products-fav");
 let favpro =JSON.parse(localStorage.getItem("favicon"));
 
//  console.log(favpro);

 if(favpro){
 console.log(favpro);

favtitem()
   }

  function favtitem(){

    let o = favpro.map((icon) => {
    return `  <div class="product-item  col-4">
            <div class="card" style="width: 20rem;">
               <img src="${icon.imgurl}" class="card-img-top" >
              <div class="card-body  ">
                 <h3 class="card-title"> ${icon.title}</h3>
                 <p class="card-price">price : ${icon.price}</p>
                 <p class="card-catogry"> category : ${icon.category}</p>
                 <div class="fav">
                    <i class="fas fa-heart"  style="color:red" onclick ="removefav(${icon.id})"></i>
                    <button class="btn btn-primary" id="btn-remove" >Add to cart</button>
                 </div>
               </div>
            </div>
         </div> `
    })
   console.log(o)
     productfav.innerHTML = o.join("");
   }


  function removefav(id){
 for( i=0; i < favpro.length ; i++){
   if (favpro[i].id===id){
      
      favpro.splice( favpro[i] , 1)

      // continue;
        localStorage.favicon= JSON.stringify(favpro);
  favtitem()
   }
 
 }

 }
 


  function remove(id){
 for( i=0; i < cartpro.length ; i++){
   if (cartpro[i].id===id){
      
      cartpro.splice( cartpro[i] , 1)

      // continue;
        localStorage.cartproduct= JSON.stringify(cartpro);
   cartitem()
   }
 
 }

 }