
// Wap to accept user information of name , id , phone , email , password , for facebook using class


// ==>   
    class facebook{
        constructor(name , id , phone , email , password )
        {
            this.name=name;
            this.id=id;
            this.phone=phone;
            this.email=email;
            this.password=password;
        }
    }
    var f1=new facebook("Akshay" , 1 ,8904204550 , "ak5142466@gmail.com" , "ak12345")
    console.log(f1)

// Wap to accept properties of a car like name, id , model , engine , colors , and segregate their values into array using inbuilt funvtion

// =>

    class car{
        constructor(name , id , model , engine , color , ){
            this.name=name;
            this.id=id;
            this.model=model;
            this.engine=engine;
            this.color=color;
        }
    }
    var c1= new car("BMW" , 11 ,2022 , "bs4" ,"red");
    console.log(c1)

    let c=Object.values(c1)
    console.log(c)