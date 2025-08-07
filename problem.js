// /** Problem -01 ( Divide the Asset ) */
// var area = 15;
// //write your code here

// var area = area /2
// console.log(area)





// var money = 10000;
// if (money>=45000){
//     console.log("Laptop");
// }
// else if (money>=10000){
//     console.log("Cycle");
// }
// else {
//     console.log("Chocolate");
// }


/** Problem -03 ( Medicine Planner ) */
// var lastDay = 11 ;
// //write your code here

// for (var Day = 1; Day <= lastDay; Day++) {
//     if (Day % 4 ===0 ){
//         console.log("medicine Planner");
//     }
//     else {
//         console.log(" - rest");
//     }
// }


var fileName = "pdfData.jpg";
//write your code here
if (fileName[0] === "#" || fileName.includes("pdf") || fileName.includes("docx"))
{
    console.log("Store")
}
else{
    console.log("Delete")
}

// /** Problem 06 :  (Current Salary )  */
// var experience = 3;
// var startingSalary = 15000;
// //write your code here

// if (experience >= 3) {
//     CurrentSalary = startingSalary * (1.05) ** experience;
//     console.log(CurrentSalary.toFixed(2));
// }