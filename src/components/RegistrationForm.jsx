import React from "react";

function RegistrationForm({
  formData,
  handleChange,
  handleSubmit,
}) {
  return (
    <div className="bg-white shadow-lg rounded-lg p-8">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Online Course Registration Form
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-2">
              First Name
            </label>

            <input
              type="text"
              name="firstName"
              placeholder="Enter Your First Name"
              value={formData.firstName}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-4 py-3"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Last Name
            </label>

            <input
              type="text"
              name="lastName"
              placeholder="Enter Your Last Name"
              value={formData.lastName}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-4 py-3"
            />
          </div>
        </div>

        <div>
          <label className="block font-medium mb-2">
            Email
          </label>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border rounded-md px-4 py-3"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">
            Date of Birth
          </label>

          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            required
            className="w-full border rounded-md px-4 py-3"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">
            Phone/Mobile
          </label>

          <input
            type="tel"
            name="phone"
            placeholder="Mobile Number"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full border rounded-md px-4 py-3"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">
            Choose the course you want to enroll in
          </label>

          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
            required
            className="w-full border rounded-md px-4 py-3"
          >
            <option value="">-- Select --</option>
            <option value="React JS">React JS</option>
            <option value="Java Full Stack">
              Java Full Stack
            </option>
            <option value="Python Full Stack">
              Python Full Stack
            </option>
            <option value="MERN Stack">
              MERN Stack
            </option>
          </select>
        </div>

        <div>
          <label className="block font-medium mb-3">
            Preferred Course Duration
          </label>

          <div className="space-y-2">
            <label className="flex gap-2">
              <input
                type="radio"
                name="duration"
                value="6 Months"
                checked={formData.duration === "6 Months"}
                onChange={handleChange}
              />
              6 Months
            </label>

            <label className="flex gap-2">
              <input
                type="radio"
                name="duration"
                value="12 Months"
                checked={formData.duration === "12 Months"}
                onChange={handleChange}
              />
              12 Months
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          Apply To Enroll
        </button>
      </form>
    </div>
  );
}

export default RegistrationForm;