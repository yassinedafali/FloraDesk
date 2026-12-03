export function filteres(plantes, affichage, vois) {

    const search = document.getElementById("chercheplantes");
    const filter = document.getElementById("filter-container");
    const tri=document.getElementById("Tri-plantes")
    console.log(tri)

   // Obtenir les catégories uniques
    function filtraje() {

        let result = plantes.map(e => e.category);

        result = [...new Set(result)];

        filter.innerHTML = `<option value="">Toutes les catégories</option>`;

        for (let i = 0; i < result.length; i++) {

            let option = new Option(result[i], result[i]);

            filter.appendChild(option);
        }
    }

// Filtrer les plantes
    function filters() {

        let recherche = search.value.trim().toLowerCase();
        let value = filter.value;

        let resultats = plantes.filter(e => {

            let name = (e.name || "").toLowerCase();
            let scientificName = (e.scientificName || "").toLowerCase();

            return (
                (name.includes(recherche) ||
                 scientificName.includes(recherche)) &&
                (value === e.category)
            );

        });

        if (vois.value === "voistout") {
            affichage(resultats.length - 1, resultats);
        } else {
            affichage(5, resultats);
        }
    }

    // Initialiser les catégories
    filtraje();

    // Événements
    search.addEventListener("input", filters);
    filter.addEventListener("change", filters);
    vois.addEventListener("change", filters);
    tri.addEventListener("change",sorting)
    function sorting(){
         const sortedNames = [...plantes].sort((a, b) => a.name.localeCompare(b.name));
          const sortedNamesZA = [...plantes].sort((a, b) => b.name.localeCompare(a.name));
        const croissanteprice=[...plantes].sort((a, b)=> b.price-a.price);
    let dec=[...plantes].sort((a, b)=> a.price - b.price);
    let quantite=[...plantes].sort((a,b)=>b.quantity-a.quantity);
    let quantitdec=[...plantes].sort((a,b)=>a.quantity-b.quantity);
   
   
    
      
           let test=false
            if(tri.value==="A-Z"){
               test=true
                }
                if(vois.value==="voismois" && test){
                    affichage(5,sortedNames)
                }
                else if(vois.value==="voistout" && test){
                    affichage(sortedNames.length-1,sortedNames)
                }

                   let test1=false
            if(tri.value==="Z-A"){
               test1=true
                }
                if(vois.value==="voismois" && test1){
                    affichage(5,sortedNamesZA)
                }
                else if(vois.value==="voistout" && test1){
                    affichage(sortedNamesZA.length-1,sortedNamesZA)
                }
                       let test2=false
            if(tri.value==="price-croissant"){
               test2=true
                }
                if(vois.value==="voismois" && test2){
                    affichage(5,croissanteprice)
                }
                else if(vois.value==="voistout" && test2){
                    affichage(croissanteprice.length-1,croissanteprice)
                }
                let test3=false
            if(tri.value==="price-decroissant"){
               test3=true
            }
                if(vois.value==="voismois" && test3){
                    affichage(5,dec)
                }
                else if(vois.value==="voistout" && test3){
                    affichage(dec.length-1,dec)
                }
                  let test4=false
            if(tri.value==="QuantitéC"){
               test4=true
            }
                if(vois.value==="voismois" && test4){
                    affichage(5,quantite)
                }
                else if(vois.value==="voistout" && test4){
                    affichage(quantite.length-1,quantite)
                }
                      let test5=false
            if(tri.value==="QuantitéD"){
               test5=true
            }
                if(vois.value==="voismois" && test5){
                    affichage(5,quantitdec)
                }
                else if(vois.value==="voistout" && test5){
                    affichage(quantitdec.length-1,quantitdec)
                }
            }
        }    
        
                

         
    

