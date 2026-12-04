import { chargerPlant } from "./plants-api.js";
import { afficherCards } from "./ui.js";
import { ajoutePlante } from "./gestion-plantes.js";
import { calculeKpi } from "./kpi.js";
import { getCityCoordinate,getWeather } from "./meteo.js";

const loading=document.querySelector("#charger");
const erreur=document.querySelector("#erreur");
const pagination=document.querySelector("#pagination");

const ville=document.querySelector("#autre-ville");
const btnMeteo=document.querySelector("#btn-meteo");
const chargerMeteo=document.querySelector("#charger-meteo");
const erreurMeteo=document.querySelector("#erreur-meteo");
const resultatMeteo=document.querySelector("#result-meteo");

let plantes=[];
let pageAct=1;
let pageParPage=12;

function actualiser(){
    const debut =(pageAct-1)*pageParPage;
    const fin =debut+pageParPage;
    const plantesPage=plantes.slice(debut,fin);

    afficherCards(plantesPage);
    affichePagination();
    calculeKpi(plantes);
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

function affichePagination(){
    const totalPage=Math.ceil(plantes.length/pageParPage);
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
    resultatMeteo.classList.add("hidden");
    if(city===""){
        erreurMeteo.textContent="choisir une ville";
        return;
    
    }
    chargerMeteo.textContent="chargement...";
    chargerMeteo.classList.remove("hidden");
    try{
        const villeData =await getCityCoordinate(city);
        const meteo=await getWeather(villeData.latitude,villeData.longitude);

        document.querySelector("#nom-ville").textContent=villeData.name;
        document.querySelector("#temperature").textContent=meteo.temperature_2m;
        document.querySelector("#vent").textContent=meteo.wind_speed_10m;
        document.querySelector("#pluie").textContent=meteo.precipitation;
        resultatMeteo.classList.remove("hidden");
        
    }catch{
        erreurMeteo.textContent="Erreur lors du chargement de la méteo";
    }
    chargerMeteo.classList.add("hidden");
    
})


