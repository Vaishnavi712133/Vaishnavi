import React from 'react';
import { Suspense } from 'react';
import { lazy } from 'react';
import { Link } from 'react-router-dom';
import Loading from '../components/Loading';
//import Button from '../components/Button';
const Button=lazy(()=> import ('../components/Button'))
function Home() {
  return (
    <div>
    <Suspense fallback={<Loading/>} >
      <h1 className='mugu'>Home Page</h1>
      <Link className="vaishu" to='/about'>Navigate to About</Link>
      
      <Button/>
    </Suspense>
    </div>
  );
}

export default Home;  