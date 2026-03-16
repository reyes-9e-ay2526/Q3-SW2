function discount(){
    let varBudget = document.getElementById("budget").value;
    let varDisc = Number(varBudget * 0.2);

    document.getElementById("disc-area").innerHTML=`
    
        <div class="container text-center mt-5 p-5">
            <h3> Recommended Brands: </h3> <br>
            <button class="btn">Acer</button>
            <button class="btn">Lenovo</button>
            <button class="btn">ASUS</button><br>
            <p>Eligible Discount:<span>${varDisc}</span></p>
        </div>`;
}
function store(){
    document.getElementById("store-area").innerHTML=`
    
        <div class="container mt-3 p-5">
            <h3 class="text-center">Store Location:</h3>
            <p> Makati City: Glorietta 2 </p>
            <p> San Juan City: VMall Greenhills, GH Mall</p>
            <p> Quezon city: Gateway mall, SM North, Trinoma mall </p>
            <p> Taguig City: Market! Market!</p>

    </div>`;
}