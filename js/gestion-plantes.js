const form =document.querySelector("#form-ajoute");
const modal=document.querySelector("#modal");
const nom=document.querySelector("#name")
const scientificName=document.querySelector("#scientificName");
const category=document.querySelector("#category");
const exposition=document.querySelector("#exposition");
const quantity=document.querySelector("#quantity");
const prix=document.querySelector("#price");
const watering =document.querySelector("#watering");
const image= document.querySelector("#image");

const btnAjoute=document.querySelector("#btn-ajoute");
const btnAnnuler=document.querySelector("#btn-annuler")
const cards=document.querySelector("#cards");

let idModifier = null;

const regexNom=/^[a-zA-ZÀ-ÿ\s'-]{2,60}$/;
const regexImage=/^https?:\/\/.+/;
const regexPrice=/^\d+(\.\d{1,2})?$/;
const regexQuantity=/^\d+$/;

btnAjoute.addEventListener("click",function(){
    form.reset();
    idModifier=null
    modal.classList.remove("hidden");
});

btnAnnuler.addEventListener("click",function(){
    modal.classList.add("hidden")
     form.reset();
    idModifier=null;
});


function validationForm(){
    if(!regexNom.test(nom.value.trim())){
        alert("Nom invalide!")
        return false;
    }
    if(scientificName.value.trim()===""){
        alert("Le nom scientifique obligatoire!");
        return false;

    }
    if(category.value===""){
        alert("Choissez une catégorie !");
        return false;

    }
    if(exposition.value===""){
        alert("L'exposition est obligatoire !");
        return false;
    }
    if(!regexQuantity.test(quantity.value.trim())){
        alert("Quantité invalide");
        return false;
    }
    if(!regexPrice.test(prix.value.trim()) || Number(prix.value)<=0){
        alert("Prix invalide");
        return false;
    }
    if(watering.value===""){
        alert("L'arrosage est obligatoire!");
        return false;
    }
    if(!regexImage.test(image.value.trim())){
        alert("l'image invalide!")
        return false;
    }
    return true;
}

//ajouter une plante
export function ajoutePlante(plantes,actualiser){
    cards.addEventListener("click", (e)=>{
        const btnModifier=e.target.closest(".modifier");
        const btnSupprimer=e.target.closest(".supprimer");

        if(btnModifier){
            modifierPlante(plantes,btnModifier.dataset.id);
        }

        if(btnSupprimer){
            if(confirm("supprimer?")){
                const idSupp=btnSupprimer.dataset.id;
                const newPlant=plantes.filter(p=>p.id!=idSupp);
                plantes.length =0;
                plantes.push(...newPlant);
                actualiser();
            }
        }
    });

    form.addEventListener("submit",function(e){
        e.preventDefault();
        if(!validationForm()) return;
        if(idModifier!==null){
            saveMofication(plantes);
        }
        else{
            plantes.push({

                id:Date.now(),
                name:nom.value,
                scientificName:scientificName.value,
                category:category.value,
                exposition: exposition.value,
                quantity:Number(quantity.value),
                price:Number(prix.value),
                watering:watering.value,
                image:image.value
             })
        }

        actualiser();
        form.reset();
        idModifier=null;
        modal.classList.add("hidden");
    });
}

function modifierPlante(plantes,id){
    const plante=plantes.find(p=>p.id==id);
    if(plante){
        nom.value=plante.name;
        scientificName.value=plante.scientificName;
        category.value=plante.category;
        exposition.value=plante.exposition;
        quantity.value=plante.quantity;
        prix.value=plante.price;
        watering.value=plante.watering;
        image.value=plante.image;
        idModifier=id;
        modal.classList.remove("hidden");
    }
}
function saveMofication(plantes){
    const plante=plantes.find(p=>p.id==idModifier);
    if(plante){
        plante.name=nom.value.trim();
        plante.scientificName=scientificName.value.trim();
        plante.category=category.value;
        plante.exposition=exposition.value;
        plante.quantity=Number(quantity.value);
        plante.price=Number(prix.value);
        plante.watering=watering.value;
        plante.image=image.value;
    }
}

