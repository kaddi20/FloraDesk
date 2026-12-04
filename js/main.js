import { chargerPlant } from "./plants-api.js";
import { afficherCards } from "./ui.js";
import { ajoutePlante } from "./gestion-plantes.js";
import { calculeKpi } from "./kpi.js";

const loading=document.querySelector("#charger");
const erreur=document.querySelector("#erreur");
const pagination=document.querySelector("#pagination");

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