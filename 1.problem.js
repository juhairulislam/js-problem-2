function wordFrequenjcy (sentence){

    let withoutSpace = sentence.trim();

    let wordArry = withoutSpace.split(' ');
    

    let wordCount = {};

    
    for(let word of wordArry){
        // console.log(word);
        let wordLowerCase = word.toLowerCase();
        

        if(wordCount.hasOwnProperty(wordLowerCase)){
            wordCount[wordLowerCase]++;
        }
        else{
            wordCount[wordLowerCase] = 1;
        }

    }

    return wordCount;


}

let output = wordFrequenjcy("Hello hello HELLO ");
console.log(output)