import React , {useState} from 'react'

export default function Exemple2() {
    const [weather , setweather] = useState("Soleil");
    const toggleweather = () =>{ setweather((prev) => (prev === "Soleil"?"Pluie":"Soleil"));};
  return (
    <div>
        <h1>Météo Actuelle : {weather}</h1>
        <button onClick={toggleweather}>Changer la météo</button>

        </div>
  );
}
