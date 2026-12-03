
let ajouter = document.getElementById("ajouter");
let close = document.getElementById("close-modal");
let modal = document.getElementById("modal");
let erourname=document.getElementById("erour-name")
let name=document.getElementById("name")
let scientificName=document.getElementById("scientificName")
let erourscientificName=document.getElementById("")


export function openmodal() {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  document.body.classList.add("overflow-hidden");
}

export function closemodal() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
     document.body.classList.remove("overflow-hidden");
}

export function initModal() {

    ajouter.addEventListener("click", openmodal);

    close.addEventListener("click", closemodal);

    modal.addEventListener("click", e => {
        if (e.target === modal) {
            closemodal();
        }
    });
}
