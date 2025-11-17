import React, { useState, useReducer } from 'react';
import './SimpleCalculator.css';
import { initialState, calculatorReducer, ACTIONS } from './calculatorReducer';


export default function SimpleCalculator() {
    const [firstNumber, setFirstNumber] = useState('');
    const [secondNumber, setSecondNumber] = useState('');
    const [state, dispatch] = useReducer(calculatorReducer, initialState);
    
  const actions = {
    add: () => dispatch({ type: ACTIONS.ADD, payload: { firstNumber, secondNumber } }),
    subtract: () => dispatch({ type: ACTIONS.SUBTRACT, payload: { firstNumber, secondNumber } }),
    multiply: () => dispatch({ type: ACTIONS.MULTIPLY, payload: { firstNumber, secondNumber } }),
    divide: () => dispatch({ type: ACTIONS.DIVIDE, payload: { firstNumber, secondNumber } }),
    clear: () => {
      dispatch({ type: ACTIONS.CLEAR });
      setFirstNumber('');
      setSecondNumber('');
    }
  };

  return (
    <div className="calculator-container">
      <h2 className="calculator-title">حاسبة بسيطة</h2>
      
      <div className="input-group">
        <input
          className="calculator-input"
          type="number"
          value={firstNumber}
          onChange={(e) => setFirstNumber(e.target.value)}
          placeholder="الرقم الأول"
        />
        <input
          className="calculator-input"
          type="number"
          value={secondNumber}
          onChange={(e) => setSecondNumber(e.target.value)}
          placeholder="الرقم الثاني"
        />
      </div>

      <div className="buttons-container">
        <button className="calculator-button" onClick={actions.add}>جمع</button>
        <button className="calculator-button" onClick={actions.subtract}>طرح</button>
        <button className="calculator-button" onClick={actions.multiply}>ضرب</button>
        <button className="calculator-button" onClick={actions.divide}>قسمة</button>
        <button className="calculator-button clear-button" onClick={actions.clear}>مسح</button>
      </div>

      <div className="result-container">
        <p className={`result-text ${state.result === 'خطأ في القسمة' || state.result === 'يرجى إدخال الرقمين' ? 'error-result' : ''}`}>
          النتيجة: {state.result}
        </p>
      </div>
    </div>
  );
}
