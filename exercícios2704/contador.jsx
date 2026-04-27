import { useState } from 'react';

function App() {
  const [contador, setContador] = useState(0);

  function incrementar() {
    setContador(prev => prev + 1);
  }

  function decrementar() {
    setContador(prev => prev - 1);
  }

  function resetar() {
    setContador(0);
  }

  return (
    <div>
      <h1>Contador: {contador}</h1>
      <button disabled={contador === 10} onClick={incrementar}>Incrementar</button>
      <button disabled={contador === 0} onClick={decrementar}>Decrementar</button>
      <button onClick={resetar}>Resetar</button>


    </div>
  );
}

export default App;
