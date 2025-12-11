const items ={
    item1: [
        "https://glowlab.co.nz/cdn/shop/files/Front_da554759-cb2b-4694-9f20-369bfc8f145a.png?v=1713189193",
        "Glow lab",
        "99.99$",
        "Lorem ipsum dolor sit amet consectetur adipisicing elit."
    ],
    item2: [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbxJ_poKAOsze871CD4_soXEA8qGNJdJiPNw&s",
        "Foam",
        "69.99$",
        "Make your face smooth, clean and fresh"
    ],
    item3: [
        "https://flyingcart.pk/cdn/shop/files/TheHealthHealerNightCreamBRIGHTWHITECLEARSKINForallskintypes2.jpg?v=1728888042",
        "Night Cream",
        "25.99$",
        "You use it only and night before go to bed"
    ],
    item4: [
        "https://hips.hearstapps.com/hmg-prod/images/best-night-creams-66e8131958e55.png?crop=0.383xw:0.766xh;0.317xw,0.135xh&resize=640:*",
        "Over Lays",
        "59.99$",
        "Lorem ipsum dolor sit amet consectetur adipisicing elit."
    ],
};


const rowCard = document.getElementById("rowCard");
console.log(rowCard);
rowCard.innerHTML="";
const keys = Object.keys(items);
for(let i =0; i< keys.length; i++){
    rowCard.innerHTML +=
    `<div style="width: 300px; height: 600px; margin-left: 40px;  "
          class="card col-xl-3 col-lg-4 col-md-6 col-sm-12 mt-4 shadow-lg "
    >
        <div style="width: 100%; height: 40%;"
        class="card-img d-flex justify-content-center shadow-lg mt-3"
    >
        <img style="width: 80%; height: 80%;" 
            src="${items[keys[i]][0]}" 
            alt="">
        

    </div>
        <div style="width: 100%; height: 40%; " class="card-body">
            <h3 style="font-family: serif; font-weight: bold; font-size:25px; margin-top:-30px;  " class="text-center mt-2">${items[keys[i]][1]}</h3>
                <h3 style="font-size:20px;" class="text-center mt-1">${items[keys[i]][2]}</h3>
                <p style="font-family: serif; font-weight: bold; font-size: 12px; " class="text-center px-3">${items[keys[i]][3]}</p>
            
        </div>
        <div style="width: 100%; height: 20%; " class="card-footer">
            <button style="width: 100%; height: 100%;" class="btn btn-outline-success">VIEW</button>
        </div>
    </div>`;
}

