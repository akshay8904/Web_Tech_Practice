// // // // arrray


// // // let arr1 = [78,"hi", true , null ,76];
// // // console.log(arr1);
// // // console.log(arr1.length)


// // // ///array inbuilt mehods
// // // //PULL

// // // let newArr = ["hello" ,true ,"hi"]
// // // arr1.push(newArr)
// // // arr1.push("hello",true)
// // // console.log(arr1.length)


// // // //pop
// // // arr1.pop();
// // // console.log(arr1.length)


// // // //unshift

// // // arr1.unshift(" hello",true , false)
// // // console.log(arr1)
// // // console.log(arr1.length)

// // // //shift 
// // // arr1.shift();

// // // //splice
// // // arr1.splice(2,2,"replace num1", "replace num2")
// // // arr1.splice(1,0)
// // // arr1.splice(3,1)
// // // arr1.splice(3,1, "true" , false)
// // // console.log(arr1)



// //  let arr1=[10,true,null , 10, "hello" , 10,68]

// //  console.log(arr1);
// // //  slice
// // let arr2 =arr1.slice(1,3)  //it is used separate given array based on index value given as argument
// // console.log(arr2)

// // //reverse 
// // arr1.reverse();
// // console.log(arr1); // it is used to reverse the array 

// // //to string 
// // let str= arr1.toString();
// // console.log(str);
// // console.log(typeof str)  //68,10,hello,10,,true,10--output


// // //join 
// // let Str=arr1.join(" + ")
// // console.log(Str); //68 + 10 + hello + 10 +  + true + 10--output
// // console.log(typeof Str)

// // //Includes
// // let a=arr1.includes(10) // it is used to search the element present in the array list if it is there result in true/false
// // let b=arr1.includes("hello")
// // console.log(a)
// // console.log(b)

// // //indexof it is used to chk the elements from the starting index

// // let index=arr1.indexOf(10,2)
// // let inde=arr1.indexOf(10)
// // console.log(index)
// // console.log(inde)

// // //lastIndexOf it isused to search the element from the last index

// // let index1= arr1.lastIndexOf(10,4)
// // let index2=arr1.lastIndexOf(10)
// // console.log(index2)
// // console.log(index1)


// let str = "Welcome to Jspider";
// console.log(str)
// console.log(str.length)
// console.log(str[8])


// let str5= str.replace("W","m")
// console.log(str5)

// let str6=str.replaceAll("e" , "z")
// console.log(str6)

// let arr = str.split(""); /// for getting each array element as a  string we shouldnt need to give space
// console.log(arr)

// let str1= str.toUpperCase();
// console.log(str1)

// let str2= str.toLowerCase();
// console.log(str2)

// let str3 = str.charAt(1)
// console.log(str3)


// let index = str.indexOf("e",2)
// console.log(index)

// let index2 =str.lastIndexOf("s")
// console.log(index2)

// let sub_str= str.slice(2,5)
// console.log(sub_str)


// //methods

let arr=[12,2,5,564];

let new_arr =arr.sort((a,b)=>{
    return a-b;
});
console.log(new_arr);


let new_arr1=arr.sort((a,b)=>{
    return b-a;
})
console.log(new_arr1);


let total =arr.reduce((sum,x)=>{
    sum=sum +x;
    return sum;
})
console.log(total);
//reduce is array inbuilt mehtod which is used to return total value of array.


let new_arr2=arr.filter((item)=>{
    console.log(item>50)
    return item>50;

})
console.log(new_arr2)

let new_arr3=arr.forEach((x)=>{
    // console.log(" the elemet is"+x)
    return x;
})
console.log(new_arr3)


let new_arr4=arr.map((y)=>{
    console.log(" map elements are"+y)
    return y;
})
console.log(" Elemets of first array is " +new_arr1)
console.log(" Elements of next array is "+new_arr2)
console.log(new_arr3);
console.log(new_arr4)


