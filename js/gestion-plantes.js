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

form.classList.add("fixed", "top-1/2", "left-1/2", "-translate-x-1/2", "-translate-y-1/2", "z-50", "w-11/12",);
btnAjoute.addEventListener("click",function(){
    form.classList.remove("hidden");
});

btnAnnuler.addEventListener("click",function(){
    form.classList.add("hidden")
});


//regex
const regexNom=/^[a-zA-ZÀ-ÿ\s]+$/;
const regexImage=/^https?:\/\/.+/;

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
    }
    if(prix.value==="" || Number(prix.value)<0){
        alert("Le prix est obligatoire et doit etre positive!")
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
    form.addEventListener("submit",function(e){
        e.preventDefault();
        if(!validationForm()) return;

        const newPlant={
            id:Date.now(),
            name:nom.value,
            scientificName:scientificName.value,
            category:category.value,
            quantity:Number(quantity.value),
            price:Number(prix.value),
            watering:watering.value,
            image:image.value
        };

        plantes.push(newPlant);
        actualiser();
        form.reset();
        form.classList.add("hidden");
    });
}