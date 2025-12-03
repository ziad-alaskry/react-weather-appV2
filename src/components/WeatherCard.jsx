export default function WeatherCard({weather, unit}) {
    if(!weather) return null 
    const tempC = weather.main.temp 
    const temp = unit === "celsius" ? tempC : tempC * 1.8 + 32
    const unitSymbol = unit === 'celsius' ? "°C" : "°F"
    return (
        <div className="bg-gray-100 shadow-md p-5 rounded-lg mt-6"> 
        <h2 className="text-xl font-semibold mb-2">
        {weather.name}, {weather.sys.country} </h2> 
        <p className="text-lg">Temperature: {temp.toFixed(1)} {unitSymbol}</p>
        <p className="text-gray-700 capitalize">
        Weather: {weather.weather[0].description} </p> </div>
    )
}


