//object is collection of key and value pair or any object is used as a state or behaviour is called Object.
// object literal  


let student ={ 
    id :"101" ,
    name: "Akash",
    subject : ["java","web","sql"],
    marks: "70%",
    age:"57",
    isPassed : true

}
console.log(student.subject[3])


//view 
console.log(student.id)
console.log(student["marks"])
console.log(student["subject"][2])
let sub =student["subject"]
console.log(sub)

student.phone="8904204550"
console.log(student.phone)

//update
student.age="150";
console.log(student.age)

//delete
delete student.age;
console.log(student.age)

//

let a= Object.keys(student);
console.log(a);
let b=Object.values(student);
console.log(b)
