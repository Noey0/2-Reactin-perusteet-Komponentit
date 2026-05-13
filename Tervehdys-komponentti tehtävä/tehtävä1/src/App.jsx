// App.jsx
import Tervehdys from "./Tervehdys";

function App() {
  return (
    <div>
      {/* Tässä lähetetään "nimi"-propsi komponentille */}
      <Tervehdys nimi="Noah" />
      <Tervehdys nimi="Jaacob" />
    </div>
  );
}

export default App;
