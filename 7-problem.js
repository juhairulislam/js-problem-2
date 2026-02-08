function calculateSalary (information){

    let nameTa = null;
    let salaryCount = null;



   for ( let keys of information){

    nameTa = keys.name;

    salaryCount = (keys.experience* keys.increment)+ keys.starting ; 

    if(nameTa !== null && salaryCount !== null){
        console.log(
            {
                nameTa,
                salaryCount
            }
        )
    }
}

//    return {
//         nameTa,
//         salaryCount
        
//     }


}

 const employees = calculateSalary ( [
            { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
            { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
            { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
            { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
        ] );

        // console.log(employees)