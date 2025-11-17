// أنواع العمليات
export const ACTIONS = {
    ADD: 'ADD',
    SUBTRACT: 'SUBTRACT',
    MULTIPLY: 'MULTIPLY',
    DIVIDE: 'DIVIDE',
    CLEAR: 'CLEAR',
  };
  
  export const initialState = { 
    result: ''
};
  
  export const calculatorReducer = (state, action) => {
    const { firstNumber, secondNumber } = action.payload || {};
  
    if (action.type !== ACTIONS.CLEAR && (!firstNumber || !secondNumber)) {
      return { result: 'يرجى إدخال الرقمين' };
    }
  
    const num1 = parseFloat(firstNumber);
    const num2 = parseFloat(secondNumber);
  
    switch (action.type) {
      case ACTIONS.ADD:
        return { result: num1 + num2 };
  
      case ACTIONS.SUBTRACT:
        return { result: num1 - num2 };
  
      case ACTIONS.MULTIPLY:
        return { result: num1 * num2 };
  
      case ACTIONS.DIVIDE:
        return { result: num2 === 0 ? 'خطأ في القسمة' : num1 / num2 };
  
      case ACTIONS.CLEAR:
        return { result: '' };
  
      default:
        return state;
    }
  };
  