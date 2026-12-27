import React, { useState } from "react";
import { Link } from "react-router-dom";
import { DisplayWeatherData } from "./DisplayWeatherData";

export default function Home() {
    const  [ query, setQuery ] = useState("")
    const [ weather, setWeather ] = useState(null)

    const handleInput = (e) => {
        setQuery(e.target.value)
    }

    const handleSubmit = () => {
        fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${query}?unitGroup=metric`)
        .then((res) => {
            if(res.ok) {
                return res.json()
            }
            throw new Error("Network response was not ok.")
        })
        .then((res) => setWeather(res)), []
    }
   return (
    <div className="homepage-container">
        <div className="search-bar">
            <label htmlFor="search">Enter desired Location:</label>
            <input type="text" id="search" value={ query } onChange={ handleInput } />
            <button onClick={ handleSubmit }>Search</button>
        </div>
        { weather &&  <DisplayWeatherData weather={ weather }/>    }
    </div>
   )
}