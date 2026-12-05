const DestinationPage = async () => {
  const res = await fetch("http://localhost:5000/destinations");
  const destinntions = await res.json();
  return (
    <div>
      <h1 className="text-xl font-bold">All Destinations</h1>
      {destinntions.length}
    </div>
  );
};

export default DestinationPage;
