import { chargerPlant } from "./plants-api.js";
import { afficherCards } from "./ui.js";
import { ajoutePlante } from "./gestion-plantes.js";

const loading=document.querySelector("#charger");
const erreur=document.querySelector("#erreur");

let plantes=[];
function actualiser(){
    afficherCards(plantes);
}

async function demarrerApl() {
    loading.classList.remove("hidden");
    erreur.classList.add("hidden")
    try{
        const data =await chargerPlant();
        plantes=data.plants;

        actualiser();
        ajoutePlante(plantes,actualiser);

    }catch(error){
        erreur.textContent="Erreur lors du chargement";
        erreur.classList.remove("hidden");
        console.log(error);
    }finally{
        loading.classList.add("hidden");
    }
}
demarrerApl()