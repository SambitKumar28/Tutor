import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import DashboardSidebar from "../component/dashboard/SideBar";
import DashboardHeader from "../component/dashboard/Header";
import { AppContext } from "../context/AppContext";
import { subjectslist, locationlist } from "../assets/data";
import { Upload, Plus, X, Save } from "lucide-react";
import axios from "axios";

const daysOfWeek = [
  "Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"
];

const TeacherProfilePage = () => {
  const { user, logout } = useContext(AppContext);
  const navigate = useNavigate();

  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [qualifications, setQualifications] = useState([]);
  const [newQualification, setNewQualification] = useState("");
  const [availability, setAvailability] = useState([]);
  const [mode, setMode] = useState("both");
  const [profileImage, setProfileImage] = useState(null);

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    location: "",
    bio: "",
    fees: "",
    experience: ""
  });

  const addQualification = () => {
    if (newQualification && !qualifications.includes(newQualification)) {
      setQualifications([...qualifications, newQualification]);
      setNewQualification("");
    }
  };

  const removeQualification = (qual) => {
    setQualifications(qualifications.filter((q) => q !== qual));
  };

  const toggleSubject = (subject) => {
    if (selectedSubjects.includes(subject)) {
      setSelectedSubjects(selectedSubjects.filter((s) => s !== subject));
    } else {
      setSelectedSubjects([...selectedSubjects, subject]);
    }
  };

  const toggleDay = (day) => {
    if (availability.includes(day)) {
      setAvailability(availability.filter((d) => d !== day));
    } else {
      setAvailability([...availability, day]);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onloadend = () => {
    setProfileImage(reader.result); // base64 image
  };

  reader.readAsDataURL(file);
};

  const handleSave = async () => {
  if (!formData.phone || !formData.location || selectedSubjects.length === 0) {
    alert("Please fill all required fields");
    return;
  }

  const token = localStorage.getItem("token");

  const teacherProfile = {
    phone: formData.phone,
    location: formData.location,
    bio: formData.bio,
    fees: formData.fees,
    experience: formData.experience,
    subjects: selectedSubjects,
    qualifications,
    availability,
    mode,
    photo: profileImage
  };
    console.log("TOKEN:", token);
  try {
    await axios.post(
      "http://localhost:5000/api/teachers",
      teacherProfile,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    alert("Profile Created Successfully 🎉");

    navigate("/teacher/dashboard");

  } catch (error) {
    console.error(error);
    alert("Error saving profile");
  }
};

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar type="teacher" user={user} logout={logout} />

      <div className="flex flex-1 flex-col">
        <DashboardHeader title="Create Profile" type="teacher" user={user} logout={logout} />

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="mx-auto max-w-4xl space-y-6">

            {/* Profile Photo */}
            <div className="rounded-lg border p-6">
  <h3 className="font-semibold mb-4">Profile Photo</h3>

  <div className="flex items-center gap-6">
    
    {/* Image Preview */}
    <div className="h-24 w-24 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
      {profileImage ? (
        <img
          src={profileImage}
          alt="Profile"
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="text-2xl font-bold">
          {user?.name?.charAt(0).toUpperCase()}
        </span>
      )}
    </div>

    {/* Hidden File Input */}
    <label className="px-4 py-2 bg-primary text-white rounded flex items-center gap-2 cursor-pointer">
      <Upload size={16} />
      Upload Photo
      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />
    </label>

  </div>
</div>

            {/* Basic Info */}
            <div className="rounded-lg border p-6 space-y-4">
              <h3 className="font-semibold">Basic Information</h3>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="border p-2 rounded"
                />

                <input
                  name="email"
                  value={formData.email}
                  disabled
                  className="border p-2 rounded bg-gray-100"
                />

                <input
                  name="phone"
                  onChange={handleChange}
                  placeholder="Phone"
                  className="border p-2 rounded"
                />

                <select
                  name="location"
                  onChange={handleChange}
                  className="border p-2 rounded"
                >
                  <option value="">Select Location</option>
                  {locationlist.map((loc, index) => (
                  <option key={index} value={loc}>
                      {loc}
                     </option>
             ))}
                </select>
              </div>

              <textarea
                name="bio"
                onChange={handleChange}
                rows="4"
                placeholder="Write your bio..."
                className="border p-2 rounded w-full"
              />
            </div>

            {/* Subjects */}
            <div className="rounded-lg border p-6">
              <h3 className="font-semibold mb-4">Subjects</h3>
              <div className="flex flex-wrap gap-2">
                {subjectslist.map((subject) => (
               <button
                   key={subject.id}
                   onClick={() => toggleSubject(subject.name)}
                   className={`px-3 py-1 rounded border ${
                   selectedSubjects.includes(subject.name)
                    ? "bg-primary text-white"
                     : ""
                }`}
      >
                  {subject.name}
                </button>
  ))}
              </div>
            </div>

            {/* Qualifications */}
            <div className="rounded-lg border p-6 space-y-4">
              <h3 className="font-semibold">Qualifications</h3>

              <div className="flex flex-wrap gap-2">
                {qualifications.map((qual) => (
                  <span
                    key={qual}
                    className="px-3 py-1 bg-gray-200 rounded flex items-center gap-2"
                  >
                    {qual}
                    <X size={14} onClick={() => removeQualification(qual)} />
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  value={newQualification}
                  onChange={(e) => setNewQualification(e.target.value)}
                  placeholder="Add qualification"
                  className="border p-2 rounded w-full"
                />
                <button
                  onClick={addQualification}
                  className="px-3 py-2 bg-primary text-white rounded"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Fees */}
            <div className="rounded-lg border p-6 space-y-4">
              <h3 className="font-semibold">Fees & Mode</h3>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  name="fees"
                  type="number"
                  onChange={handleChange}
                  placeholder="Hourly Rate"
                  className="border p-2 rounded"
                />

                <input
                  name="experience"
                  type="number"
                  onChange={handleChange}
                  placeholder="Experience (Years)"
                  className="border p-2 rounded"
                />
              </div>

              <select
                value={mode}
                onChange={(e) => setMode(e.target.value)}
                className="border p-2 rounded"
              >
                <option value="online">Online Only</option>
                <option value="offline">Offline Only</option>
                <option value="both">Both</option>
              </select>
            </div>

            {/* Availability */}
            <div className="rounded-lg border p-6">
              <h3 className="font-semibold mb-4">Availability</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {daysOfWeek.map((day) => (
                  <label key={day} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={availability.includes(day)}
                      onChange={() => toggleDay(day)}
                    />
                    {day}
                  </label>
                ))}
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-primary text-white rounded flex items-center gap-2"
              >
                <Save size={16} />
                Save Profile
              </button>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default TeacherProfilePage;