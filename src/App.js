import React, { useState } from "react";
import "./App.css";

function App() {
  const initialDoctors = [
    { id: 1, name: "Dr. Nirmal", field: "Cardiology", totalSlots: 2, bookedSlots: [] },
    { id: 2, name: "Dr. Jackie", field: "Dermatology", totalSlots: 8, bookedSlots: [] },
    { id: 3, name: "Dr. Balu", field: "Neurology", totalSlots: 12, bookedSlots: [] },
    { id: 4, name: "Dr. Tabu", field: "Pediatrics", totalSlots: 9, bookedSlots: [] },
    { id: 5, name: "Dr. Abishek", field: "Orthopedics", totalSlots: 7, bookedSlots: [] },
    { id: 6, name: "Dr. Vishali", field: "Gastroenterology", totalSlots: 11, bookedSlots: [] },
    { id: 7, name: "Dr. Victor", field: "Oncology", totalSlots: 10, bookedSlots: [] }
  ];

  const [doctors, setDoctors] = useState(initialDoctors);
  const [appointments, setAppointments] = useState([]);
  const [patientName, setPatientName] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [cancelId, setCancelId] = useState("");

  const formatTime = (time) => {
    const [hour, minute] = time.split(":");
    const period = hour >= 12 ? "PM" : "AM";
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minute} ${period}`;
  };

  const handleBook = (e) => {
    e.preventDefault();
    if (!patientName || !doctorId || !appointmentDate || !appointmentTime) {
      alert("Please fill out all fields");
      return;
    }

    const doctor = doctors.find((d) => d.id === parseInt(doctorId));
    if (!doctor) return;

    if (doctor.bookedSlots.length >= doctor.totalSlots) {
      alert("All slots are booked. Please try another time or contact the hospital.");
      return;
    }

    const isTimeSlotBooked = doctor.bookedSlots.some(
      (slot) => slot.date === appointmentDate && slot.time === appointmentTime
    );

    if (isTimeSlotBooked) {
      alert("This time slot is already booked.");
      return;
    }

    const appointmentId = `APPT-${Date.now()}`;
    const newAppointment = {
      id: appointmentId,
      patientName,
      doctorName: doctor.name,
      date: appointmentDate,
      time: formatTime(appointmentTime),
    };

    const updatedDoctors = doctors.map((d) =>
      d.id === doctor.id
        ? {
            ...d,
            bookedSlots: [
              ...d.bookedSlots,
              { id: appointmentId, date: appointmentDate, time: appointmentTime },
            ],
          }
        : d
    );

    setDoctors(updatedDoctors);
    setAppointments([...appointments, newAppointment]);
    alert("Appointment booked successfully!");
    setPatientName("");
    setDoctorId("");
    setAppointmentDate("");
    setAppointmentTime("");
  };

  const handleCancel = () => {
    const index = appointments.findIndex((a) => a.id === cancelId);
    if (index === -1) {
      alert("Invalid Appointment ID");
      return;
    }

    const appointment = appointments[index];
    const updatedDoctors = doctors.map((d) => {
      if (d.name === appointment.doctorName) {
        return {
          ...d,
          bookedSlots: d.bookedSlots.filter((slot) => slot.id !== cancelId),
        };
      }
      return d;
    });

    setDoctors(updatedDoctors);
    setAppointments(appointments.filter((a) => a.id !== cancelId));
    alert("Appointment cancelled successfully!");
    setCancelId("");
  };

  return (
    <div className="container">
      <header>
        <h1>Doctor Appointment Booking</h1>
      </header>

      <section>
        <h2>Book an Appointment</h2>
        <form onSubmit={handleBook}>
          <input
            type="text"
            value={patientName}
            placeholder="Patient Name"
            onChange={(e) => setPatientName(e.target.value)}
          />
          <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)}>
            <option value="">Select Doctor</option>
            {doctors.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.name} ({doc.field})
              </option>
            ))}
          </select>
          <input
            type="date"
            value={appointmentDate}
            onChange={(e) => setAppointmentDate(e.target.value)}
          />
          <input
            type="time"
            value={appointmentTime}
            onChange={(e) => setAppointmentTime(e.target.value)}
          />
          <button type="submit">Book Appointment</button>
        </form>
      </section>

      <section>
        <h2>Cancel an Appointment</h2>
        <input
          type="text"
          value={cancelId}
          placeholder="Appointment ID"
          onChange={(e) => setCancelId(e.target.value)}
        />
        <button onClick={handleCancel}>Cancel Appointment</button>
      </section>

      <section>
        <h2>Appointments</h2>
        {appointments.length === 0 ? (
          <p>No appointments</p>
        ) : (
          <ul>
            {appointments.map((a) => (
              <li key={a.id}>
                ID: {a.id}, Patient: {a.patientName}, Doctor: {a.doctorName}, Date:{" "}
                {a.date}, Time: {a.time}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2>Doctors</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Field</th>
              <th>Total Slots</th>
              <th>Available Slots</th>
              <th>Booked Slots</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.id}</td>
                <td>{doc.name}</td>
                <td>{doc.field}</td>
                <td>{doc.totalSlots}</td>
                <td>{doc.totalSlots - doc.bookedSlots.length}</td>
                <td>{doc.bookedSlots.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default App;
