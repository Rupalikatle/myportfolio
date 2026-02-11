import React from 'react';
import './App.css';

function App() {
  return (
    <div className="wrapper">
      <section className='hero'>
        <h1>Rupali</h1>
        <p>React JS Developer & Marathi Content Writer</p>
        {/* <a href='https://wa.me/919307495130' target='_blank' rel='noreferrer' className='btn'>Contact on WhatsApp</a> */}
         <a href='mailto:katlerupali@gmail.com' target='_blank' rel='noreferrer' className='btn'>Email Me</a>
      </section>

      <section className='section'>
        <h2>About Me</h2>
        <p>I am a React JS developer specializing in mobile-friendly websites.
          I have built Kids Story websites, Wedding websites and simple Business websites. 
          I also write short Marathi kavita and content.
        </p>
      </section>

      <section className='section'>
        <h2>My Work</h2>
        <div className='cards'>
          <div className='card'>
          <h3>Kids Story Website</h3>
          <p>Interactive kids website with stories and audio.</p>
          <a href='https://kids-site.netlify.app' target='_blank' rel='noreferrer'>View Demo</a>
        </div>

        <div className='card'>
          <h3>Wedding Website</h3>
          <p>Beautiful wedding invitation websiite.</p>
          <a href='https://wedding-site.netlify.app' target='_blank' rel='noreferrer'>View Demo</a>
        </div>

        <div className='card'>
          <h3>Business Website</h3>
          <p>Simple business website for local shops.</p>
          <a href='https://business-site.netlify.app' target='_blank' rel='noreferrer'>View Demo</a>
        </div>
        </div>
      </section>

      <footer>
        <p>©️ 2026 Rupali | Available for freelance work</p>
      </footer>
      
    </div>
  );
}

export default App;
