let Store = {
    ServiceList: [
        {
            name: "Инъекционная косметология лица",
            img: "./img/Услуги/faceKosmetology.jpg"
        },
        {
            name: "Нитевой Фейслифтинг",
            img: "./img/Услуги/faceLifting.jpg"
        },
        {
            name: "Контурная пластика",
            img: "./img/Услуги/contrPlastic.jpg"
        },
        {
            name: "Комплексные уходы для лица",
            img: "./img/Услуги/komplecsFace.jpg"
        },
        {
            name: "Массажи ручные и аппаратные",
            img: "./img/Услуги/massage.jpg"
        },
        {
            name: "Аппаратные методики",
            img: "./img/Услуги/aparatMetodika.jpg"
        },
        {
            name: "Депиляция",
            img: "./img/Услуги/depilation.jpg"
        },
        {
            name: "Консультация",
            img: "./img/Услуги/konsultation.jpg"
        }
    ],
    MasterList: [          
        {
            imgSrc: "./img/другое/Elvira.jpg",
            name: "Макарова Эльвира",
            proffesion: "Медсестра в косметологии",
        },
        {
            imgSrc: "./img/другое/Yankovskaya.jpg",
            name: "Янковская Юлия",
            proffesion: "Медсестра в косметологии",
        },
        {
            imgSrc: "./img/другое/SmirnovaOlga.jpg",
            name: "Смирнова Ольга",
            proffesion: "Медсестра в косметологии",
        },
    ],
    PriceList: [
        {
            mainName: "Массажный сервис",
            priceDetailedList: [
                {
                    name: "Классический лицо",
                    cost: "2277₽"
                }, 
                {
                    name: "Классический лицо с ворот. зоной",
                    cost: "3000₽"
                }, 
                {
                    name: "Асахи лицо",
                    cost: "2240₽"
                },           
                {
                    name: "Асахи с воротниковой зоной",
                    cost: "3000₽"
                },
                {
                    name: "Миофасцальный массаж лицо",
                    cost: "2415₽"
                },          
                {
                    name: "Шарм лицо",
                    cost: "2350₽"
                },
                {
                    name: "Шарм тело",
                    cost: "2250₽"
                }, 
            ]
        },
        {
            mainName: "Процедура чистки лица",
            priceDetailedList: [
                {
                    name: "Мануальная",
                    cost: "4715₽"
                },
                {
                    name: "Комбинированная",
                    cost: "4830₽"
                },
                {
                    name: "Ультразвуковая",
                    cost: "3220₽"
                },
                {
                    name: "Ультразвук. чистка+альгинат. маска",
                    cost: "4370₽"
                },
                {
                    name: "Консультация косметолога",
                    cost: "920₽"
                },
                {
                    name: "Азот",
                    cost: "650₽"
                },
                {
                    name: "Инъекции консультация",
                    cost: "460₽"
                },
            ]
        },
        {
            mainName: "Вакуумный массаж",
            priceDetailedList: [ 
                {
                    name: "Вакуумный массаж лицо",
                    cost: "2260₽"
                },
                {
                    name: "Лицо с воротниковой зоной",
                    cost: "3000₽"
                },
                {
                    name: "Воротниковая зона",
                    cost: "940₽"
                },
            ]
        },
        {
            mainName: "Электропроцедуры",
            priceDetailedList: [
                {
                    name: "Микротоки",
                    cost: "2590₽"
                },   
                {
                    name: "Ультразвук",
                    cost: "2070₽"
                },   
                {
                    name: "Ультразвук для век",
                    cost: "1780₽"
                },     
                {
                    name: "Ультразвук тела одна зона",
                    cost: "1150₽"
                }, 
                {
                    name: "Электропорация",
                    cost: "2820₽"
                },  
                {
                    name: "Электропорация шея",
                    cost: "2090₽"
                },   
                {
                    name: "Электростатический массаж",
                    cost: "2590₽"
                }, 
            ]
        },
        {
            mainName: "РФ Лифтинг",
            priceDetailedList: [
                {
                    name: "Лицо+шея+Декольте",
                    cost: "2910₽"
                }, 
                {
                    name: "Лицо, шея",
                    cost: "2450₽"
                },   
                {
                    name: "Лицо",
                    cost: "1185₽"
                },  
                {
                    name: "1 зона на лице",
                    cost: "1900₽"
                },  
                {
                    name: "РФ Тела 1 зона",
                    cost: "1470₽"
                },  
            ]
        },
        {
            mainName: "Брови и ресницы", 
            priceDetailedList: [
                {
                    name: "Коррекция бровей",
                    cost: "230₽"
                },
                {
                    name: "Оформление бровей",
                    cost: "575₽"
                },
                {
                    name: "Окраска бровей",
                    cost: "860₽"
                },
                {
                    name: "Окраска ресниц",
                    cost: "860₽"
                },
            ]
        },
        {
            mainName: "Мезотерапия лицо",
            priceDetailedList: [
                {
                    name: "Лицо+шея+Делькольте",
                    cost: "4712₽+препарат"
                },   
                {
                    name: "Лицо+шея",
                    cost: "4025₽+препарат"
                },    
                  
                {
                    name: "Лицо",
                    cost: "3680₽+препарат"
                },      

                {
                    name: "Шея+Делькольте",
                    cost: "3100₽+препарат"
                },

                {
                    name: "Лоб или глаза или кисти рук",
                    cost: "2230₽+препарат"
                },

                {
                    name: "Подбородок",
                    cost: "1345₽+препарат"
                },
                {
                    name: "Волосистая часть головы",
                    cost: "1760₽+препарат"
                },
            ]
        },
        {
            mainName: "Мезотерапия тело",
            priceDetailedList: [
                {
                    name: "1 зона", 
                    cost: "1460₽+препарат"
                },
            ]
        },
        {
            mainName: "Сосудистый этап",
            priceDetailedList: [
                {
                    name: "Отдельная процедура",
                    cost: "1610₽+препарат",
                },
                {
                    name: "В процедуре",
                    cost: "1035₽+препарат",
                },
            ]
        },
        {
            mainName: "Нейротоксины типа A",
            priceDetailedList: [
                {
                    name: "Релатокс",
                    cost: "420₽"
                },
            ]
        }, 
        {
            mainName: "Плазмолифтинг",
            priceDetailedList: [
                {
                    name: "1 пробирка", 
                    cost: "5990₽"
                },
            ]
        },
        {
            mainName: "Уходный сервис",
            priceDetailedList: [
                {
                    name: "Альгинатная маска коротко",
                    cost: "1650₽"
                },
                {
                    name: "Альгинатная маска в процедуре",
                    cost: "1180₽"
                },
                {
                    name: "Термо маска коротко",
                    cost: "1780₽"
                },
                {
                    name: "Карбокси терапия",
                    cost: "2070₽"
                },
                {
                    name: "Пилинг химический",
                    cost: "3000₽"
                },
                {
                    name: "LED маска",
                    cost: "400₽"
                },
            ]
        },
        {
            mainName: "Депиляционный сервис",
            priceDetailedList: [
                {
                    name: "Ноги+колено",
                    cost: "1460₽"
                },
                {
                    name: "Бедро",
                    cost: "1460₽"
                },
                {
                    name: "Ноги полностью",
                    cost: "2645₽"
                },
            ]
        },
        {
            mainName: "Шугаринг",
            priceDetailedList: [
                {
                    name: "Усы",
                    cost: "816₽"
                },
                {
                    name: "Лицо",
                    cost: "930₽"
                },
                {
                    name: "Подмышки",
                    cost: "1400₽"
                },
                {
                    name: "Живот",
                    cost: "1250₽"
                },
                {
                    name: "Бикини",
                    cost: "1680₽"
                },
                {
                    name: "Глубокое бикини",
                    cost: "2830₽"
                },
            ]
        },
        {
            mainName: "Депиляция полимерным воском",
            priceDetailedList: [
                {
                    name: "Усы",
                    cost: "816₽"
                },
                {
                    name: "Лицо",
                    cost: "930₽"
                },
                {
                    name: "Подмышки",
                    cost: "1414₽"
                },
            ]
        },
        {
            mainName: "Прокол ушей",
            priceDetailedList: [
                {
                    name: "Прокол ушей",
                    cost: "1780₽"
                },
                {
                    name: "Прокол 1 уха",
                    cost: "990₽"
                },
                {
                    name: "Прокол 1 уха(своя серьга)",
                    cost: "870₽"
                },
                {
                    name: "Прокол 2 уха(свои серьги)",
                    cost: "1550₽"
                },
                {
                    name: "Продажа сережки 2шт",
                    cost: "400₽"
                },
                {
                    name: "Замена сережки с 5 лет",
                    cost: "575₽"
                },
                {
                    name: "Вставить серьги",
                    cost: "575₽"
                },
            ]
        },
        {
            mainName: "Биовитализация",
            priceDetailedList: [
                {
                    name: "Биовитализация",
                    cost: "5200₽"
                },
            ]
        },
        {
            mainName: "Контурная пластика",
            priceDetailedList: [
                {
                    name: "Контурная пластика(филлеры)",
                    cost: "5450₽"
                },
            ]
        },
        {
            mainName: "Мезонити",
            priceDetailedList: [
                {
                    name: "Мезонити",
                    cost: "5750₽"
                },
            ],
        },   
        {
            mainName: "Плацентарная терапия",
            priceDetailedList: [
                {
                    name: "Голова",
                    cost: "1760₽"
                },
                {
                    name: "Веки",
                    cost: "2230₽"
                },
                {
                    name: "Акупунктура",
                    cost: "1770₽"
                },
            ],
        },     
    ]
}

let servicesListDiv = document.querySelector(".services__list");
let servicesImgDiv = document.querySelector(".services__img");
let servicesSpansDiv = document.querySelector(".services__spans");

for (let i = 0; i < Store.ServiceList.length; i++) {
    let servicesItemDiv = document.createElement("div");
    servicesItemDiv.classList.add("services__item");
    if (i == 0) {
        servicesItemDiv.classList.add("_active");
    }
    let servicesNameH4 = document.createElement("h4");
    servicesNameH4.innerHTML = Store.ServiceList[i].name;

    servicesItemDiv.appendChild(servicesNameH4);
    servicesListDiv.appendChild(servicesItemDiv);

    let servicesImage = document.createElement("img");
    servicesImage.setAttribute("src", Store.ServiceList[i].img);
    if (i == 0) {
        servicesImage.classList.add("_show");
    }
    servicesImgDiv.appendChild(servicesImage);

    let servicesSpan = document.createElement("span");
    if (i == 0) {
        servicesSpan.classList.add("services__span_active");
    }
    servicesSpansDiv.appendChild(servicesSpan);
}



let MasterListDiv = document.querySelector(".master__list");
for (let i = 0; i < Store.MasterList.length; i++) {
    console.log("ок")
    let masterItemDiv = document.createElement("div");
    masterItemDiv.classList.add("master__item");
    masterItemDiv.classList.add("swiper-slide");

    let masterItemImg = document.createElement("img");
    masterItemImg.setAttribute("src", Store.MasterList[i].imgSrc);

    let masterItemH4 = document.createElement("h4");
    masterItemH4.innerHTML = Store.MasterList[i].name;

    let masterItemSpan = document.createElement("span");
    masterItemSpan.innerHTML = Store.MasterList[i].proffesion;

    // let masterItemUL = document.createElement("ul")
    // for (let h = 0; h < Store.MasterList[i].skils.length; h++) {
    //     let masterItemLi = document.createElement("li");
    //     masterItemLi.innerHTML = Store.MasterList[i].skils[h];
    //     masterItemUL.appendChild(masterItemLi);
    // }

    masterItemDiv.appendChild(masterItemImg);
    masterItemDiv.appendChild(masterItemH4);
    masterItemDiv.appendChild(masterItemSpan);
    // masterItemDiv.appendChild(masterItemUL);
    MasterListDiv.appendChild(masterItemDiv);
}



let priceList = document.querySelector(".price__list");
for (let i = 0; i < Store.PriceList.length; i++) {

    let priceItemDiv = document.createElement("div");
    priceItemDiv.classList.add("price__item");
    priceItemDiv.classList.add("swiper-slide");

    let priceItemH3 = document.createElement("h3");
    priceItemH3.setAttribute("data-swiper-parallax", "-500");
    priceItemH3.setAttribute("data-swiper-parallax-opacity", "0.5");
    priceItemH3.setAttribute("data-swiper-parallax-duration", "600");
    priceItemH3.innerHTML = Store.PriceList[i].mainName;

    let priceDetailedListDiv = document.createElement("div");
    priceDetailedListDiv.classList.add("price-detailed-list");

    for (let k = 0; k < Store.PriceList[i].priceDetailedList.length; k++) {

        let priceDetailedListItemDiv = document.createElement("div");
        priceDetailedListItemDiv.setAttribute("data-swiper-parallax", k * -200);
        priceDetailedListItemDiv.setAttribute("data-swiper-parallax-opacity", "0.5");
        priceDetailedListItemDiv.setAttribute("data-swiper-parallax-duration", "500");
        priceDetailedListItemDiv.classList.add("price-detailed-list__item");

        let priceDetailedListItemH4 = document.createElement("h4");
        priceDetailedListItemH4.innerHTML = Store.PriceList[i].priceDetailedList[k].name;

        let priceSpan = document.createElement("span");
        
        let priceDetailedListItemP = document.createElement("p");
        priceDetailedListItemP.innerHTML = Store.PriceList[i].priceDetailedList[k].cost;

        priceDetailedListItemDiv.appendChild(priceDetailedListItemH4);
        priceDetailedListItemDiv.appendChild(priceSpan);
        priceDetailedListItemDiv.appendChild(priceDetailedListItemP);
        priceDetailedListDiv.appendChild(priceDetailedListItemDiv);
    }

    priceItemDiv.appendChild(priceItemH3);
    priceItemDiv.appendChild(priceDetailedListDiv);
    priceList.appendChild(priceItemDiv);
}