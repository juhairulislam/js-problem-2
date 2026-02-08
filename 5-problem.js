function calculateElectronicsBudget(totalBudget){

    let laptop = totalBudget['laptop'];
    let tablet = totalBudget['tablet'];
    let mobile = totalBudget['mobile'];

    let total = laptop + tablet + mobile;

    return total ;

}

const result = calculateElectronicsBudget({
    laptop : 35000 ,
    tablet : 15000 ,
    mobile : 20000 

})

console.log(result)