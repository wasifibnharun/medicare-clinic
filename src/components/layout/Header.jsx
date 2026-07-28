import { CrashTest } from "../error/CrashTest";

export function Header({ totalAppointments, onCrash }) {
	return (
		<header className="app-header">
			<div className="brand-block">
				<div className="brand-mark" aria-hidden="true">
					M
				</div>
				<div>
					<h1 className="brand-name">MediCare Clinic</h1>
					<p className="brand-subtitle">Front Desk Dashboard</p>
				</div>
			</div>

			<div className="header-summary">
				{/* [REQ-2] Immediately-invoked function expression in JSX for the header summary */}
				{(() => {
					if (totalAppointments === 0) {
						return <span>No appointments scheduled yet.</span>;
					}

					return <span>{totalAppointments} appointments currently tracked.</span>;
				})()}
			</div>

			<CrashTest onCrash={onCrash} />
		</header>
	);
}
