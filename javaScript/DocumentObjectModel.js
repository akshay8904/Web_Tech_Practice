
// //boom broweser object model ---> alert,notification==>  
//     //DOCUMENT OBJECT MODEL ---> it is also called as browser Api(request and responses ) 
// //==> it is interface between JavaScript and browser 
// //==> Using DOM we can convert html elements into javaScript objects 
// //==> it will present in and its a feature of a Browser
// // Dom is a tree like hirarchical structure of html elememts
// //it is used to access the  html element into Js.


// let paragraph=document.getElementById("para");
// console.log(paragraph)
// paragraph.innerText = " Welcome to html"
// let para=document.getElementById("rambo")
// console.log(para)
// para.innerText="welcome to Js"

// let root=document.getElementById("root")
// console.log(root)

// // withiuotcreating the html tag

// let heading2=document.createElement("h2")
// console.log(heading2)
// heading2.textContent=" hi i am the tag of js"


// let image=document.createElement("img")
// console.log(image)
// image.src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQduWnFiITQsHTbPJJSsW5mL7wHlgova5zXBTdLYeZP0a2wEUXIZYQj0BeMZGYrGrBEzCcN4gfG64caYswVQ7ZogErvo34D9CAZXYlJni7N"
// image.setAttribute("height","100")
// image.setAttribute("alt"," image not present")


// let image1=document.createElement("img")

// console.log(image)
// image1.src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQduWnFiITQsHTbPJJSsW5mL7wHlgova5zXBTdLYeZP0a2wEUXIZYQj0BeMZGYrGrBEzCcN4gfG64caYswVQ7ZogErvo34D9CAZXYlJni7N"
// image.setAttribute("height","200")
// image.setAttribute("alt" , " image is not found")
// root.appendChild(heading2)
// root.appendChild(image)
// root.append(image1)


let paragraph = document.getElementById("para")
console.log(paragraph)
paragraph.innerText="welcome to html"
paragraph.style.fontSize="50px"
paragraph.style.backgroundColor="yellow"

let div= document.getElementsByClassName("wiki")
console.log(div)
div[0].innerText="iam div1"
div[1].innerText="iam div2"
div[1].style.backgroundColor="green"
div[1].style.color="white"

let para = document.getElementsByTagName("p")
console.log(para)
para[0].textContent=" iam p1"
para[1].textContent="iam p2"
para[2].textContent=" iam p3"

let image = document.getElementsByName("trojan")
console.log(image)
console.log[image[0]]
image[0].setAttribute("src","https://upload.wikimedia.org/wikipedia/en/b/bd/Doraemon_character.png")

let body = document.querySelector("body")
body.style.transition="1s"
console.log(body);

function change(){
    if(body.style.backgroundColor!== "black"){
        body.style.backgroundColor="black"
        body.style.color="white";
    }
    else{
        body.style.backgroundColor ="white"
        body.style.color="black"
    }
}




