import React from "react";

function SubmittedDetails({ submittedData }) {
  return (
    <div className="bg-white shadow-lg rounded-lg p-8 mt-8">
      <h2 className="text-2xl font-bold mb-4">
        Submitted Details
      </h2>

      <div className="space-y-2">
        <p>
          <strong>First Name:</strong>{" "}
          {submittedData.firstName}
        </p>

        <p>
          <strong>Last Name:</strong>{" "}
          {submittedData.lastName}
        </p>

        <p>
          <strong>Email:</strong>{" "}
          {submittedData.email}
        </p>

        <p>
          <strong>Date of Birth:</strong>{" "}
          {submittedData.dob}
        </p>

        <p>
          <strong>Phone:</strong>{" "}
          {submittedData.phone}
        </p>

        <p>
          <strong>Course:</strong>{" "}
          {submittedData.course}
        </p>

        <p>
          <strong>Duration:</strong>{" "}
          {submittedData.duration}
        </p>
      </div>
    </div>
  );
}

export default SubmittedDetails;