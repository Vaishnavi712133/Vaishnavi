import React, { useContext } from 'react';
import { Globcontext } from '../context/Globcontext';

function Heading() {
  const { name } = useContext(Globcontext);
  return (
    <div>
      <h1>Heading {name}</h1>
    </div>
  );
}

export default Heading;