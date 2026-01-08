// import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {

  function Square(){

    const [value, setValue] = useState(null);
    function handleClick(){
        setValue('X');
    }

    return (<button
       className='square'
       onClick={handleClick}>
    {value}</button>

    );
  }
  return (
    <div className='Game'>
      <div className="row">
        <Square />
        <Square />
        <Square />
      </div>
      <div className="row">
        <Square />
        <Square />
        <Square />
      </div>
      <div className="row">
        <Square />
        <Square />
        <Square />
      </div>
    </div>
  );
}

export default App;
