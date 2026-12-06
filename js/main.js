import { chargerPlant } from "./plants-api.js";
import { afficherCards } from "./ui.js";
import { ajoutePlante } from "./gestion-plantes.js";
import { calculeKpi } from "./kpi.js";
import { chercherVille,getWeather } from "./meteo.js";
import { search,filterPlants,trier} from "./filtres.js";

const loading=document.querySelector("#charger");
const erreur=document.querySelector("#erreur");
const pagination=document.querySelector("#pagination");

const ville=document.querySelector("#autre-ville");
const btnMeteo=document.querySelector("#btn-meteo");
const chargerMeteo=document.querySelector("#charger-meteo");
const erreurMeteo=document.querySelector("#erreur-meteo");
const resultatMeteo=document.querySelector("#result-meteo");
const conseil=document.querySelector("#conseil")

const recherche=document.querySelector("#recherche");
const categorie=document.querySelector("#categorie");
const tri=document.querySelector("#tri");


let plantes=[];
let pageAct=1;
let pageParPage=12;

function actualiser(){
    let resultat=[...plantes];
    resultat=search(resultat,recherche.value);
    resultat=filterPlants(resultat,categorie.value);
    resultat=trier(resultat,tri.value);

    const debut =(pageAct-1)*pageParPage;
    const fin =debut+pageParPage;
    const plantesPage=resultat.slice(debut,fin);


    afficherCards(plantesPage);
    affichePagination(resultat.length);
    calculeKpi(plantes);
}

recherche.addEventListener("input",function(){
    pageAct=1;
    actualiser();
})
categorie.addEventListener("change",function(){
    pageAct=1;
    actualiser();
})
tri.addEventListener("change",function(){
    pageAct=1;
    actualiser();
})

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

function affichePagination(total){
    const totalPage=Math.ceil(total/pageParPage);
    pagination.innerHTML="";
    for(let i=1;i<=totalPage;i++){
        let color="bg-gray-500";
        if(i===pageAct){
            color="bg-green-600";
        }
        pagination.innerHTML+=`
        <button id="page-${i}" class="btn-page px-4 py-2 rounded-lg text-white ${color} cursor-pointer">${i}</button>

        `;
    }
}
pagination.addEventListener("click",function(e){
    if(e.target.classList.contains("btn-page")){
        pageAct=Number(e.target.id.split("-")[1]);
        actualiser();
    }
})


btnMeteo.addEventListener("click",async function () {
    const city= ville.value.trim();
    erreurMeteo.textContent=""
    erreurMeteo.classList.add("hidden");

    resultatMeteo.classList.add("hidden");
    if(city===""){
        erreurMeteo.textContent="choisir une ville";
        erreurMeteo.classList.remove("hidden");
        return;
    
    }
    chargerMeteo.textContent="chargement...";
    chargerMeteo.classList.remove("hidden");
    try{
        const villeData =await chercherVille(city);
        const meteo=await getWeather(villeData.latitude,villeData.longitude);

        document.querySelector("#nom-ville").textContent=villeData.name;
        document.querySelector("#temperature").textContent=meteo.temperature_2m;
        document.querySelector("#vent").textContent=meteo.wind_speed_10m;
        document.querySelector("#pluie").textContent=meteo.precipitation;

        let conseil="Arrosage habituel";
        if(meteo.temperature_2m>=30){
            conseil="Forte chaleur:augmenter l'arrosage";
        }else if(meteo.temperature_2m<=2){
            conseil="Risque de gel:protéger les planes"
        }
        else if(meteo.wind_speed_10m>=40){
            conseil="Vent fort:protéger les plantes fragiles"
        }else if(meteo.precipitation>0){
            conseil="Pluie:réduire l'arrosage";
        }
        document.querySelector("#conseil").textContent=conseil;
        resultatMeteo.classList.remove("hidden");
        
    }catch(error){
        erreurMeteo.textContent="Erreur lors du chargement de la méteo";
        erreurMeteo.classList.remove("hidden");
    }finally{
        chargerMeteo.classList.add("hidden");

    }
    
})


