import BookingCard from "@/components/BookingCard";
import DeleteDig from "@/components/DeleteDig";
import { EditModal } from "@/components/EditModal";

import { Calendar } from "lucide-react";
import Image from "next/image";
import { Suspense } from "react";

import { FiMapPin } from "react-icons/fi";

const DestinationDetailsPagge = async ({ params }) => {
  const { id } = await params;
  const res = await fetch(`http://localhost:5000/destinations/${id}`);
  const destinationsData = await res.json();
  // console.log(destinationsData)
  const {
    category,
    country,
    description,
    destinationName,
    duration,
    imageUrl,
    price,
  } = destinationsData;
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-end items-center gap-3 mt-5">
        <EditModal destinationsData={destinationsData} />
        <DeleteDig destinationsData={destinationsData}></DeleteDig>
      </div>
      <h3 className="text-2xl font-bold mt-5 my-6">
        DestinationDetatilsPages:
      </h3>
      <Image
        className="w-full h-100 object-cover"
        alt={destinationName}
        src={imageUrl?.trim()}
        height={400}
        width={800}
      />
      <div className="flex justify-between">
        <div className="p-6">
          <div className="flex items-center gap-2">
            <FiMapPin /> <span>{country}</span>
          </div>

          <div className="my-5">
            <div>
              <h2 className="text-3xl font-semibold">{category}</h2>
            </div>
            <div className="flex gap-2 items-center mt-5">
              <Calendar /> {duration}
            </div>
            <h3 className="text-2xl font-semibold">{price}</h3>
          </div>
          <div>
            <h1 className="text-3xl font-semibold">OverView</h1>
            <h1 className="text-xl font-semibold w-1/2">{description}</h1>
          </div>
        </div>
        <div>
          <BookingCard destinationsData={destinationsData}></BookingCard>
        </div>
      </div>
    </div>
  );
};

export default function page({ params }) {
  return (
    <Suspense fallback={<p>Loading...............?</p>}>
      <DestinationDetailsPagge params={params}></DestinationDetailsPagge>
    </Suspense>
  );
}
