import { useState } from 'react'

import  styles from '../styles/WeatherFormExample.module.css'

export default function WeatherForm() {
       const [weather, setWeather] =useState ({
             city : 'Tunis',
             temperature : 25 ,
             condition : 'Ensoleillé'
     
         })
       const handlechange = (e)=>{
        const {name,value} = e.target;
        setWeather((prev) => ({
          ...prev,
          [name]:value,
        }))
       };
       const resetWeather = () => {
        setWeather({
          city :"",
          temperature :"",
          condition :"",
        });

       };
  return (
    <div className={styles.form}>
        <form className={styles.form}>
            <input 
            type="text"
            name='city'
            value={weather.city}
            onChange={handlechange}
            placeholder='Nom de la ville'
            className={styles.input}
             />
            <input 
            type="number"
            name='temperature'
            value={weather.temperature}
            onChange={handlechange} 
             placeholder='Temperature(°C)'
            className={styles.input}
            />
            <select
            name='condition'
            value={weather.condition}
            onChange={handlechange}
            className={styles.select}           
            >
           <option value="ensoleillé">Ensoleillé</option>
                <option value="nuageux">Nuageux</option>
                <option value="pluvieux">Pluvieux</option>
                <option value="orageux">Orageux</option>
            </select>
            <button type="button" onClick={resetWeather} className={styles.resetbtn}>
            
                Réinitialiser
            
            </button>

            </form>

        <div className={styles.card}>
            <h3>Ville : {weather.city  || "-"}</h3>
            <h3>Température : {weather.temperature  || "-"}°C</h3>
            <h3>Condition : {weather.condition  || "-"}</h3>
        </div>

    </div>
   

   
  );
}

