export default function mostrarArmas(data) {
    const guns = data.data
    console.log(guns);

    const divMain = document.querySelector("#app")
    console.log(divMain)

    let costo = 0
    const totalBuy = document.createElement("h3")
    totalBuy.id = "costo-compra"
    totalBuy.innerText = "Total de la Compra: " + costo + " Euros"
    app.appendChild(totalBuy)

    guns.forEach(eachGuns => {
        // console.log(eachGuns)
        const containerGun = document.createElement("div") //este div se crea para que, cada nombre este dentro de uno individual
        containerGun.style = 'display: flex; flex-direction: column; align-items: center; margin-bottom: 120px'
        containerGun.id = eachGuns.uuid //esto lo que hace es que cada div individual, tendra un identificador unico

        const boton1 = document.createElement("button")
        boton1.textContent = ("Buy")
        boton1.style = 'margin-bottom: 20px'

        const titleGun = document.createElement("p") //esto va dentro de del div individual
        titleGun.textContent = eachGuns.displayName //aqui se cambia el nombre a cada uno

        const imageGun = document.createElement("img")
        imageGun.src = eachGuns.displayIcon
        
        containerGun.appendChild(boton1)
        containerGun.appendChild(imageGun)
        containerGun.appendChild(titleGun) //se mete el p a cada div individual
        app.appendChild(containerGun) //aqui se mete al div original

        boton1.addEventListener("click", () => {
            costo = costo + eachGuns.shopData.cost
            const totalbuy = document.getElementById("costo-compra")
            totalbuy.innerText = "total de la compra: " + costo

            boton1.innerHTML = "comprado"
            boton1.disabled = true

            const gunsSaved = localStorage.getItem("gunsSaved") || "[]"
            const gunsSavedList = JSON.parse(gunsSaved)//agrego un nuevo elemento 

            gunsSavedList.push(eachGuns.uuid)//agrego un nuevo elemento al arreglo
            localStorage.setItem("Armas guardadas", JSON.stringify(gunsSavedList)) //guardo dentro del localstorage el nuevo array
            
        })
    });
}
