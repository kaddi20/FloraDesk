export function search(plant,mot){
    mot=mot.toLowerCase().trim();
    return plant.filter(p=> 
        p.name.toLowerCase().includes(mot)||p.scientificName.toLowerCase().includes(mot))
}

export function filterPlants(plantes,categorie){
    if(categorie==="tout") return plantes;
    return plantes.filter(p=>p.category===categorie)
}