import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import HistoryList from "./components/HistoryList";
import useWeather from "./hooks/useWeather";

function App() {
const [unit, setUnit] = useState("celsius");
const [history, setHistory] = useState([]);
const { weather, fetchWeather } = useWeather();

const handleSearch = async (city) => {
const formatted = city.trim();
if (!formatted) return;
await fetchWeather(formatted);

setHistory((prev) => {
  if (prev.includes(formatted)) return prev;
  return [formatted, ...prev].slice(0, 5);
});


};

return ( <div className="max-w-lg mx-auto p-6"> <h1 className="text-3xl font-bold mb-4 text-center">React Weather App</h1>


  <SearchBar onSearch={handleSearch} />

  <button
    className="bg-blue-600 text-white px-4 py-2 rounded w-full my-4 hover:bg-blue-700 transition"
    onClick={() =>
      setUnit(unit === "celsius" ? "fahrenheit" : "celsius")
    }
  >
    °C / °F
  </button>

  <WeatherCard weather={weather} unit={unit} />

  <HistoryList history={history} onSelect={handleSearch} />
</div>


);
}

export default App;
