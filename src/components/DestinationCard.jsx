import { Button } from "@heroui/react";
import { Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FiMapPin } from "react-icons/fi";
import { SlCalender } from "react-icons/sl";

const DestinationCard = ({ destintion }) => {
  const {
    _id,
    category,
    country,
    description,
    destinationName,
    duration,
    imageUrl,
    price,
  } = destintion;

  return (
    <div className="border-2">
      <Image
        alt={destinationName}
        src={imageUrl?.trim()}
        height={400}
        width={400}
      />
      <div className="p-6">
        <div className="flex items-center gap-2">
          <FiMapPin /> <span>{country}</span>
        </div>
        <div className="flex justify-between">
          <div>
            <div>
              <h2 className="text-2xl font-semibold my-3.5">{category}</h2>
            </div>
            <div className="flex gap-2 items-center">
              <Calendar /> {duration}
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold">{price}</h2>
          </div>
        </div>
      </div>
      <Link href={`/destinations/${_id}`}>
        <Button variant="ghost">Book Now</Button>
      </Link>
    </div>
  );
};

export default DestinationCard;
