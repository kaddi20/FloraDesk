import { chargerPlant } from "./plants-api.js";
import { afficherCards } from "./ui.js";
async function demarrerApl() {
    try{
        const plants =await chargerPlant();
        afficherCards(plants.plants);
    }catch(error){
        console.log(error)
    }  
}
demarrerApl()