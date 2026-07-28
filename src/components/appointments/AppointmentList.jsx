import { useMemo, useState } from "react";
import { AppointmentRow } from "./AppointmentRow";
import { EmptyState } from "../ui/EmptyState";
import { FilterableList } from "../ui/FilterableList";

const STATUS_FILTERS = ["All", "Pending", "Confirmed", "Completed", "Cancelled"];

export function AppointmentList({ appointments, doctors, onStatusChange, onDelete }) {
	const [activeFilter, setActiveFilter] = useState("All");

	const sortedAppointments = useMemo(() => {
		return [...appointments].sort((left, right) => right.id - left.id);
	}, [appointments]);

	const filteredAppointments = useMemo(() => {
		return sortedAppointments.filter((appointment) => {
			return activeFilter === "All" ? true : appointment.status === activeFilter;
		});
	}, [activeFilter, sortedAppointments]);

	const counts = useMemo(() => {
		return STATUS_FILTERS.reduce((summary, status) => {
			summary[status] =
				status === "All"
					? appointments.length
					: appointments.filter((appointment) => appointment.status === status).length;
			return summary;
		}, {});
	}, [appointments]);

	return (
		<div className="appointment-list">
			<div className="status-filter-row" role="tablist" aria-label="Appointment status filters">
				{STATUS_FILTERS.map((status) => (
					<button
						key={status}
						type="button"
						className={`filter-chip ${activeFilter === status ? "filter-chip--active" : ""}`.trim()}
						onClick={() => setActiveFilter(status)}
					>
						{status} ({counts[status]})
					</button>
				))}
			</div>

			<table className="appointments-table">
				<thead>
					<tr>
						<th>Patient</th>
						<th>Doctor</th>
						<th>Date &amp; Time</th>
						<th>Status</th>
						<th>Action</th>
					</tr>
				</thead>
				<tbody>
					{/* [REQ-1] Render a list with .map() and a stable key */}
					{/* [REQ-10] Click event + form submit event handling */}
					<FilterableList
						items={filteredAppointments}
						renderItem={(appointment) => (
							<AppointmentRow
								key={appointment.id}
								appointment={appointment}
								doctor={doctors.find((doctor) => doctor.id === appointment.doctorId)}
								onStatusChange={onStatusChange}
								onDelete={onDelete}
							/>
						)}
						emptyState={
							<tr>
								<td colSpan="5">
									<EmptyState
										icon="📅"
										title="No appointments yet"
										description="Book the first one from the form."
									/>
								</td>
							</tr>
						}
					/>
				</tbody>
			</table>
		</div>
	);
}
