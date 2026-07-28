import { getTodayInputValue } from "./format";

function isRequiredString(value) {
	return typeof value === "string" && value.trim().length > 0;
}

export function validatePatientName(name) {
	if (!isRequiredString(name) || name.trim().length < 3) {
		return "Patient name must be at least 3 characters.";
	}

	return "";
}

export function validatePhoneNumber(phone) {
	if (!/^01\d{9}$/.test(phone.trim())) {
		return "Enter a valid 11-digit phone number.";
	}

	return "";
}

export function validateDoctorId(doctorId) {
	if (!doctorId) {
		return "Please select a doctor.";
	}

	return "";
}

export function validateAppointmentDate(dateValue) {
	if (!dateValue) {
		return "Appointment date cannot be in the past.";
	}

	if (dateValue < getTodayInputValue()) {
		return "Appointment date cannot be in the past.";
	}

	return "";
}

export function validateAppointmentTime(timeValue) {
	if (!timeValue) {
		return "Please select a time.";
	}

	return "";
}

export function validateNote(note) {
	if (note.trim().length > 200) {
		return "Note cannot exceed 200 characters.";
	}

	return "";
}

export function validateAppointmentForm(values) {
	const errors = {};

	const patientNameError = validatePatientName(values.patientName);
	const phoneError = validatePhoneNumber(values.phone);
	const doctorError = validateDoctorId(values.doctorId);
	const dateError = validateAppointmentDate(values.date);
	const timeError = validateAppointmentTime(values.time);
	const noteError = validateNote(values.note ?? "");

	if (patientNameError) errors.patientName = patientNameError;
	if (phoneError) errors.phone = phoneError;
	if (doctorError) errors.doctorId = doctorError;
	if (dateError) errors.date = dateError;
	if (timeError) errors.time = timeError;
	if (noteError) errors.note = noteError;

	return errors;
}

export function hasRequiredAppointmentFields(values) {
	return (
		isRequiredString(values.patientName) &&
		isRequiredString(values.phone) &&
		isRequiredString(values.doctorId) &&
		isRequiredString(values.date) &&
		isRequiredString(values.time)
	);
}
