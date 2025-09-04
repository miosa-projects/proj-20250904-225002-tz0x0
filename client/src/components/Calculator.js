import React, { useState } from 'react';
import api from '../services/api';

const Calculator = () => {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [operation, setOperation] = useState('add');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleCalculate = async () => {
    setError('');
    setResult(null);

    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA) || isNaN(numB)) {
      setError('Please enter valid numbers.');
      return;
    }

    try {
      const { data } = await api.post(`/${operation}`, { a: numA, b: numB });
      setResult(data.result);
    } catch (err) {
      setError(err.response?.data?.error || 'Server error');
    }
  };

  return (
    <div className="calculator">
      <div className="inputs">
        <input
          type="number"
          placeholder="First number"
          value={a}
          onChange={(e) => setA(e.target.value)}
        />
        <select value={operation} onChange={(e) => setOperation(e.target.value)}>
          <option value="add">+</option>
          <option value="subtract">-</option>
          <option value="multiply">×</option>
          <option value="divide">÷</option>
        </select>
        <input
          type="number"
          placeholder="Second number"
          value={b}
          onChange={(e) => setB(e.target.value)}
        />
      </div>

      <button onClick={handleCalculate}>Calculate</button>

      {result !== null && <div className="result">Result: {result}</div>}
      {error && <div className="error">{error}</div>}
    </div>
  );
};

export default Calculator;