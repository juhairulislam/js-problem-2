function lowestNumber(highest){

    let splitNumber = Infinity;

    for(let number of highest){

        if(number<splitNumber){
            splitNumber = number
        }

    }

    return splitNumber;

}

let lowestNumberIs = lowestNumber([167, 190, 120, 165, 137]);
console.log('The lowest number is', lowestNumberIs)