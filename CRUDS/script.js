let discount = document.getElementById("discount");
let category = document.getElementById("category");
let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let count = document.getElementById("count");
let total = document.getElementById("total");
let btn = document.getElementById("btn");
let ads = document.getElementById("ads");

let mood = "create";
let tmp;

//Get Total
function getTotal() {
    if (price.value !== "") {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = "#040";
    } else {
        total.innerHTML = "";
        total.style.background = "#a00d02";
    }
}

//Local Storage
let dataProduct = [];
if (localStorage.product != null) {
    dataProduct = JSON.parse(localStorage.product);
}

//Create And Update
btn.onclick = function () {
    let newProduct = {
        title: title.value.toLowerCase(),
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value.toLowerCase(),
    };
        if (title.value !== "" && price.value !== "" && category.value !== "") {
    
            if (mood === "create") {
    
                if (newProduct.count > 1) {
                    for (let i = 0; i < newProduct.count; i++) {
                        dataProduct.push(newProduct);
                    }
                } else {
                    dataProduct.push(newProduct);
                }
    
            } else {
                dataProduct[tmp] = newProduct;
                mood = "create";
                btn.innerHTML = "Create";
                count.style.display = "block";
            }
    
            localStorage.setItem("product", JSON.stringify(dataProduct));
            clearData();
            showData();
        }
};

//Clear Inputs
function clearData() {
    title.value = "";
    price.value = "";
    taxes.value = "";
    ads.value = "";
    discount.value = "";
    total.innerHTML = "";
    count.value = "";
    category.value = "";
}

//Read Data
function showData() {
    let table = "";

    for (let i = 0; i < dataProduct.length; i++) {
        table += `
        <tr>
            <td>${i}</td>
            <td>${dataProduct[i].title}</td>
            <td>${dataProduct[i].price}</td>
            <td>${dataProduct[i].taxes}</td>
            <td>${dataProduct[i].ads}</td>
            <td>${dataProduct[i].discount}</td>
            <td>${dataProduct[i].total}</td>
            <td>${dataProduct[i].category}</td>
            <td><button onclick="updateData(${i})">Update</button></td>
            <td><button onclick="deleteData(${i})">Delete</button></td>
        </tr>`;
    }

    document.getElementById("tbody").innerHTML = table;
    
    let btnDelete = document.getElementById("deleteAll");
    if (dataProduct.length > 0) {
        btnDelete.innerHTML = `<button onclick="deleteAll()">Delete All (${dataProduct.length})</button>`;
    } else {
        btnDelete.innerHTML = "";
    }
}

showData();

//Delete One
function deleteData(i) {
    dataProduct.splice(i, 1);
    localStorage.product = JSON.stringify(dataProduct);
    showData();
}

//Delete All
function deleteAll() {
    localStorage.clear();
    dataProduct.splice(0);
    showData();
}

//Update
function updateData(i) {
    title.value = dataProduct[i].title;
    price.value = dataProduct[i].price;
    taxes.value = dataProduct[i].taxes;
    ads.value = dataProduct[i].ads;
    discount.value = dataProduct[i].discount;
    category.value = dataProduct[i].category;
    getTotal();
    
    count.style.display = "none";
    btn.innerHTML = "Update";
    mood = "update";
    tmp = i;
}
//search
let searchMood ="title"
function getSearchMood(id){
    let search =document.getElementById("search")
    if(id== "searchTitle"){
        searchMood = "title"
        search.placeholder="Search By Title"
    }else {
        searchMood ="category"
        search.placeholder= "Search By Category"
    }
    search.focus()
    search.value =""                                              
    showData()
}
function searchDAta(value){
    let table= ""
    if(searchMood =="title"){
        for(let i=0 ; i< dataProduct.length;i++){
            if(dataProduct[i].title.includes(value.toLowerCase())){
                table += `
                <tr>
                    <td>${i}</td>
                    <td>${dataProduct[i].title}</td>
                    <td>${dataProduct[i].price}</td>
                    <td>${dataProduct[i].taxes}</td>
                    <td>${dataProduct[i].ads}</td>
                    <td>${dataProduct[i].discount}</td>
                    <td>${dataProduct[i].total}</td>
                    <td>${dataProduct[i].category}</td>
                    <td><button onclick="updateData(${i})">Update</button></td>
                    <td><button onclick="deleteData(${i})">Delete</button></td>
                </tr>`;
            }
    }
}else{
            for(let i=0 ; i< dataProduct.length;i++){
            if(dataProduct[i].category.includes(value.toLowerCase())){
                table += `
                <tr>
                    <td>${i}</td>
                    <td>${dataProduct[i].title}</td>
                    <td>${dataProduct[i].price}</td>
                    <td>${dataProduct[i].taxes}</td>
                    <td>${dataProduct[i].ads}</td>
                    <td>${dataProduct[i].discount}</td>
                    <td>${dataProduct[i].total}</td>
                    <td>${dataProduct[i].category}</td>
                    <td><button onclick="updateData(${i})">Update</button></td>
                    <td><button onclick="deleteData(${i})">Delete</button></td>
                </tr>`;
            }
    }

}
document.getElementById("tbody").innerHTML = table;
}




//clean data


