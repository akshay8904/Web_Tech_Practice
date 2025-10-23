async function fetchdata() {
    let res=await fetch
    ("http://jsonplaceholder.typicode.com/comments");
    let data=await res.json();
    // console.log(data)
    
}
fetchdata()


//asyn is used to make the function asyncrounus and await is used wait automatically , without async we can not use await


//hoisting : it is used to declare the variable or function on the top of the webpage
//we have two type ==> 1.variable hoisting
                    // 2.Function hoisting
               //variable  hoisting 
                  // console.log(a);
                    
                    let a=10 //we can not perform the  varible hoisting for the let keyword
//const
//console.log(b);

const b=10;//we can not use for  const also

//variable
console.log(c)
var c=20;// it is used place the declaration on top of the web page   


// function hoisting  is used to invoke the function before creation of the function or affter creation of the function

//let sum = function(a,b){
    //console.log(" annonymus function")

//}
//(10,20)  // we can not hoisting the annonymous funtion
(10,20)
function add(a,b){
    console.log(a,b)
}

