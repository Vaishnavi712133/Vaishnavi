//console.log("Hello World!")
//let ages=[89,73,6,56,15]

//for(let i=0;i<ages.length;i++){
   // if(ages[i]<=18){
      //  console.log("Not Eligible")
   // }
   // else{
    //    console.log("Eligible")
    //}
//}

const ages=[12,18,19,67,5];
let arr=ages.map((i)=>{
    return i;
});
console.log("NewArray",arr);

let arr1=ages.filter((i)=>{
    return i>15;
});
console.log("perforedArray",arr1);
console.log("NEW ARRAY",ages.length);


//ages.map((i) => {
  //  if(i<=18){
    //    console.log("Not Eligible")
    //}
    //else{
    //    console.log("Eligible")
    //}
//});
//let newArrWithForEach=ages.map((i)=>{
//console.log(i);
    //return i;
//});
//console.log("newArrWithForEach", newArrWithForEach);


//let newArrWithForEach1=ages.filter((i)=>{

  //  return i>20;
//});
//console.log("newArrWithForEach1", newArrWithForEach1);
//console.log("new array", ages.length)

//CALLBACK HILL


//function step1(callback){
    //setTimeout(()=>{
      //  console.log("Step 1 completed");
        //callback();
//    },1000)
//}
//function step2(callback){
  //  setTimeout(()=>{
    //    console.log("Step 2 completed");
      //  callback();
//    },1000)
//}
//function step3(callback){
  //  setTimeout(()=>{
    //    console.log("Step 3 completed");
      //  callback();
    //},1000)
//}
//step1(()=>{
  //  step2(()=>{
    //    step3(()=>{
      //      console.log("All step are completed");

   //     })
    //})
//});
//setTimeout(()=>{
  //  console.log("After 5 sec");
//},5000);




// CALLBACK HILL

//function addToCart(callback){
  //  console.log("Item selected");
    //callback();
//}
//function checkOut(callback){
  //  console.log("Checking out....");
    //callback();
//}

//function proceedToPayment(callback){
//    console.log("proceeding to payment....");
  //  callback();
////}

//function inint(){
  //  addToCart(()=>{
    //    checkOut(()=>{
      ////      proceedToPayment(()=>{
//
  //          })
     //   })
//    })
//}
//inint();

  //let obj={
    //name:"vaishu",
    //Fun:function(){
    //    console.log(this);
    //},
   // Fun2:()=>{
      //  console.log(this);
    //}
//};
//obj.Fun();
//obj.Fun2();