function smallestName(name){

    let smallNameIs = Infinity;

    for (let word of name){

        if(word.length < smallNameIs){
            smallNameIs = word;
        }

        if(word.length < smallNameIs.length){
            smallNameIs = word
        }

    }

    return smallNameIs;

}

const heights2 = smallestName( ['rahim', 'robin', 'rafi', 'ron', 'rashed']);
console.log(heights2)