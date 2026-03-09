// src/components/FilterButtons.jsx

export default function FilterButtons({ filter, setFilter }) {

  return (

    <div className="flex gap-2 mb-4">

      {["All","Tried","Untried"].map(f => (

        <button

          key={f}

          onClick={() => setFilter(f)}

          className={`px-2 py-1 rounded ${filter===f?'bg-blue-500 text-white':'bg-gray-300 dark:bg-gray-600'}`}

        >

          {f}

        </button>

      ))}

    </div>

  );

}