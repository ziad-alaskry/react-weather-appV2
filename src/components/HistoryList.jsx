export default function HistoryList({ history, onSelect }) {
return ( <div className="mt-6 flex flex-col gap-2">
{history.map((city) => (
<div
key={city}
className="text-blue-600 cursor-pointer underline hover:text-blue-800 transition"
onClick={() => onSelect(city)}
>
{city} </div>
))} </div>
);
}
