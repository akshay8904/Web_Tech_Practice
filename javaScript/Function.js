// // Function

// function add(a,b){
//     var a=a+b;
//     console.log(a);
//     console.log(b);
// }
// add(100,200,300,300)


// function multiply(a,b){
//     let c=a*b;
//     console.log(c);
//     return c;

// }
// let total = multiply(100,200)
// console.log(" the product of nu"+total)


// function parent(a,b){
//     let c=a+b;
//     function child(m,n){
//         ++c;
//         let x=m*n;
//         return  x+c;
//     }
//     let total= child(10,20)
//     return total;
// }
// let sum =parent(20,30)
// console.log(sum)


// Annonymus--> it is nothing but the function without function name
// function (a,b){
    // console.log(a+b);
// }


// function with expression
// let add =function(a,b){
//     console.log(a+b)
// }
// console.log(typeof add)
// add(20,30)
// add(40,50)

// imedeiately invoked function expression
(function (a,b){
    console.log(a+b);
})(500,100);


//-------------callback Function
function add(a,b){
    return a+b;
}
function mul(a,b){
    return a*b;
}

function caluclate(operate,x,y)
{
    return operate(x,y)
    //return add(10,20)
    //return mul(10,20)
}

//let product: any//
let sum=caluclate(add,10,20)
let  product= caluclate(mul,10,20)
console.log(sum)
console.log(product)


// // we have inbuilt  funtion settimeout

setTimeout(()=> {
    console.log(" hello jspides")
},6000)

//let add =() =>   (returns a+b)
let print =(a,b) => {
    console.log(" Execute arrow function "+ a* b);
    for (let i=0; i<10; i++)
        console.log(a+i)
}
print(10,20)

let sub=(a,b) => console.log(a-b)
sub(10,20)