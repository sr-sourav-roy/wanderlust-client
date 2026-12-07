import DestinationCard from "@/components/DestinationCard";

const DestinationPage = async () => {
  const res = await fetch("http://localhost:5000/destinations");
  const destintions = await res.json();
  return (
    <div className="mt-7">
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

export default DestinationPage;
