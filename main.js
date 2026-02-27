function buttonDiscount (){
    let budger = document.getElementById("amount").value;
    let percentoff = Number(budger * .2)

    document.getElementById("capas").innerHTML =`
            <div class="container bg-secondary rounded mt-5">
            <h4 class="text-white">Recommended Brands:</h4>
            <button class="btn btn-primary mt-3">Acer</button>
            <button class="btn btn-primary mt-3">HP/button>
            <button class="btn btn-primary mt-3">lenovo</button>

            <p class="text-light">Elligible discount: <span class="bg-dark">${percentoff}</span></p>
        </div>`;
}

function storeloc(){ 
    document.getElementById("kfc").innerHTML =`
        <div class="container bg-secondary rounded mt-5">
            <h4 class="text-white">Store branches:</h4>

            <h5 class="text-warning mt-3>Acer</h5> 
            <p class="text-warning"> ACER Concept Store Greenhills</p>
            <p class="text-warning"> ACER Flagship Store SM Megamall</p>

            <h5 class="text-warning mt-3>HP</h5> 
            <p class="text-warning"> HP World SM Megamall Edsa </p>
            <p class="text-warning"> HP World Greenhills Mall</p>
            
            <h5 class="text-warning mt-3>Lenovo</h5> 
            <p class="text-warning"> Lenovo @ LES - MegaMall</p>
            <p class="text-warning"> Lenovo Service Center - SM Megamall</p>

           
       
        </div>`;  
}
