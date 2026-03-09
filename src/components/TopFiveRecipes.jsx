// src/components/TopFiveRecipes.jsx

import { FaStar } from "react-icons/fa";



export default function TopFiveRecipes({ recipes }) {

  const top5 = [...recipes].sort((a,b) => b.rating - a.rating).slice(0,5);



  if(top5.length === 0) return null;



  return (

    <div className="mb-4">

      <h2 className="font-bold mb-2">Top 5 Rețete ⭐</h2>

      <ul>

        {top5.map(r => (

          <li key={r.id} className="flex gap-2 items-center">

            <span>{r.title}</span>

            <span className="flex">{[...Array(r.rating)].map((_,i) => <FaStar key={i} color="gold" />)}</span>

          </li>

        ))}

      </ul>

    </div>

  );

}