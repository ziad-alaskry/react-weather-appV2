// 63f6de5d9e6b4ab8976db92f8319d630
const API_KEY = '63f6de5d9e6b4ab8976db92f8319d630' 
import { useState } from "react";
export default function useWeather() {
    const [weather, setWeather] = useState(null)
    const fetchWeather = async (city) => {
        try{
            const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
            )
            if(!res.ok) throw new Error('City not found')
            const data = await res.json()
            setWeather(data)
        } catch(error) {
          alert(error.message)  
        }
    }
    return {weather , fetchWeather}
}