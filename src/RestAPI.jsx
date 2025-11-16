import React, { useEffect, useState } from "react";
import axios from "axios";
import Profile from "./components/Profile";

const RestAPI = () => {
  const [profile, setProfile] = useState(null);
  const [experience, setExperience] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/profile")
      .then((res) => setProfile(res.data))
      .catch((err) => console.error(err));

    axios
      .get("http://localhost:3000/experience")
      .then((res) => setExperience(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="space-y-6">
      <Profile profile={profile} />
    </div>
  );
};

export default RestAPI;
