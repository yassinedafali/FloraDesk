export function total(plante){
    const tolalcontainr=document.getElementById("total-references")
let totalQu = plante.filter(e => e.quantity > 0)

  tolalcontainr.textContent=`${totalQu.length}`
  const quntitetotal=document.getElementById("total-quantity")
  let totalq =totalQu.reduce((acc, item) => acc + item.quantity, 0)
quntitetotal.textContent=`${totalq}`
const totalprice=document.getElementById("total-value")


const haveQuentite=plante.filter(e=>e.quantity>0)
console.log(haveQuentite)

let pricet=haveQuentite.reduce((acc, item) => acc + item.price*item.quantity, 0)
totalprice.textContent=`${pricet} DH`
}