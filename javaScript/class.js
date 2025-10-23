
// way to create an object using the claas

class Employee{
    constructor(id , name , sal ,dept , age,phone){
      this.id=id;
      this.name=name;
      this.sal=sal;
      this.dept=dept;
      this.age=age;
      this.phone=phone;

    }
}
var e1 = new Employee(
    10,"raj",10000.00,"cse",18,8904204550
)
console.log(e1)
var e2= new Employee(
    103,"Akshay",99999.0,"Fullstack",20,890420899
)
console.log(e2)

// Object creation using directly constructor function

function student( id , name , age , marks , isPresent )
{
    this.id=id;
    this.name=name;
    this.age=age;
    this.marks=marks;
    this.isPresent=isPresent;
}
let s1= new student (101,"raj ",18 , 1000,true)
console.log(s1)


//object are mutable
