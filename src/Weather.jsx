
import React, { useEffect, useState } from 'react'
import SearchIcon from './assets/search-white.svg'
import snow from './assets/snow.jpg'
import humidimg from './assets/humidity.jpg'
import windimg from './assets/wind-logo.jpg'
import sunny from './assets/sunny.jpg'
import sunny_wind from './assets/sunny_wind.jpg'
import drizzle from './assets/drizzle.jpg'
import rainy from './assets/rainy.jpg'
import foggy from './assets/foggy.jpg'
import './Weather.css'

export const Weather = () => {
  const [temp,setTemp]=useState(0)
  const [city,setCity]=useState("chennai")
  const [country,setCountry]=useState("IN")
  const [lat,setLat]=useState(0)
  const [lon,setLon]=useState(0)
  const [wind,setWind]=useState(0)
  const [humid,setHumid]=useState(0)
  const [t,setT]=useState("chennai")
  const [icon,setIcon]=useState(sunny)
  const weathericon={
    "01d":sunny,
    "01n":sunny,
    "02d":sunny_wind,
    "02n":sunny_wind,
    "03d":drizzle,
    "03n":drizzle,
    "04d":drizzle,
    "04n":drizzle,
    "50d":foggy,
    "09d":rainy,
    "09n":rainy,
    "10d":rainy,
    "10n":rainy,
    "13d":snow,
    "13n":snow,
  }
  function caller (e) {
    if (e.key==="Enter"){
        setter();
    }
  }
  async function setter(e){
    const url=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=90f38c4cf613a3066273dea0f8d2bbcb`)
    const data=await url.json()
    setLat(data.coord.lat)
    setLon(data.coord.lon)
    setTemp(data.main.temp)
    setWind(data.wind.speed)
    setHumid(data.main.humidity)
    setCountry(data.sys.country)
    setCity(t)
    const iconvalue=data.weather[0].icon
    console.log(iconvalue)
    setIcon(weathericon[iconvalue])
    
  }
  function valuer(e){
    setT(e.target.value)
  
  }
  useEffect(()=>{
    setter()
  },[])
  return (
    <div className="box">
        <div className="search">
            <input type="text" onKeyDown={caller} onChange={valuer}  placeholder='Enter city Name'/>
            <img  className='icon-img' onClick={setter}src={SearchIcon}/>
        </div>    
        <div className='weather'>
          <div className='img'>
            <img className='weather-img' src={icon}/>
          </div>
          <div className='degree'>{temp}<sup>0</sup> C</div>
          <div className='city'>{city}</div>
          <div className='country'>{country}</div>
          <div className='cord'>
            <div className='axis'>
            <span className='spantag'>lat</span><br/>
            <span className='latval'>{lat}</span>
            </div>
            <div className='axis2'>
            <span className='spantag'>lon</span><br/>
            <span className='longval'>{lon}</span>
            </div>
          </div>
          <div className='logos'>
            <div className='last'>
                <img className='logo'src={humidimg}/>
                <span className='title'>humidity</span>
                <span className='span'>{humid}%</span>
            </div>
            <div className='last'>
              <img  className='logo'src={windimg}/>
              <span className='title'>wind</span>
              <span className='span'>{wind}km/hr</span>
            </div>
          </div>
        </div>   
    </div>
  )
}

