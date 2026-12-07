import Image from "next/image";
import { FiMapPin } from "react-icons/fi";
import { SlCalender } from "react-icons/sl";

const DestinationCard = ({ destintion }) => {
  const {
    category,
    country,
    description,
    destinationName,
    duration,
    imageUrl,
  } = destintion;
  console.log(destintion);
  return (
    <div>
      <Image
        alt={destinationName}
        src={imageUrl?.trim()}
        height={400}
        width={400}
      />
      <div>
        <div className="flex items-center gap-1">
          <FiMapPin /> <span>{country}</span>
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default DestinationCard;
