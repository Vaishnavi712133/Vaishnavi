/* import React from 'react'

function App1() {
    let arr=[{
        name:"vaishu",
        age:87
    },
    {
        name:"deva",
        age:65
    },
    {
        name:"sndiya",
        age:56
    }
];
  return (
    <div>
      {arr.map((item,index)=>{
        <div key={index}>
            <h1>{item.name}</h1>
            <h2>{item.age}</h2>
        </div>

      })}
    </div>
  );
}

export default App1; */


/* import React from 'react'

function App1() {
    let arr=[{
        name:"vaishu",
        age:87
    },
    {
        name:"deva",
        age:65
    },
    {
        name:"sndiya",
        age:56
    }
];
  return (
    <div>
      {arr.map((item,index)=>{
        <div key={index}>
            <h1>{item.name}</h1>
            <h2>{item.age}</h2>
        </div>

      })}
    </div>
  );
} 

export default App1; */


import React from 'react'

function App1() {
   let arr=[{
        name:"vaishu",
        age:87
    },
    {
        name:"deva",
        age:65
    },
    {
        name:"sndiya",
        age:56
    }
];
  return (
    <div>
      {arr.map((itm)=> {
        return <div>
          <h1> {itm.name}</h1>
          <h2> {itm.age}</h2>
         </div>
      })}
    </div>
  );
}

export default App1;
