import React from 'react';

function Home({ goToAbout }) {
  return (
    <div>
      <h2>Home Page</h2>
      <p>
        Click <a href="#" onClick={goToAbout}>here</a> to go to About page.
      </p>
    </div>
  );
}

export default Home;
