"use client";
import { authClient } from "@/lib/auth-client";
import { Button, Card, DateField, Label } from "@heroui/react";
import React, { useState } from "react";

const BookingCard = ({ destinationsData }) => {
  const [departureDate, setDepartureDate] = useState(null);

  const { price, description, destinationName, duration, imageUrl, _id } =
    destinationsData;

  const { data: session } = authClient.useSession();
  const user = session?.user;

  const handleBooking = async () => {
    if (!user) {
      alert("Must be login for booking");
      return;
    }

    if (!departureDate) {
      alert("please kindly departuredata");
      return;
    }

    const bookingData = {
      userId: user.id,
      userImage: user.image,
      userName: user.name,
      destinationId: _id,
      description,
      destinationName,
      duration,
      imageUrl,
      departureDate: new Date(departureDate),
    };

    try {
      const res = await fetch("http://localhost:5000/booking", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(bookingData),
      });

      const data = await res.json();
      console.log(data);
      alert("seccussfully");
    } catch (error) {
      console.error(error);
      alert("Error for Boooking");
    }
  };

  return (
    <Card className="border rounded-none mt-5 p-4">
      <p className="text-sm font-light">Starting from</p>
      <h3 className="text-3xl font-bold text-sky-400">${price}</h3>
      <p className="text-sm font-light">per person</p>

      <DateField
        onChange={setDepartureDate}
        className="w-[256px] my-4"
        name="date"
      >
        <Label>Departure Date</Label>
        <DateField.Group>
          <DateField.Input>
            {(segment) => <DateField.Segment segment={segment} />}
          </DateField.Input>
        </DateField.Group>
      </DateField>

      <Button
        onClick={handleBooking}
        className="rounded-none bg-sky-500 w-full"
        isDisabled={!user}
      >
        {user ? "Book Now" : "Login to Book"}
      </Button>
    </Card>
  );
};

export default BookingCard;
