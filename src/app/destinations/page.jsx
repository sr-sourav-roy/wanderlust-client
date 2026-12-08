import DestinationCard from "@/components/DestinationCard";
import { Suspense } from "react";

const DestinationPage = async () => {
  const res = await fetch("http://localhost:5000/destinations");
  const destintions = await res.json();
  return (
    <div className="mt-7 max-w-7xl mx-auto">
      <h1 className="text-xl font-bold mb-5">All Destinations</h1>
      <div className="grid grid-cols-4 gap-10">
        {destintions.map((destintion) => (
          <DestinationCard
            key={destintion._id}
            destintion={destintion}
          ></DestinationCard>
        ))}
      </div>
    </div>
  );
};

export default function page() {
  return (
    <Suspense fallback862={<p>Loading destiantion.....</p>}>
      <DestinationPage></DestinationPage>
    </Suspense>
  );
}
