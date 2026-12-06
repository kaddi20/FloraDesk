export function search(plant,mot){
    mot=mot.toLowerCase().trim();
    return plant.filter(p=> 
        p.name.toLowerCase().includes(mot)||p.scientificName.toLowerCase().includes(mot))
}

export function filterPlants(plantes,categorie){
    if(categorie==="tout") return plantes;
    return plantes.filter(p=>p.category===categorie)
}

export function trier(plantes,choix){
    if(choix==="nom-az"){
        plantes.sort((a,b)=>a.name.localeCompare(b.name));

    }else if(choix==="nom-za"){
        plantes.sort((a,b)=>b.name.localeCompare(a.name));

    }else if(choix==="prix"){
        plantes.sort((a,b)=>a.price-b.price);

    }else if(choix==="prix-decr"){
        plantes.sort((a,b)=>b.price-a.price);

    }else if(choix==="quantite"){
        plantes.sort((a,b)=>a.quantity-b.quantity);

    }
    return plantes;
}