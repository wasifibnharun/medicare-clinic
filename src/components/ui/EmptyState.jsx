export function EmptyState({ title, description, icon = "ℹ️" }) {
	return (
		<div className="empty-state" role="status">
			<div className="empty-state__icon" aria-hidden="true">
				{icon}
			</div>
			<h3 className="empty-state__title">{title}</h3>
			<p className="empty-state__description">{description}</p>
		</div>
	);
}
