export function calculeKpi(plantes){
    const total=plantes.length;
    const stock =plantes.reduce((s,p)=>{
        return s+ p.quantity;
    },0);
    const prix=plantes.reduce((s,p)=>{
        return s+(p.quantity*p.price);
    },0);
    const critique = plantes.filter(p => p.quantity <= 5).length;
    document.querySelector("#total-plants").textContent=total;
    document.querySelector("#qte-totale").textContent=stock;
    document.querySelector("#val-totale").textContent=prix+ " DH";
    document.querySelector("#stock-criti").textContent=critique;
}