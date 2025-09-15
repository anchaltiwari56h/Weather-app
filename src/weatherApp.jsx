import { useState } from 'react'
import Search from './serchBox';
import Info from './info'


export default function WeatherApp(){
    const [weatherinfo , setweatherInfo] = useState({
        city:"Mumbai",
        feels_like: 24.83,
        temp: 25.05,
        humidity: 47,
        weather:"haze",
        pres: 1004,
        main:"Humid"
    });

      let updateInfo = (newinfo )=> {
        setweatherInfo(newinfo);
      }
    return(
        <div>
            
               <Search updateInfo={updateInfo}/>
                  <Info  info= {weatherinfo}/>
        </div>
    )
}