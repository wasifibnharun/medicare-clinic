import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { formatDate, formatTime } from "../../utils/format";

function getStatusTone(status) {
	switch (status) {
		case "Pending":
			return "pending";
		case "Confirmed":
			return "confirmed";
		case "Completed":
			return "completed";
		case "Cancelled":
			return "cancelled";
		default:
			return "neutral";
	}
}

export function AppointmentRow({ appointment, doctor, onStatusChange, onDelete }) {
	return (
		<tr>
			<td>
				<div className="table-cell-primary">{appointment.patientName}</div>
				<div className="table-cell-secondary">{appointment.phone}</div>
			</td>
			<td>
				<div className="table-cell-primary">{doctor?.name ?? "Unknown doctor"}</div>
				<div className="table-cell-secondary">{doctor?.department ?? ""}</div>
			</td>
			<td>
				<div className="table-cell-primary">{formatDate(appointment.date)}</div>
				<div className="table-cell-secondary">{formatTime(appointment.time)}</div>
			</td>
			<td>
				<Badge tone={getStatusTone(appointment.status)}>{appointment.status}</Badge>
				<select
					className="status-select"
					value={appointment.status}
					onChange={(event) => onStatusChange(appointment.id, event.target.value)}
				>
					{['Pending', 'Confirmed', 'Completed', 'Cancelled'].map((status) => (
						<option key={status} value={status}>
							{status}
						</option>
					))}
				</select>
			</td>
			<td>
				<Button variant="danger" onClick={() => onDelete(appointment.id)}>
					Delete
				</Button>
			</td>
		</tr>
	);
}
