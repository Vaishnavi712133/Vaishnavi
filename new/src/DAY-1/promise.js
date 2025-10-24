let promise=new Promise((resolve,reject)=>{
    //resolve();
    reject();
});
promise.then(()=>{
    console.log("Promise is Resolved");
}).catch(()=>{
    console.log("Promise is Rejected");
});