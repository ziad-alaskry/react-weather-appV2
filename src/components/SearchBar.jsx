import { useState } from "react";

export default function SearchBar({ onSearch }) {
const [value, setValue] = useState("");

const handleSubmit = () => {
onSearch(value);
};

const debounce = (fn, delay) => {
let timeout;
return (...args) => {
clearTimeout(timeout);
timeout = setTimeout(() => fn(...args), delay);
};
};

const debouncedInput = debounce((v) => {
console.log("Input debounced:", v);
}, 500);

return ( 
<div className="flex flex-col gap-3">
<input
type="text"
placeholder="Enter city name"
value={value}
onChange={(e) => {
setValue(e.target.value);
debouncedInput(e.target.value);
}}
onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
className="border border-gray-300 p-3 rounded w-full
 focus:outline-none focus:ring-2 focus:ring-blue-500"
/>

  <button
    onClick={handleSubmit}
    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
  >
    Search
  </button>
</div>
);
}
