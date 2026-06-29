import { useState } from 'react';
import App1 from './App.module.css'
import ButtonsContainer from './components/ButtonsContainer';
import Display from './components/Display';

function App() {
  const [calVal,setCalVal]=useState('');
  const onButtonClick=(buttonText)=>{
    // setCalVal(buttonText);
    if(buttonText==='c'){
      setCalVal('');
    }else if(buttonText==='='){
      const result=eval(calVal);
      setCalVal(result);
    }else{
      const newDisplayValue=calVal+buttonText;
      setCalVal(newDisplayValue);
    }
  }
  return (
    <div id="calculator" className={App1.calculator}>
    <Display  calVal={calVal}/>
    <ButtonsContainer onButtonClick={onButtonClick}/>
    </div>
  );
}

export default App;
