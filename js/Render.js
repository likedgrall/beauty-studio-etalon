import Store from "./shopStore.js";

const cardList = document.querySelector(".card-list");
let checkedCategoriesList = [];
let checkedBrendsList = [];

function cardListRender(categories, brends) {
    
    console.log(cardChoicedSaved)
    cardList.innerHTML = "";
    if (categories.length == 0 && brends.length == 0) { // ничего не выбрано
        for (let i = 0; i < Store.length; i++) {
            const cardInfo = Store[i];
            const cardDiv = document.createElement("div");
            cardDiv.className = "card";
            cardDiv.innerHTML = `
                <div class="card__photo">
                    <img src="../img/Товары/${cardInfo.img}.png" alt="">
                </div>
                <div class="card__info">
                    <div class="card__info-name">
                        <h3>${cardInfo.name}</h3>
                        <span>${cardInfo.cost} ₽</span>
                    </div>
                    <div class="card-detailes">
                        <p>Категория: <span>${cardInfo.type}</span></p>
                        <p>Бренд: <span>${cardInfo.brend}</span></p>
                    </div>
                    <div class="card__info-button">
                        <button class="shop-case-button">В корзину</button>
                        <button class="buy-button">Купить</button>
                    </div>
                </div>
                `

            cardList.appendChild(cardDiv);
        }
    } else if (categories.length !== 0 && brends.length == 0) { // выбрано категория
        for (let i = 0; i < Store.length; i++) {
            const cardInfo = Store[i];
            if (categories.includes(cardInfo.type) == true) {
                const cardDiv = document.createElement("div");
                cardDiv.className = "card";
                cardDiv.innerHTML = `
                <div class="card__photo">
                    <img src="../img/Товары/${cardInfo.img}.png" alt="">
                </div>
                <div class="card__info">
                    <div class="card__info-name">
                        <h3>${cardInfo.name}</h3>
                        <span>${cardInfo.cost} ₽</span>
                    </div>
                    <div class="card-detailes">
                        <p>Категория: <span>${cardInfo.type}</span></p>
                        <p>Бренд: <span>${cardInfo.brend}</span></p>
                    </div>
                    <div class="card__info-button">
                        <button class="shop-case-button">В корзину</button>
                        <button class="buy-button">Купить</button>
                    </div>
                </div>
                `
                cardList.appendChild(cardDiv);
            }
        }
    } else if (categories.length == 0 && brends.length !== 0) { // выбран бренд
        for (let i = 0; i < Store.length; i++) {
            const cardInfo = Store[i];
            if (brends.includes(cardInfo.brend) == true) {
                const cardDiv = document.createElement("div");
                cardDiv.className = "card";
                cardDiv.innerHTML = `
                <div class="card__photo">
                    <img src="../img/Товары/${cardInfo.img}.png" alt="">
                </div>
                <div class="card__info">
                    <div class="card__info-name">
                        <h3>${cardInfo.name}</h3>
                        <span>${cardInfo.cost} ₽</span>
                    </div>
                    <div class="card-detailes">
                        <p>Категория: <span>${cardInfo.type}</span></p>
                        <p>Бренд: <span>${cardInfo.brend}</span></p>
                    </div>
                    <div class="card__info-button">
                        <button class="shop-case-button">В корзину</button>
                        <button class="buy-button">Купить</button>
                    </div>
                </div>
                `
                cardList.appendChild(cardDiv);
            }
        }
    } else if (categories.length !== 0 && brends.length !== 0) { // все выбрано
        for (let i = 0; i < Store.length; i++) {
            const cardInfo = Store[i];
            if (categories.includes(cardInfo.type) == true && brends.includes(cardInfo.brend) == true) {
                const cardDiv = document.createElement("div");
                cardDiv.className = "card";
                cardDiv.innerHTML = `
                <div class="card__photo">
                    <img src="../img/Товары/${cardInfo.img}.png" alt="">
                </div>
                <div class="card__info">
                    <div class="card__info-name">
                        <h3>${cardInfo.name}</h3>
                        <span>${cardInfo.cost} ₽</span>
                    </div>
                    <div class="card-detailes">
                        <p>Категория: <span>${cardInfo.type}</span></p>
                        <p>Бренд: <span>${cardInfo.brend}</span></p>
                    </div>
                    <div class="card__info-button">
                        <button class="shop-case-button">В корзину</button>
                        <button class="buy-button">Купить</button>
                    </div>
                </div>
                `
                cardList.appendChild(cardDiv);
            }
        }
    }
}

// cardListRender(categories = ["Уход для лица", "Маски для лица"], brends = ["Stella Marina"]);
cardListRender(checkedCategoriesList, checkedBrendsList);

const filterListUlAll = document.querySelectorAll(".filter-item ul");
for (let i = 0; i < filterListUlAll.length; i++) {
    const ulId = filterListUlAll[i].id;
    FilterItemRender(ulId, filterListUlAll[i]);
}


function FilterItemRender(id, ul) {
    let filterListStore = [];

    for (let i = 0; i < Store.length; i++) {
        const filterDate = Store[i][id];
        const filterListStoreBool = filterListStore.includes(filterDate);
        if (filterListStoreBool == false) {
            filterListStore.push(filterDate);
        }
    }
    for (let i = 0; i < filterListStore.length; i++) {
        const filterLi = document.createElement("li");
        filterLi.innerHTML = `
            <input id="${i + id}" type="checkbox">
            <label for="${i + id}">${filterListStore[i]}</label>
        `;
        ul.appendChild(filterLi);
    }
}

const checkFilterCategories = document.querySelectorAll(".filter-item #type input");
const checkFilterBrends = document.querySelectorAll(".filter-item #brend input");
const buttonReset = document.querySelector(".filter-buttons .reset");
const buttonChanges = document.querySelector(".filter-buttons .changes");
buttonReset.onclick = function () {
    checkedCategoriesList = [];
    checkedBrendsList = [];
    cardListRender(checkedCategoriesList, checkedBrendsList);
    for (let i = 0; i < checkboxFilterAll.length; i++) {
        checkboxFilterAll[i].checked = false;
        buttonReset.classList.remove("reset_active")
        buttonChanges.classList.remove("changes_active")
    }
}
buttonChanges.onclick = function () {
    buttonReset.classList.remove("reset_active");
    buttonChanges.classList.remove("changes_active");
    cardListRender(checkedCategoriesList, checkedBrendsList);
}

function Test(checks, filterName) {
    for (let i = 0; i < checks.length; i++) {
        checks[i].oninput = function () {
            let checkedFilterName = [];
            buttonReset.classList.add("reset_active");
            buttonChanges.classList.add("changes_active");
            for (let k = 0; k < checks.length; k++) {
                if (checks[k].checked) {
                    const checkName = checks[k].parentNode.querySelector("label").innerText;
                    checkedFilterName.push(checkName);
                }
            }
            if (filterName == 'categories') {
                checkedCategoriesList = checkedFilterName;
            }
            else if (filterName == 'brends') {
                checkedBrendsList = checkedFilterName;
            }
        }
    }
}
Test(checkFilterCategories, 'categories');
Test(checkFilterBrends, 'brends');

const filterItemsSpan = document.querySelectorAll(".filter-item span")
const filterItemsAll = document.querySelectorAll(".filter-item");
const checkboxFilterAll = document.querySelectorAll(".filter-item input[type='checkbox']")

for (let i = 0; i < filterItemsSpan.length; i++) {
    filterItemsSpan[i].onclick = function () {
        filterItemsAll[i].classList.toggle("filter-item_open");
    }
}



