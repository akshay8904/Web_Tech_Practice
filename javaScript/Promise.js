//  mannuLLY
fetch("https://jsonplaceholder.typicode.com/")
let data = new Promise((res,rej)=>{
if(res){
    console.log(" Data transmitted succefully")
}
else if(rej){

    console.log("error")}

})
data 
.then((res)=>{
    console.log(res)

})
.catch((err)=>{
    console.log(err)
})



fetch("https://jsonplaceholder.typicode.com/users")
.then((res)=>{
    console.log(res)
    res.json()
    .then((data)=>{
        console.log(data);
    })
    .catch((err1)=>{
        console.log(err1);

    })
})
.catch((err)=>{
    console.log(err)
})