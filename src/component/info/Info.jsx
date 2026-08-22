import { Data } from "../data/Data";
import { useParams } from "react-router-dom";

export function Info() {
  const { id } = useParams();

  const car = Data.find((curr) => curr.id === Number(id));

  // If wrong ID is entered in URL
  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold text-red-500">
          Car Not Found 🚗
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">

        {/* Car Image */}
        <div className="w-full bg-gray-200 flex justify-center">
          <img
            src={car.image}
            alt={car.model}
            className="w-full max-w-3xl h-96 object-cover"
          />
        </div>

        {/* Car Details */}
        <div className="p-8">

          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            {car.brand} {car.model}
          </h1>

          <p className="text-gray-500 text-lg mb-6">
            {car.year} • {car.fuelType} • {car.transmission}
          </p>

          {/* Price */}
          <div className="mb-8">
            <p className="text-gray-500 text-sm">
              Price
            </p>

            <h2 className="text-3xl font-bold text-green-600">
              ₹{car.price.toLocaleString("en-IN")}
            </h2>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">

            <div className="bg-gray-100 p-4 rounded-xl">
              <p className="text-gray-500 text-sm">
                Brand
              </p>
              <p className="font-semibold text-lg">
                {car.brand}
              </p>
            </div>

            <div className="bg-gray-100 p-4 rounded-xl">
              <p className="text-gray-500 text-sm">
                Model
              </p>
              <p className="font-semibold text-lg">
                {car.model}
              </p>
            </div>

            <div className="bg-gray-100 p-4 rounded-xl">
              <p className="text-gray-500 text-sm">
                Year
              </p>
              <p className="font-semibold text-lg">
                {car.year}
              </p>
            </div>

            <div className="bg-gray-100 p-4 rounded-xl">
              <p className="text-gray-500 text-sm">
                Fuel Type
              </p>
              <p className="font-semibold text-lg">
                {car.fuelType}
              </p>
            </div>

            <div className="bg-gray-100 p-4 rounded-xl">
              <p className="text-gray-500 text-sm">
                Transmission
              </p>
              <p className="font-semibold text-lg">
                {car.transmission}
              </p>
            </div>

            <div className="bg-gray-100 p-4 rounded-xl">
              <p className="text-gray-500 text-sm">
                Mileage
              </p>
              <p className="font-semibold text-lg">
                {car.mileage}
              </p>
            </div>

            <div className="bg-gray-100 p-4 rounded-xl">
              <p className="text-gray-500 text-sm">
                Color
              </p>
              <p className="font-semibold text-lg">
                {car.color}
              </p>
            </div>

            <div className="bg-gray-100 p-4 rounded-xl">
              <p className="text-gray-500 text-sm">
                Seating Capacity
              </p>
              <p className="font-semibold text-lg">
                {car.seatingCapacity} Seats
              </p>
            </div>

          </div>

          {/* Welcome Message */}
          <p className="mt-8 text-center text-gray-600 text-lg">
            Welcome TO the Car Galaxy 🚗
          </p>

        </div>
      </div>

    </div>
  );
}