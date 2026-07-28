import { DoctorCard } from "./DoctorCard";
import { EmptyState } from "../ui/EmptyState";
import { FilterableList } from "../ui/FilterableList";

export function DoctorList({ doctors, selectedDoctorId, onSelectDoctor }) {
	return (
		<>
			{/* [REQ-1] Render a list with .map() and a correct, stable key */}
			<FilterableList
				items={doctors}
				renderItem={(doctor) => (
					<DoctorCard
						key={doctor.id}
						doctor={doctor}
						selected={doctor.id === selectedDoctorId}
						onSelect={onSelectDoctor}
					/>
				)}
				emptyState={
					<EmptyState
						icon="🔎"
						title="No doctor found"
						description="Try a different search or department filter."
					/>
				}
			/>
		</>
	);
}
