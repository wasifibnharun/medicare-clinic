import { useMemo, useState } from "react";
import { doctors } from "./data/doctors";
import { appointments as seedAppointments } from "./data/appointments";
import { Header } from "./components/layout/Header";
import { PageContainer } from "./components/layout/PageContainer";
import { StatGrid } from "./components/stats/StatGrid";
import { Card } from "./components/ui/Card";
import { ErrorBoundary } from "./components/error/ErrorBoundary";
import { DoctorPanel } from "./components/doctors/DoctorPanel";
import { AppointmentForm } from "./components/appointments/AppointmentForm";
import { AppointmentList } from "./components/appointments/AppointmentList";

function App() {
  const [appointments, setAppointments] = useState(() => seedAppointments);
  const [selectedDoctorId, setSelectedDoctorId] = useState(() => {
    return doctors.find((doctor) => doctor.available)?.id ?? doctors[0]?.id ?? null;
  });
  const [crashRequested, setCrashRequested] = useState(false);

  if (crashRequested) {
    throw new Error("Crash Test triggered from the header.");
  }

  const selectedDoctor = useMemo(() => {
    return doctors.find((doctor) => doctor.id === selectedDoctorId) ?? null;
  }, [selectedDoctorId]);

  const statItems = useMemo(() => {
    const totalAppointments = appointments.length;
    const pendingAppointments = appointments.filter(
      (appointment) => appointment.status === "Pending",
    ).length;
    const completedAppointments = appointments.filter(
      (appointment) => appointment.status === "Completed",
    ).length;

    return [
      { label: "Total Doctors", value: doctors.length, icon: "🩺" },
      { label: "Total Appointments", value: totalAppointments, icon: "📅" },
      { label: "Pending Appointments", value: pendingAppointments, icon: "⏳" },
      { label: "Completed Appointments", value: completedAppointments, icon: "✅" },
    ];
  }, [appointments]);

  function handleAddAppointment(newAppointment) {
    setAppointments((currentAppointments) => [newAppointment, ...currentAppointments]);
    setSelectedDoctorId(newAppointment.doctorId);
  }

  function handleStatusChange(appointmentId, status) {
    setAppointments((currentAppointments) =>
      currentAppointments.map((appointment) => {
        if (appointment.id !== appointmentId) {
          return appointment;
        }

        return { ...appointment, status };
      }),
    );
  }

  function handleDeleteAppointment(appointmentId) {
    setAppointments((currentAppointments) =>
      currentAppointments.filter((appointment) => appointment.id !== appointmentId),
    );
  }

  return (
    <PageContainer>
      <Header totalAppointments={appointments.length} onCrash={() => setCrashRequested(true)} />

      <main className="app-main">
        <StatGrid items={statItems} />

        <section className="dashboard-grid" aria-label="Clinic dashboard">
          <Card title="Our Doctors" className="dashboard-panel">
            {/* [REQ-4] Passing props parent → child, including callback functions */}
            <DoctorPanel
              doctors={doctors}
              selectedDoctorId={selectedDoctorId}
              onSelectDoctor={setSelectedDoctorId}
            />
          </Card>

          <ErrorBoundary>
            <div className="appointments-stack">
              <Card title="Book New Appointment" className="dashboard-panel">
                {/* [REQ-4] Passing props parent → child, including callback functions */}
                <AppointmentForm
                  doctors={doctors}
                  selectedDoctorId={selectedDoctorId}
                  selectedDoctor={selectedDoctor}
                  onSelectDoctor={setSelectedDoctorId}
                  onAddAppointment={handleAddAppointment}
                />
              </Card>

              <Card title="Appointments" className="dashboard-panel dashboard-panel--wide">
                {/* [REQ-4] Passing props parent → child, including callback functions */}
                <AppointmentList
                  appointments={appointments}
                  doctors={doctors}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDeleteAppointment}
                />
              </Card>
            </div>
          </ErrorBoundary>
        </section>
      </main>

      <footer className="app-footer">MediCare Clinic © 2026 · Built with React</footer>
    </PageContainer>
  );
}

export default App;
