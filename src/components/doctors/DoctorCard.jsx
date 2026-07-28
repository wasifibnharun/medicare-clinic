import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { formatCurrency, getInitials } from "../../utils/format";

export function DoctorCard({ doctor, selected = false, onSelect }) {
	return (
		<Card className={`doctor-card ${selected ? "doctor-card--selected" : ""}`.trim()}>
			<div className="doctor-card__avatar" aria-hidden="true">
				{getInitials(doctor.name)}
			</div>

			<div className="doctor-card__content">
				<div className="doctor-card__title-row">
					<div>
						<h3 className="doctor-card__name">{doctor.name}</h3>
						<p className="doctor-card__meta">
							{doctor.department} · {doctor.specialization}
						</p>
					</div>

					{!doctor.available ? <Badge tone="danger-soft">Not available</Badge> : null}
				</div>

				<div className="doctor-card__footer">
					<span className="doctor-card__fee">Fee {formatCurrency(doctor.visitingFee)}</span>
					<Button
						variant={selected ? "solid" : "outline"}
						disabled={!doctor.available}
						onClick={() => onSelect(doctor.id)}
					>
						{selected ? "Selected" : "Select"}
					</Button>
				</div>
			</div>
		</Card>
	);
}
