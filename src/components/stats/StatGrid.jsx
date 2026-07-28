import { StatCard } from "./StatCard";

export function StatGrid({ items }) {
	return (
		<section className="stat-grid" aria-label="Clinic statistics">
			{/* [REQ-1] Render a list with .map() and a stable key */}
			{items.map((item) => (
				<StatCard key={item.label} {...item} />
			))}
		</section>
	);
}
