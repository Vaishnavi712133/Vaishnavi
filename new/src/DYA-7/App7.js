import React from 'react'

//Given an array;let number=[1,2,3,4,5];
//copy the value of number in newnumbers
/* let Number=[1,2,3,4,5,6]
let newNumber=[...Number];
newNumber.push(7,8,9,10);
console.log("NewNumber----> ",newNumber) */

let user={name:"Vaishu",age:18,Number:12345678}
let updatedUser={...user,age:19}
console.log(updatedUser);

function App7() {
  return (
    <>
      <h1>Hello World!</h1>
    </>
  )
}

export default App7
