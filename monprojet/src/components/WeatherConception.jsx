import React ,{useState} from 'react'

import styles from '../styles/UseState.module.css'

export default function WeatherConception() {
    const [weather, setweather] =useState ({
        city : 'Tunis',
        temperature : 25 ,
        condition : 'Ensoleillé'

    })
    const updateTemperature =()=>{
        setweather((prevWeather) =>({
            ...prevWeather ,
            temperature : prevWeather.temperature +1 }
        ))}
     const updateCity=()=>{
        setweather((prevcity) =>({
            ...prevcity ,
            city: prevcity.city?!'Tunis':'Bizerte'}
        ))}
     const updateCondition=()=>{
        setweather((prevcondition) =>({
            ...prevcondition ,
            city: prevcondition.condition?!'Ensoleillé':'Pluie'}
        ))}



  return (
    <div style={{textAlign: 'center', marginTop :'40px'}}>
        <h2> Méteo Actuelle</h2> 
        <p> Ville :{weather.city} </p>
        <p>Température :{weather.temperature}°C </p>
        <p>Condition : {weather.condition}  </p>
        <button className={styles.btnStyle} onClick={updateTemperature}>
            Augmenter la température
        </button>
        <button className={styles.btnStyle} onClick={updateCity}>
            Changer la ville
        </button>
        <button className={styles.btnStyle} onClick={updateCondition}>
            Changer la condition

        </button>
    </div>
    
  )
}
