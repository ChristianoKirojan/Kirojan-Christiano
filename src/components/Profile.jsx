import React from "react";

const Profile = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-6 mb-6 text-center">
      
      <img
        src="/puc.jpg"
        alt="Profile"
        className="w-40 h-40 rounded-full object-cover"
      />

      <p className="text-gray-700 italic bg-green-50 p-6 rounded-lg shadow-md">
        I'm an avid gamer. He often spends his free time trying out various types of games, from strategy and adventure games to online multiplayer games. This hobby is not only entertaining for him, but also a way to socialize with friends through the gaming community. Furthermore, Andi enjoys keeping up with the latest game developments, reading tips and tricks, and watching streams of his favorite games. This hobby has taught him to think quickly, strategically, and creatively in solving challenges.
      </p>

      <section id="experience" className="w-full">
        <h1 className="text-left text-xl font-semibold text-gray-800 mb-2">
          Experience
        </h1>

        <div className="bg-green-50 p-6 rounded-lg shadow-md text-left">
          <p className="text-gray-700 italic">
            I've had a passion for gaming for the past few years. I usually spend my free time trying out various types of games, from strategy games to adventure games, to online games with friends. For me, gaming isn't just entertainment; it's also a way to learn to think quickly, strategize, and enhance my creativity. I also enjoy keeping up with the latest game developments, reading tips and tricks, and watching streams of my favorite games to broaden my knowledge and experience. This hobby has made me more patient in facing challenges and more open to collaborating with others in team games.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Profile;
