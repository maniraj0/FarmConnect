// src/pages/Profile.jsx
import React from "react";

const Profile = () => {
  const farmerData = JSON.parse(localStorage.getItem("farmerProfile"));

  if (!farmerData) {
    return <p className="text-center mt-10">Please login to view your profile.</p>;
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4 text-green-700">👤 Your Profile</h2>
      <p><strong>Name:</strong> {farmerData.name}</p>
      <p><strong>Location:</strong> {farmerData.location}</p>
      <p><strong>Crop Interest:</strong> {farmerData.cropInterest}</p>
    </div>
  );
};

export default Profile;
