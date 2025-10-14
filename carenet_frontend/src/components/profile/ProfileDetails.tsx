import React from "react";
import { Button } from "@/app/client/ui/button";

const ProfileDetails = () => {
  const info = {
    fullName: "Pyae Phyoe",
    phone: "+95 987654321",
    address: "Yangon, Myanmar",
    about: "Passionate donor who loves helping others.",
  };

  return (
    <div className="space-y-5">
      <h3 className="text-xl font-semibold text-gray-800 border-b border-gray-100 pb-2">
        Personal Information
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-700">
        <p><strong>Full Name:</strong> {info.fullName}</p>
        <p><strong>Phone:</strong> {info.phone}</p>
        <p><strong>Address:</strong> {info.address}</p>
      </div>

      <div>
        <p className="text-gray-700"><strong>About:</strong> {info.about}</p>
      </div>

      <Button
        variant="gradient"
        className="mt-4 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
      >
        Edit Profile
      </Button>
    </div>
  );
};

export default ProfileDetails;
