import { useMemo, useState } from "react";
import { DoctorFilter } from "./DoctorFilter";
import { DoctorList } from "./DoctorList";

export function DoctorPanel({ doctors, selectedDoctorId, onSelectDoctor }) {
	const [activeDepartment, setActiveDepartment] = useState("All");
	const [searchTerm, setSearchTerm] = useState("");

	const departments = useMemo(() => {
		return ["All", ...new Set(doctors.map((doctor) => doctor.department))];
	}, [doctors]);

	const filteredDoctors = useMemo(() => {
		return doctors.filter((doctor) => {
			const matchesDepartment = activeDepartment === "All" || doctor.department === activeDepartment;
			const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.trim().toLowerCase());
			return matchesDepartment && matchesSearch;
		});
	}, [activeDepartment, doctors, searchTerm]);

	return (
		<div className="doctor-panel">
			<DoctorFilter
				departments={departments}
				activeDepartment={activeDepartment}
				onDepartmentChange={setActiveDepartment}
				searchTerm={searchTerm}
				onSearchTermChange={setSearchTerm}
			/>

			{/* [REQ-9] Prop drilling problem + solution through composition and render props */}
			<DoctorList
				doctors={filteredDoctors}
				selectedDoctorId={selectedDoctorId}
				onSelectDoctor={onSelectDoctor}
			/>
		</div>
	);
}
