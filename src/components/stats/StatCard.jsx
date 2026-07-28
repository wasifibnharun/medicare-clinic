import { Card } from "../ui/Card";

export function StatCard({ icon, label, value }) {
	return (
		<Card className="stat-card">
			<div className="stat-card__icon" aria-hidden="true">
				{icon}
			</div>
			<div className="stat-card__meta">{label}</div>
			<div className="stat-card__value">{String(value).padStart(2, "0")}</div>
		</Card>
	);
}
