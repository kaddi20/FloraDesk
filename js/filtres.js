export function search(plant,mot){
    mot=mot.toLowerCase().trim();
    return plant.filter(p=> 
        p.name.toLowerCase().includes(mot)||p.scientificName.toLowerCase().includes(mot))
}

//filtre
export function filterPlants(plant,categorie){
    if(categorie==="tout"){
        return plant;
    }
    return plant.filter(p=>p.category===categorie)
}
//tri
export function trier(plant,choix){
    if(choix==="nom-az"){
        plant.sort((a,b)=>a.name.localeCompare(b.name));

    }else if(choix==="nom-za"){
        plant.sort((a,b)=>b.name.localeCompare(a.name));

    }else if(choix==="prix"){
        plant.sort((a,b)=>a.price-b.price);

    }else if(choix==="prix-decr"){
        plant.sort((a,b)=>b.price-a.price);

    }else if(choix==="quantite"){
        plant.sort((a,b)=>a.quantity-b.quantity);

    }
    return plant;
}