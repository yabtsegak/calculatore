import React  from 'react';
import { useReducer } from 'react';
import './App.css';
const Action={
  ADD_DIGIT:'ADD_DIGIT',
  CHOOSE_OPERATOR:'CHOOSE_OPERATOR',
  CLEAR:'CLEAR',
  DELETE_DIGIT:'DELETE_DIGIT',
  EVALUATE:'EVALUATE'
}
function reducer(state, action) {
  switch (action.type) {
    case 'ADD_DIGIT':
      if (state.display === '0') {
        return { ...state, display: action.digit };
      } else {
        return { ...state, display: state.display + action.digit };
      }
    case 'CHOOSE_OPERATOR':
      return { ...state, operator: action.operator, previousValue: state.display, display: state.display + action.operator };
    case 'CLEAR':
      return { display: '0', operator: null, currentValue: null, previousValue: null };
    case 'DELETE_DIGIT':
      if (state.display.length === 1) {
        return { ...state, display: '0' };
      } else {
        return { ...state, display: state.display.slice(0, -1) };
      }
    case 'EVALUATE':
      if (state.operator && state.previousValue) {
        const index =state.display.lastIndexOf(state.operator);
        const currentDisplay = state.display.slice(index + 1);
        if (currentDisplay === '') {
          return state; // No current value to evaluate
        }
        const currentValue = parseFloat(currentDisplay);
        const previousValue = parseFloat(state.previousValue);
        let result;
        switch (state.operator) {
          case '+':
            result = previousValue + currentValue;
            break;
          case '-':
            result = previousValue - currentValue;
            break;
          case '*':
            result = previousValue * currentValue;
            break;
          case '/':
            result = previousValue / currentValue;
            break;
          case '%':
            result = previousValue * currentValue/100;
            break;
          default:
            return state;
        }
        return { ...state, display: result.toString(), operator: null, previousValue: null };
      }
      return state;
    }
  };  


const App= () => {
  const [state, dispatch] = useReducer(reducer, { display: '0' , operator: null  , curentValue: null , previousValue: null });
 return (
    <div>
      <div className="display">
        {state.display}
      </div>
      <div className="buttons">
        {/* Row 1: Clear and Operations */}
        <button className='ev' onClick={() => dispatch({ type: Action.CLEAR })}>AC</button>
        <button className='ev' onClick={() => dispatch({ type: Action.DELETE_DIGIT })}>DEL</button>
        <button className='opp' onClick={() => dispatch({ type: Action.CHOOSE_OPERATOR, operator: '%' })}>%</button>
        <button className='opp' onClick={() => dispatch({ type: Action.CHOOSE_OPERATOR, operator: '/' })}>÷</button>
        
        {/* Row 2: Numbers 7-9 and Multiply */}
        <button className='num' onClick={() => dispatch({ type: Action.ADD_DIGIT, digit: '7' })}>7</button>
        <button className='num' onClick={() => dispatch({ type: Action.ADD_DIGIT, digit: '8' })}>8</button>
        <button className='num' onClick={() => dispatch({ type: Action.ADD_DIGIT, digit: '9' })}>9</button>
        <button className='opp' onClick={() => dispatch({ type: Action.CHOOSE_OPERATOR, operator: '*' })}>×</button>
        
        {/* Row 3: Numbers 4-6 and Subtract */}
        <button className='num' onClick={() => dispatch({ type: Action.ADD_DIGIT, digit: '4' })}>4</button>
        <button className='num' onClick={() => dispatch({ type: Action.ADD_DIGIT, digit: '5' })}>5</button>
        <button className='num' onClick={() => dispatch({ type: Action.ADD_DIGIT, digit: '6' })}>6</button>
        <button className='opp' onClick={() => dispatch({ type: Action.CHOOSE_OPERATOR, operator: '-' })}>-</button>
        
        {/* Row 4: Numbers 1-3 and Add */}
        <button className='num' onClick={() => dispatch({ type: Action.ADD_DIGIT, digit: '1' })}>1</button>
        <button className='num' onClick={() => dispatch({ type: Action.ADD_DIGIT, digit: '2' })}>2</button>
        <button className='num' onClick={() => dispatch({ type: Action.ADD_DIGIT, digit: '3' })}>3</button>
        <button className='opp' onClick={() => dispatch({ type: Action.CHOOSE_OPERATOR, operator: '+' })}>+</button>
        
        {/* Row 5: Zero, Decimal, and Equals */}
        <button className='num zero' onClick={() => dispatch({ type: Action.ADD_DIGIT, digit: '0' })}>0</button>
        <button className='num' onClick={() => dispatch({ type: Action.ADD_DIGIT, digit: '.' })}>.</button>
        <button className="span-two" onClick={() => dispatch({ type: Action.EVALUATE })}>=</button>
      </div>
    </div>
);
}

export default App;
