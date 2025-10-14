import React from "react";
import { User } from "lucide-react";

const ProfileHeader = () => {
  const user = {
    name: "Pyae Phyoe",
    email: "pyaephyoe@example.com",
    role: "Donor",
    joinedDate: "March 2024",
  };

  return (
    <div className="flex items-center gap-6 border-b border-gray-100 pb-6 mb-6">
      <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-md">
        <User size={40} className="text-white" />
      </div>
      <div>
        <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
        <p className="text-gray-500">{user.email}</p>
        <span className="text-sm text-gray-400">
          Member since {user.joinedDate}
        </span>
      </div>
    </div>
  );
};

export default ProfileHeader;
