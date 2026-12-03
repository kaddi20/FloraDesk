import { chargerPlant } from "./plants-api.js";
import { afficherCards } from "./ui.js";

const loading=document.querySelector("#charger");
const erreur=document.querySelector("#erreur");
async function demarrerApl() {
    loading.classList.remove("hidden");
    erreur.classList.add("hidden")
    try{
        const plants =await chargerPlant();
        afficherCards(plants.plants);
    }catch(error){
        erreur.textContent="Erreur lors du chargement";
        erreur.classList.remove("hidden");
        console.log(error);
    }finally{
        loading.classList.add("hidden");
    }
}
demarrerApl()