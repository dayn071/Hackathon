import React from 'react';

const AboutUs = () => {
  // Example team members
  const teamMembers = [
    { name: "Muhammad Dayn", role: "Founder & CEO" },
    { name: "Waleed Saeed", role: "Operations Manager" },
    { name: "Mahad Sajjad", role: "Head of Marketing" },
  ];

  return (
    <div className="flex flex-col bg-gray-50 min-h-screen p-4 md:p-16">
      {/* Hero / Title */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-2">About Us</h1>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
      </div>

      {/* About Text Section */}
      <div className="max-w-4xl mx-auto text-gray-700 space-y-6">
        <p className="text-lg md:text-xl">
          Welcome to our platform! We are dedicated to making a difference by connecting donors with those in need. 
          Our mission is to create a transparent and effective system for helping communities worldwide.
        </p>
        <p className="text-lg md:text-xl">
          Our team works tirelessly to ensure that every campaign reaches its maximum potential and that donations make the greatest impact possible. 
          We believe in accountability, empathy, and the power of collective action.
        </p>
      </div>

      {/* Mission / Vision Section */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-start gap-4">
          <h2 className="text-2xl font-semibold text-primary">Our Mission</h2>
          <p className="text-gray-700">
            To empower communities by facilitating meaningful donations and ensuring that every contribution reaches the people who need it the most.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-start gap-4">
          <h2 className="text-2xl font-semibold text-primary">Our Vision</h2>
          <p className="text-gray-700">
            A world where generosity is seamless, impactful, and transparent, and where everyone has the opportunity to contribute to a better future.
          </p>
        </div>
      </div>

      {/* Team Section */}
      <div className="mt-12 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-primary mb-6 text-center">Meet Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center gap-3"
            >
              <h3 className="text-xl font-semibold text-primary">{member.name}</h3>
              <p className="text-gray-700 text-center">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
