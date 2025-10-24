//PROMISE

let promise=new Promise((resolve,reject)=>{
    //console.lg("s")
    reject();
    resolve();
})
promise
  .then(()=>{
    console.log("Promise is Resolved");
})
  .catch(()=>{
    console.log("Promise is Rejceted");
})
  .finally(()=>{
    console.log("End");
});

//API ,FETCH
//Fetch also return the promise and tou can use the either promise or .json

fetch("https://jsonplaceholder.typicode.com/todos")
.then((response)=>{
    return response.json();
})
.then((data)=>{//sucess
    console.log(data);
})
.catch((error)=>{//error
    console.log("Error",error);
});

//ASYNC FUNCTION

async function getData(){
    try{
    let response=await fetch("https://jsonplaceholder.typicode.com/todos");
    let data=await response.json();
    console.log("data------>",data);
    }catch(error){
        console.log("Error:",error);
    }
}
getData();

 async function hello(){
    return "Hello world";
}
hello().then(msg=>console.log(msg));

//DE-STRUCTURING

let obj={
    name:"vaishu",
    age:16,
};
let{name:n,age:b}=obj;
console.log("name--->",n,b)

//console.log(obj.name);
//console.log(obj.age);

//using SPREAD OPERATOR

console.log({
    ...obj,name:"Deva",
    age:17
});