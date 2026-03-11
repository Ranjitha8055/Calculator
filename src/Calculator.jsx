import React, { useState } from 'react';

const Calculator = () => {
  const [input, setInput] = useState('');

  const buttons = [
    ['AC', 'DEL'],
    ['1', '2', '3', '+'],
    ['4', '5', '6', '-'],
    ['7', '8', '9', '/'],
    ['0', '=', '%'],
  ];

  const handleClick = (value) => {
    if (value === 'AC') 
      {
      setInput('');
    } 
    else if (value === 'DEL') 
      {
      setInput(input.slice(0, -1));
    }
     else if (value === '=') {
      try {
        setInput(eval(input).toString());
      } catch {
        setInput('Error');
      }
    } else {
      setInput(input + value);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen  bg-gray-200">
      <div className="bg-white p-6 rounded-2xl  shadow-2xl w-202 border">
        <div className="mb-4 text-right text-2xl font-mono bg-gray-100  border p-2 rounded h-16 flex items-center justify-end">
          {input || '0'}
        </div>

        <div className="grid grid-cols-4 gap-4 text-white">
          {buttons.flat().map((btn, index) => (
            <button
              key={index}
              onClick={() => handleClick(btn)}
              className={`py-3 rounded-xl text-lg font-semibold shadow-md hover:bg-blue-950 transition
              ${['AC', 'DEL'].includes(btn) ? 'col-span-2 bg-cyan-500' : ''}
              ${btn === '=' ? 'bg-emerald-600' :  ''}
              ${btn === '0' ? 'col-span-2 bg-amber-600' : ''}
              ${['+', '-', '/', '%'].includes(btn) ? 'bg-fuchsia-800' : ''}
              ${!['AC', 'DEL', '+', '-', '/', '=', '%'].includes(btn) && btn !== '0' ? 'bg-gray-500' : ''}
              `}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Calculator;
