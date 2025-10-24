/* import React from 'react'
import Heading from './Heading'

function Button({title,description}) {
  return (
    <div>
      <h1>Button</h1>
      <Heading title={title} description={description}/>        
    </div>
  );
}

export default Button  //props drilling :data from parent:child:grandchild */

import React from 'react';
import Heading from './Heading';

function Button({ title, description, setName }) {
  return (
    <div>
      <h1>Button</h1>
      <Heading title={title} description={description} />
      
      {/* Real button */}
      <button onClick={() => setName("Vaishnavi.............")}>
        Click to Change Name
      </button>
    </div>
  );
}

export default Button;