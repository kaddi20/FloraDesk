const form =document.querySelector("#form-ajoute");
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
const btnConfirme=document.querySelector("#btn-confirme");
let idModifier = null;

btnAjoute.addEventListener("click",function(){
    form.reset();
    idModifier=null
    form.classList.remove("hidden");
});

btnAnnuler.addEventListener("click",function(){
    form.classList.add("hidden")
     form.reset();
    idModifier=null;
});


//regex
const regexNom=/^[a-zA-ZÀ-ÿ\s]+$/;
const regexImage=/^https?:\/\/.+/;
const regexPrice=/^\d+(\.\d{1,2})?$/;
const regexQuantity=/^\d+$/;

function validationForm(){
    if(nom.value.trim()===""){
        alert("Le nom est obligatoire.");
        return false;
    }
    if(!regexNom.test(nom.value.trim())){
        alert("Nom invalide!")
        return false;
    }
    if(scientificName.value.trim()===""){
        alert("Le nom scientifique invalide!");
        return false;

    }
    if(category.value===""){
        alert("Choissez une catégorie !");
        return false;

    }
    if(exposition.value.trim()===""){
        alert("L'exposition est obligatoire !");
        return false;
    }
    if(Number(quantity.value)<0 || quantity.value===""){
        alert("La quantité doit etre positive !")
        return false;
    }if(!regexQuantity.test(quantity.value.trim())){
        alert("Quantité invalide");
        return false;
    }
    if(prix.value==="" || Number(prix.value)<0){
        alert("Le prix est obligatoire et doit etre positive!")
        return false;
    }if(!regexPrice.test(prix.value.trim())){
        alert("Prix invalide");
        return false;
    }
    if(watering.value.trim()===""){
        alert("L'arrosage est obligatoire!");
        return false;
    }if(image.value.trim()===""){
        alert("L'image est obligatoire!");
        return false;

    }
    if(!regexImage.test(image.value.trim())){
        alert("URL de l'image invalide!")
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
                const newPlant=plantes.filter(p=>p.id !=btnSupprimer.dataset.id);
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
        form.classList.add("hidden");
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
        form.classList.remove("hidden");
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

