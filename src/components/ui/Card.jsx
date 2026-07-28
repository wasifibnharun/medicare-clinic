// [REQ-5] Component composition using the children prop
export function Card({ title, action, children, className = "" }) {
	return (
		<section className={`card ${className}`.trim()}>
			{(title || action) && (
				<header className="card__header">
					<div>{title && <h2 className="card__title">{title}</h2>}</div>
					{action && <div className="card__action">{action}</div>}
				</header>
			)}
			<div className="card__body">{children}</div>
		</section>
	);
}
