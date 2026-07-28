export function DoctorFilter({ departments, activeDepartment, onDepartmentChange, searchTerm, onSearchTermChange }) {
	return (
		<div className="doctor-filter">
			<label className="doctor-filter__search">
				<span className="sr-only">Search doctors</span>
				<input
					type="search"
					value={searchTerm}
					onChange={(event) => onSearchTermChange(event.target.value)}
					placeholder="Search doctor by name..."
				/>
			</label>

			<div className="doctor-filter__chips" role="tablist" aria-label="Doctor departments">
				{departments.map((department) => (
					<button
						key={department}
						type="button"
						className={`filter-chip ${activeDepartment === department ? "filter-chip--active" : ""}`.trim()}
						onClick={() => onDepartmentChange(department)}
					>
						{department}
					</button>
				))}
			</div>
		</div>
	);
}
