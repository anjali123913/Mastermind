import React from 'react';

const AboutSection = () => {
  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 sm:py-20">

          {/* About the company */}
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-black mb-6">
              About the company
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-4xl">
              Master Mind Real Estate Broker is your trusted partner in Dubai's vibrant property landscape. With deep market knowledge and a client-first approach, we turn your real estate aspirations into tangible success stories.
            </p>
          </div>

          {/* Career section */}
          <div className="mb-10 border rounded-2xl p-6 sm:p-10 lg:p-20">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-light text-black mb-4">
              Ready to Start Your Career with Mastermind Real Estate?
            </h3>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-3xl">
              Take the next step towards building a successful future in Dubai's real estate industry. Join a team that values growth, performance, and people.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-end mt-10">
              <button className="rounded-md cursor-pointer bg-black text-white px-8 py-4 text-sm font-medium w-full sm:w-auto">
                CONTACT US
              </button>

              <button className="rounded-md cursor-pointer bg-black text-white px-8 py-4 text-sm font-medium w-full sm:w-auto">
                APPLY NOW
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AboutSection;
