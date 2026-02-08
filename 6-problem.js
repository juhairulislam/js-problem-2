function findAveragePhonePrice(array){

    let pricesPlus = 0;


    for ( let keys of array){

        pricesPlus = pricesPlus + keys.price;
    }


    let avarage = pricesPlus / array.length;

    

    return avarage;

}

    const phones = findAveragePhonePrice([
        { model: "PhoneA", brand: "Iphone", price: 95000 },
        { model: "PhoneB", brand: "Samsung", price: 40000 },
        { model: "PhoneC", brand: "Oppo", price: 26000 },
        { model: "PhoneD", brand: "Nokia", price: 35000 },
        { model: "PhoneE", brand: "Iphone", price: 105000 },
        { model: "PhoneF", brand: "HTC", price: 48000 },
    ]);

    console.log(phones)