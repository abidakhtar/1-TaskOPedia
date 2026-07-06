import { createRoot } from 'react-dom/client';

const root = createRoot(document.getElementById("root"));
const pageStyle = {textAlign: 'center', backgroundColor: 'lightgrey', padding: '10px'};

// eslint-disable-next-line react-refresh/only-export-components
function HomePage(){
  return (
    <div>
      <Header/>
      <p>We are Super Excited.</p>
      <Footer/>
    </div>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
function Header(){
  return (
    <div>
      <h1 style={pageStyle} className='text-success'>Welcome to the React course.</h1>
    </div>
  );
}m

// eslint-disable-next-line react-refresh/only-export-components
function Footer(){
  return (
    <div>
      <p>Made with Love by DotNetMastery.</p>
    </div>
  );
}
root.render(
  <div>
    <HomePage/>
  </div>
  
);
