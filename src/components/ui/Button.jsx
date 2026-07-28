export function Button({
	children,
	type = "button",
	variant = "solid",
	disabled = false,
	className = "",
	...rest
}) {
	return (
		<button
			type={type}
			className={`button button--${variant} ${className}`.trim()}
			disabled={disabled}
			{...rest}
		>
			{children}
		</button>
	);
}
