export function search(plant,mot){
    mot=mot.toLowerCase().trim();
    return plant.filter(p=> 
        p.name.toLowerCase().includes(mot)||p.scientificName.toLowerCase().includes(mot))
}