export async function chargerPlant(){
    const response= await fetch("data/plants.json");
    if(!response.ok){
        throw new Error("Erreur de chargement");
    }
    const data= await response.json();
    return data;
}