import React, { useEffect, useRef, useState } from "react"
function DisplayWeatherData({ weather }) {
    let days = weather.days
    let day = days[0]
const [ selectedDay, setSelectedDay ] = useState(days[0])

    const inputRef = useRef(null)

    const handleTemp = (temp) => {
        if (temp > 15 ) {
            return "/images/hot-weather.png"
        } else if(temp > 5) {
            return "/images/mild-weather.png"
        } else {
            return "/images/cold-weather.jpeg"
        }
    }

    

    const handleClick = (day) => {
        setSelectedDay(day)
        inputRef.current.focus()
    }

    return (
        <>
        <div className="weather-container" style={ { backgroundImage: `url(${ handleTemp(selectedDay.temp)})`}}>
           <div className="date-container">
               <div className="text-stroke-grey">Date:</div>
               <div className="text-glow-blue">{selectedDay.datetime.slice(5)}</div>
           </div>
              <div className="temperature-container">
                  <div className="text-stroke-grey"> Temperature: </div>
                  <div className="text-glow-blue">{selectedDay.temp}°C</div>
              </div>
              <div className="weather-conditions-container">
                  <div className="text-stroke-grey">Weather Conditions:</div>
                  <div className="text-glow-blue"> { selectedDay.conditions}</div>
                  <img src={`/images/icons/${selectedDay.icon}.png`} alt="" />
              </div>
              <div className="location-container">
                  <div className="text-stroke-grey">Location:</div>
                  <div className="text-glow-blue">{weather.resolvedAddress}</div>
              </div>
           <div className="timezone-container">
                <div className="text-stroke-grey">Timezone:</div>
               <div className="text-glow-blue">{weather.timezone}</div>
           </div>
        </div>
        <div className="days-container">
            { days.map((day)=> {
                return <div className={`day-container hover-lift ${ selectedDay.datetime === day.datetime ? "selected" : "" }`} onClick={ () => handleClick(day)} >
                    <div>{day.datetime.slice(5)}</div>
                    <img src={ `/images/icons/${day.icon}.png`} alt="" />
                    <div>{day.temp}°C</div>
                </div>
            })}
        </div>
        </>
    )
}

export { DisplayWeatherData }