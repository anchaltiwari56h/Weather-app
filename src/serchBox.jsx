import { useState } from 'react';
import './search.css';


export default function Search({updateInfo}){
    let [city, setCity]= useState("");
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

    let  getWeatherInfo = async()=>{
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jasonRes = await response.json();
     
     
    let result ={
        city: jasonRes.name,
        temp: jasonRes.main.temp,
        humidity : jasonRes.main.humidity,
        feels_like: jasonRes.main.feels_like,
        weather: jasonRes.weather[0].description,
        pres: jasonRes.main.pressure,
        main: jasonRes.weather[0].main,
    }
     
        return result;
     };

    
    let handleChnge = (event)=>{
        setCity(event.target.value);
    }

    let handleSubmit = async (evnt)=>{
        evnt.preventDefault();
         setCity("");
        let newinfo = await getWeatherInfo();
         updateInfo(newinfo);
      
    }
   
    return(
    <div className='Main' >
        <div className='head'>
          <h2> Weather App</h2>
        </div>
          <div className='search'>
             <form action="" onSubmit={handleSubmit}>
               <div className='input'>
                  
                   <input 
                     type="text"  
                      placeholder="Enter the city name"
                      value={city}
                     onChange={handleChnge}
                     /> 
                     <button type='submit' >Search</button>
           
                     </div>
                   
                   
              </form>
           </div>
       </div>
       
    )
}