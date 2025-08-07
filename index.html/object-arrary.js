const numbers = [1,2,43, 54, 4];
const players =[{}, {}, {}];
const employees =[
   { name: 'Ashik', designation: 'Contect writter', salary: 250000 },
   { name: 'Atik', designation: 'Developer', salary: 29000 },
   { name: 'shirf uddin rabbi', designation: 'Digital marketer', salary: 21000}
]
employees[0].name = 'Ashraf'
// console.log(employees[1])
// console.log(employees[1].salary)

// for(const employee of employees){
//    console.log(employee.designation, employee.salary);
// }

for(const emp of employees){
   const person = emp;
   const personInfo = person.name + ': '+ person.designation +': '+ person.salary;
   console.log(personInfo)
}