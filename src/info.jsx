import { useState } from "react";
import './info.css'
import sun from './assets/sun.webp';
import rain from './assets/rain.webp';
import snow from './assets/snow.webp';
export default function Info( {info}){

  let weatherImage;
  if (info.humidity > 70) {
    weatherImage = rain;
  } else if (info.temp > 25) {
    weatherImage = sun;
  } else {
    weatherImage = snow;
  }

    return(
        <div>
            <div className="center"> 
              <div className="heading"> 
                 
                 <h1 className="temp"> 
                   <img src={weatherImage} alt="" />
                 { Math.round(info.temp)}&deg;C </h1> 
                </div>
               </div>

          <div className="info">
            <div className="info1">
              <i>City </i>  
               <br />{info.city}
            </div>
            <div className="info1">
              <i> Hummidity</i>   <br /> {info.humidity}
            </div>
            <div className="info1">
              <i>Weather </i>   <br /> {info.main}
          
            </div>
            <div className="info1">
            <i>Pressure</i> <br />{info.pres}
            </div>
            <div className="info1">
              
                <i>FeelsLlike</i>  <br />{info.feels_like}
            </div>
           
          </div>
         
        </div>
    )
}