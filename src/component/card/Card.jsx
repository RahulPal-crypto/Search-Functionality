import { useState } from "react";
import { Data } from "../../component/data/Data";
import { Button } from "../button'/Button";


function Card() {
  const [search, setSearch] = useState("");

  const getValue = (evt) => {
    setSearch(evt.target.value);
  };

  const filterOut = Data.filter((curr) => {
    return (
      curr.brand.toLowerCase().includes(search.toLowerCase()) ||
      curr.model.toLowerCase().includes(search.toLowerCase()) ||
      curr.fuelType.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">

      {/* Main Container */}
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800">
            🚗 Car Galaxy
          </h1>

          <p className="text-slate-500 mt-2">
            Find your perfect car
          </p>
        </div>

        {/* Search Box */}
        <div className="bg-white rounded-2xl shadow-lg p-5 mb-8">

          <input
            type="text"
            placeholder="Search by brand, model or fuel type..."
            value={search}
            onChange={getValue}
            className="
              w-full
              px-5
              py-4
              rounded-xl
              border
              border-slate-200
              outline-none
              text-slate-700
              placeholder-slate-400
              focus:ring-2
              focus:ring-blue-500
              focus:border-transparent
              transition
            "
          />

        </div>

        {/* Results */}
        <div className="flex flex-col gap-5">

          {filterOut.length > 0 ? (
            filterOut.map((curr) => (
              <div
                key={curr.id}
                className="
                  bg-white
                  rounded-2xl
                  shadow-md
                  hover:shadow-xl
                  transition-all
                  duration-300
                  p-5
                  flex
                  flex-col
                  md:flex-row
                  items-center
                  gap-6
                "
              >

                {/* Image */}
                <div className="w-full md:w-56 flex-shrink-0">
                  <img
                    src={curr.image}
                    alt={curr.model}
                    className="
                      w-full
                      h-40
                      object-cover
                      rounded-xl
                    "
                  />
                </div>

                {/* Car Information */}
                <div className="flex-1 w-full">

                  <h2 className="text-2xl font-bold text-slate-800">
                    {curr.brand} {curr.model}
                  </h2>

                  <p className="text-slate-500 mt-1">
                    {curr.year} • {curr.transmission}
                  </p>

                  {/* Details */}
                  <div className="flex flex-wrap gap-3 mt-4">

                    <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-lg text-sm">
                      ⛽ {curr.fuelType}
                    </span>

                    <span className="bg-green-50 text-green-700 px-3 py-1 rounded-lg text-sm">
                      🛣️ {curr.mileage}
                    </span>

                    <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-lg text-sm">
                      🎨 {curr.color}
                    </span>

                    <span className="bg-orange-50 text-orange-700 px-3 py-1 rounded-lg text-sm">
                      👥 {curr.seatingCapacity} Seats
                    </span>

                  </div>

                </div>

                {/* Price + Button */}
                <div className="w-full md:w-44 flex flex-col items-center md:items-end gap-4">

                  <div>
                    <p className="text-sm text-slate-400">
                      Starting from
                    </p>

                    <p className="text-2xl font-bold text-green-600">
                      ₹{curr.price.toLocaleString("en-IN")}
                    </p>
                  </div>

                   <Button id = {curr.id} />

                </div>

              </div>
            ))
          ) : (

            /* No Result */
            <div className="bg-white rounded-2xl shadow-md p-10 text-center">
              <h2 className="text-2xl font-bold text-slate-700">
                No Cars Found 🚗
              </h2>

              <p className="text-slate-400 mt-2">
                Try searching with another brand, model or fuel type.
              </p>
            </div>

          )}

        </div>

      </div>
    </div>
  );
}

export default Card;