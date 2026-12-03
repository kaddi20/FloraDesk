const cards=document.querySelector("#cards");
const vide=document.querySelector("#vide");

export function afficherCards(plantes){

    cards.innerHTML=plantes.map(plant=>{
        let stock ="";
        if(plant.quantity<=5){
            stock='<span class="text-white bg-red-600 text-xs px-2 py-1 rounded-lg">Stock critique</span>';
        }
    return`
    <div class="border border-gray-200 rounded-xl p-4 shadow-sm g">
    <div class="relative">
    <img src="${plant.image}" alt="${plant.name}" class="w-full h-48 object-cover rounded-lg">
    <div class="absolute top-2 right-2">${stock}</div>
    </div>
    <h2 class="text-xl font-bold mt-3">${plant.name}</h2>
    <p class="text-gray-500">${plant.scientificName}</p>
    <p class="text-green-800">${plant.category}</p>
    <p class="text-xs text-gray-700">Quantité: ${plant.quantity}</p>
    <p class="font-bold text-2xl"> ${plant.price} DH</p>
    <div class="flex gap-2 mt-4">
    <button data-id="${plant.id}" class="modifier bg-blue-600 text-white px-4 py-2 rounded-lg">Modifier</button>
    <button data-id="${plant.id}" class="supprimer bg-red-600 text-white px-4 py-2 rounded-lg">Supprimer</button>
    </div>
    </div>
    `;
    }).join("");
}
