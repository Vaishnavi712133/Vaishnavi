import React from 'react';

function About({ goToHome }) {
  return (
    <div>
      <h2>About Page</h2>
      <p>
        Click <a href="#" onClick={goToHome}>here</a> to go back to Home page.
      </p>
    </div>
  );
}

export default About;
