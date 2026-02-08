function analyzeMarks(marksObj){


    let highestMark = -Infinity;
    let lowestMark = Infinity;

    let highest =  null;

    let lowest = null;
     let total = 0;
    

    for(let subject in marksObj){

        let mark = marksObj[subject];

        total = total  + mark;

        if(mark > highestMark){
            highestMark = mark;
            highest = subject
        }

        if(mark < lowestMark){
            lowestMark = mark;
            lowest = subject
        }


    }


    let average = total/Object.keys(marksObj).length;

    return {
        total, 
        highest,
        lowest,
        average
    }

}

let output = analyzeMarks( { math: 78, english: 65, physics: 88, bangla: 55, CSE: 99 }
) ;

console.log(output)
