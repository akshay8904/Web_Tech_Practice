// // // // // alert("hello world");

// // // // console.log(123)
// // // // console.log('akshaykumar')
// // // // console.log(true)
// // // // var greeting="hello"
// // // // console.log(greeting)



// // // // console.log([1,2,3,4]);
// // // // console.log({a: 1,b: 2 ,c: 3, d: 4} );


// // // // var is nothing but it is keyword which is used to declare a  variable and initialize the value
// // // //using var we can redeclare and reinitialize


// // // var a=10;//declare and initialization
// // // a=20;//re-initialization
// // // var a=35;//re-declaration
// // // console.log(a);


// // // // let is the keyword which is used to declare the variable and initialize the value
// // // // here we can re-inintialise the value but we can not re-declare it

// // // let b=20;// declaration and initialization
// // // b=30;// re- inintialization is possible
// // // //let b=200;re-declaration is not possible
// // // console.log(b);
// // // 5
// // // //const is the keyword where we can declare variable and we can initialise the value but we can not re-declare and re-initailize

// // // const c=15;
// // // //const c=33; we can re-declare is not possible
// // // c=35;// re-intialise is not possible
// // // console.log(c)


// // // DataTypes
// // // Two --  Primitive and non-Primitive dataType

// // // Primitive datatype stored in directly in the location the variable access stored in the captureOwnerStack.

// // // string 
// // // boolean 
// // // numberr
// // // undefined
// // // null
// // // symbol

// // //reference data Types are accesd using the reference  key this are stored in the heap  and points to location in memory

// // //Array
// // //Object Literal
// // //Function


// // const name="satya";//string 
// // console.log(typeof(name))
// // // typeof is the function is used to identify the current datatype
// // const nu=10;//number
// // console.log(typeof(nu))
// // const bool=true;//boolean
// // console.log( typeof bool)
// // const sym='#';//string 
// // console.log(typeof sym)

// // const num=89899.00;
// // console.log(typeof num)//number

// // const a=null;//undefined // return datatype is object.
// // console.log(typeof null)

// // let c;//if we dont initialize with the value , then the datatype is a undefined ,by defualt variables are undefined
// // console.log(typeof c)

// // // const sym= new Symbol(); we will discuss later




// // // Reference datatypes or Non-Primitive datatypes;

// // //array
// // const  hobbies=[" movies","cricet"]

// // //literals
// // const person={
// //     name:"mani",
// //     age:18,
// // }
// // console.log( person)

 
// // //TypeConversion convert one datatype to other

// // //number to string

// // // let val;
 
// // // val=String(5);

// // // console.log(val)
// // // console.log(typeof val)
// // // console.log(val.length)


// // let str;

// // //string to number
// // str=Number("2332")
// // console.log(str)
// // console.log(typeof str)


// // //boolean to string

// // // let boo;

// // // boo=String(true)


// // // console.log(boo)
// // // console.log(typeof boo)
// // // console.log(boo.length)


// // // //date to string
// // val = String(new Date());
// // console.log(val)
// // console.log(typeof val )
// // console.log(val.length)
// // // //array to string

// // val= String([1,2,3,4]);
// // console.log(val)
// // console.log(typeof val)
// // console.log(val.length)

// // //toString()

// // val1 = (5).toString();
// // val= true.toString()
// // console.log(val1.length)

// // //string to number
// // str=Number("2332")
// // console.log(str)
// // console.log(typeof str)
// // console.log(str.toFixed(2))


// // alert('your entering to the rj world')

// // Arrays 
//  let arr=['hello',123, true]
//  console.log(arr)
// //creating array using instantiatio
// const number2= new Array(22,45,2,3,4)
// console.log(number2)
// const fruits=["Apples","banana","grapes"]
// console.log(fruits)

// //get the array length

// let val;

// console.log(number2)
// console.log(val);
// val= Array.isArray(fruits)
// console.log(number2)
// console.log(val)
// val=fruits.length;
// console.log(val)

// val=number2.indexOf(45,0)
// console.log(val)
// val = number2[0]
// number2.pop(45)
// number2.push(124)
// number2.pop(1)
// console.log(val)
// console.log(number2)


//template literals