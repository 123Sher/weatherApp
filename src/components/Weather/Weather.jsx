import React, { useEffect, useRef, useState } from 'react'
import './Weather.css';
import search_icon from '../../assets/search.png';
import clear_icon from '../../assets/clear.png';
import cloud_icon from '../../assets/cloud.png';
import drizzle_icon from '../../assets/drizzle.png';
import humidity_icon from '../../assets/humidity.png';
import rain_icon from '../../assets/rain.png';
import snow_icon from '../../assets/snow.png';
import wind_icon from '../../assets/wind.png';

const Weather = () => {
  
  const [weatherData,setWeatherData] = useState(null);
  const [error,setError] = useState(null);
  
  const inputRef = useRef('');

  const search = async (city) => {
    if(city != '')
    {
      try{
        console.log(import.meta.env.VITE_APP_ID);
       
        const url = `https://api.weatherapi.com/v1/current.json?key=${import.meta.env.VITE_APP_ID}&q=${city}&aqi=no`;

        const response = await fetch(url);
        const data = await response.json();

        console.log(data);
        if(data.error)
        {
          throw new Error(data.error?.message || 'Something went wrong');
        }
        
        setError(null);
        setWeatherData({
          humidity:data.current.humidity,
          windSpeed:data.current.wind_kph,
          temperature:Math.floor(data.current.temp_c),
          location:data.location.name,
          icon:"https:" + data.current.condition.icon,

        })
        inputRef.current.value = '';
      }
      catch(error){
        console.log(error);
        setError(error.message);
        setWeatherData(null);
      }
    }
    else
      alert('Please enter a place');
    
  }

  useEffect(()=>{    
    search("Australia");
  },[]);

  return (
    
    <div className='weather'>
      {
      error?
      (
        <>
          <div className="search-bar">
            <input ref={inputRef} type='text' name='place' placeholder='search'/>
            <img src={search_icon} alt="" style={{width:'3em',cursor:'pointer'}} onClick={() => search(inputRef.current.value)} />
           </div>
          <div className='error-box'>
            <p>{error}</p>
          </div>
        </>
        
      ): weatherData ? (
          <>
            <div className="search-bar">
            <input ref={inputRef} type='text' name='place' placeholder='search'/>
            <img src={search_icon} alt="" style={{width:'3em',cursor:'pointer'}} onClick={() => search(inputRef.current.value)} />
          </div>
          <img src={weatherData.icon} alt='' style={{width:'15em'}} className='weather-icon'/>
          <p className='temperature'>{weatherData.temperature}°</p>
          <p className='location'>{weatherData.location}</p>
          <div className='weather-data'>
            <div className='col'>
              <img src={humidity_icon} alt='' style={{width:'2em',height:'2em'}} />
              <div className='humidity-data'>
                <p style={{fontSize:'30px'}}>{weatherData.humidity}%</p>
                <p>humidity</p>
              </div>
            </div>
            <div className='col'>
              <img src={wind_icon} alt='' style={{width:'2em',height:'2em'}} />
              <div className='wind-data'>
                <p style={{fontSize:'30px'}}>{weatherData.windSpeed}Km/h</p>
                <p>Wind Speed</p>
              </div>
            </div>
          </div>
          </>
        ) : (
          <p>Loading....</p>
        )}
      
    </div>
  )
}

export default Weather;
