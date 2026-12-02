let crudcontainer=document.getElementById("crud")
let ajouter=document.getElementById("ajouter")
 export function showcontext(){
ajouter.addEventListener("click",()=>{
    crudcontainer.innerHTML=`<section class="flex flex-col py-3">
    <label for="nom">Enter Nom</label>
    <input id="nom" type="text">
     </section>`

})

}