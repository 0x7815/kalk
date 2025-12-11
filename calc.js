const { useState } = React;

function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num) => {
    if (newNumber) {
      setDisplay(String(num));
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperation = (op) => {
    const current = parseFloat(display);
    
    if (previousValue === null) {
      setPreviousValue(current);
    } else if (operation && !newNumber) {
      const result = calculate(previousValue, current, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }
    
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (prev, curr, op) => {
    switch (op) {
      case '+': return prev + curr;
      case '-': return prev - curr;
      case '×': return prev * curr;
      case '÷': return prev / curr;
      default: return curr;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const current = parseFloat(display);
      const result = calculate(previousValue, current, operation);
      
      // Easter egg: 69 × 666
      if ((previousValue === 69 && current === 666 && operation === '×') ||
          (previousValue === 666 && current === 69 && operation === '×')) {
        setDisplay('A77 3lik a 7ubi ❤️');
        setPreviousValue(null);
        setOperation(null);
        setNewNumber(true);
        setTimeout(() => {
          setDisplay(String(result));
        }, 2000);
        return;
      }
      
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleToggleSign = () => {
    setDisplay(String(parseFloat(display) * -1));
  };

  const handlePercent = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  const Button = ({ children, onClick, className = '' }) => (
    React.createElement('button', {
      onClick: onClick,
      className: `h-16 text-xl font-semibold rounded-lg transition-all hover:opacity-80 active:scale-95 ${className}`
    }, children)
  );

  return (
    React.createElement('div', { className: 'flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-gray-800' },
      React.createElement('div', { className: 'bg-gray-950 p-6 rounded-2xl shadow-2xl w-80' },
        React.createElement('div', { className: 'bg-gray-800 rounded-lg p-6 mb-4 text-right' },
          React.createElement('div', { className: 'text-5xl font-light text-white break-all' }, display)
        ),
        React.createElement('div', { className: 'grid grid-cols-4 gap-3' },
          React.createElement(Button, { onClick: handleClear, className: 'bg-gray-600 text-white' }, 'AC'),
          React.createElement(Button, { onClick: handleToggleSign, className: 'bg-gray-600 text-white' }, '+/-'),
          React.createElement(Button, { onClick: handlePercent, className: 'bg-gray-600 text-white' }, '%'),
          React.createElement(Button, { onClick: () => handleOperation('÷'), className: 'bg-pink-500 text-white' }, '÷'),

          React.createElement(Button, { onClick: () => handleNumber(7), className: 'bg-gray-700 text-white' }, '7'),
          React.createElement(Button, { onClick: () => handleNumber(8), className: 'bg-gray-700 text-white' }, '8'),
          React.createElement(Button, { onClick: () => handleNumber(9), className: 'bg-gray-700 text-white' }, '9'),
          React.createElement(Button, { onClick: () => handleOperation('×'), className: 'bg-pink-500 text-white' }, '×'),

          React.createElement(Button, { onClick: () => handleNumber(4), className: 'bg-gray-700 text-white' }, '4'),
          React.createElement(Button, { onClick: () => handleNumber(5), className: 'bg-gray-700 text-white' }, '5'),
          React.createElement(Button, { onClick: () => handleNumber(6), className: 'bg-gray-700 text-white' }, '6'),
          React.createElement(Button, { onClick: () => handleOperation('-'), className: 'bg-pink-500 text-white' }, '-'),

          React.createElement(Button, { onClick: () => handleNumber(1), className: 'bg-gray-700 text-white' }, '1'),
          React.createElement(Button, { onClick: () => handleNumber(2), className: 'bg-gray-700 text-white' }, '2'),
          React.createElement(Button, { onClick: () => handleNumber(3), className: 'bg-gray-700 text-white' }, '3'),
          React.createElement(Button, { onClick: () => handleOperation('+'), className: 'bg-pink-500 text-white' }, '+'),

          React.createElement(Button, { onClick: () => handleNumber(0), className: 'col-span-2 bg-gray-700 text-white' }, '0'),
          React.createElement(Button, { onClick: handleDecimal, className: 'bg-gray-700 text-white' }, '.'),
          React.createElement(Button, { onClick: handleEquals, className: 'bg-pink-500 text-white' }, '=')
        )
      )
    )
  );
}

ReactDOM.render(React.createElement(Calculator), document.getElementById('root'));