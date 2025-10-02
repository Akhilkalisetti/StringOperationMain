import { useState } from 'react';

function App() {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [results, setResults] = useState('');

  const handleStringOperations = () => {
    let res = '';

    res += `<strong>Name Length:</strong> ${name.length}<br>`;
    res += `<strong>Address Length:</strong> ${address.length}<br><br>`;

    res += `<strong>Name (Uppercase):</strong> ${name.toUpperCase()}<br>`;
    res += `<strong>Address (Uppercase):</strong> ${address.toUpperCase()}<br><br>`;

    res += `<strong>Name (Lowercase):</strong> ${name.toLowerCase()}<br>`;
    res += `<strong>Address (Lowercase):</strong> ${address.toLowerCase()}<br><br>`;

    res += `<strong>Name Substring (first 5 chars):</strong> ${name.substring(0, 5)}<br>`;
    res += `<strong>Address Substring (first 5 chars):</strong> ${address.substring(0, 5)}<br><br>`;

    res += `<strong>Name (spaces replaced):</strong> ${name.replace(/ /g, '_')}<br>`;
    res += `<strong>Address (spaces replaced):</strong> ${address.replace(/ /g, '_')}<br>`;

    setResults(res);
  };

  return (
    <div style={{ padding: "200px", textAlign: "center" }}>
      <h2>User Information Form</h2>
      <div style={{ marginBottom: '10px' }}>
        <label>Name: </label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
        />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>Address: </label>
        <input
          type="text"
          value={address}
          onChange={e => setAddress(e.target.value)}
        />
      </div>
      <button onClick={handleStringOperations}>Submit</button>

      <h3>Results:</h3>
      <div
        style={{ marginTop: '20px' }}
        dangerouslySetInnerHTML={{ __html: results }}
      />
    </div>
  );
}

export default App;