import React from "react";

const RulesAndTerms = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-rose-100 py-10 px-6 md:px-16">
      <h1 className="text-3xl font-bold text-center text-rose-700 mb-8">
        VIBRANCE 2k26 - Rules & Terms
      </h1>

      <section className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-rose-600">General Rules</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Each participant must carry their valid college ID card.</li>
          <li>Participants should report 30 minutes before the scheduled event.</li>
          <li>Misconduct or indiscipline will lead to disqualification.</li>
          <li>The judge’s decision will be final and binding.</li>
          <li>Registration fees once paid are non-refundable.</li>
        </ul>

        <h2 className="text-2xl font-semibold text-rose-600 pt-6">
          Sports & Cultural Guidelines
        </h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Teams must wear proper sports/cultural attire.</li>
          <li>All events will follow standard rules of the respective games.</li>
          <li>Any dispute must be reported to the event in-charge immediately.</li>
        </ul>

        <h2 className="text-2xl font-semibold text-rose-600 pt-6">
          Terms & Conditions
        </h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>By registering, participants agree to abide by all event rules.</li>
          <li>Organizers reserve the right to modify schedules if needed.</li>
          <li>Certificates will be awarded only to active participants.</li>
          <li>Photos and videos taken may be used for college promotion.</li>
        </ul>

        <div className="text-center mt-8">
          <a
            href="/assets/rules.pdf"
            className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2 rounded-lg shadow-md mr-3"
            download
          >
            Download Rules PDF
          </a>
          <a
            href="/assets/terms.pdf"
            className="bg-gray-700 hover:bg-gray-800 text-white px-6 py-2 rounded-lg shadow-md"
            download
          >
            Download Terms PDF
          </a>
        </div>
      </section>
    </div>
  );
};

export default RulesAndTerms;
