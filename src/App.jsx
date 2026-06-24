import { useState } from "react";
import RegistrationForm from "./components/RegistrationForm";
import SubmittedDetails from "./components/SubmittedDetails";

function App() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dob: "",
    phone: "",
    course: "",
    duration: "",
  });

  const [submittedData, setSubmittedData] =
    useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmittedData(formData);

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      dob: "",
      phone: "",
      course: "",
      duration: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10 px-4">
      <div className="w-full max-w-4xl">

        <RegistrationForm
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
        />

        {submittedData && (
          <SubmittedDetails
            submittedData={submittedData}
          />
        )}

      </div>
    </div>
  );
}

export default App;