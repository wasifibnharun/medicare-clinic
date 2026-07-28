import { useEffect, useRef, useState } from "react";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { formatCurrency, getTodayInputValue } from "../../utils/format";
import { hasRequiredAppointmentFields, validateAppointmentForm } from "../../utils/validators";
import { logError, logInfo } from "../../utils/logger";

const INITIAL_FORM = {
	patientName: "",
	phone: "",
	date: "",
	time: "",
	note: "",
};

export function AppointmentForm({ doctors, selectedDoctorId, selectedDoctor, onSelectDoctor, onAddAppointment }) {
	const [form, setForm] = useState(INITIAL_FORM);
	const [successMessage, setSuccessMessage] = useState("");
	const [submissionError, setSubmissionError] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);
	const reportFileRef = useRef(null);

	useEffect(() => {
		if (!successMessage) {
			return undefined;
		}

		const timeoutId = window.setTimeout(() => setSuccessMessage(""), 3500);
		return () => window.clearTimeout(timeoutId);
	}, [successMessage]);

	const appointmentValues = {
		...form,
		doctorId: selectedDoctorId ? String(selectedDoctorId) : "",
	};
	const validationErrors = validateAppointmentForm(appointmentValues);
	const fieldErrors = submissionError ? { ...validationErrors, form: submissionError } : validationErrors;
	const canSubmit =
		hasRequiredAppointmentFields(appointmentValues) && Object.keys(validationErrors).length === 0;

	function handleChange(event) {
		const { name, value } = event.target;

		setForm((currentForm) => ({
			...currentForm,
			[name]: value,
		}));
	}

	function handleDoctorChange(event) {
		const doctorId = event.target.value;
		onSelectDoctor(doctorId ? Number(doctorId) : null);
	}

	function handleReset(keepSuccessMessage = false) {
		setForm(INITIAL_FORM);
		setSubmissionError("");
		if (!keepSuccessMessage) {
			setSuccessMessage("");
		}
		onSelectDoctor(null);

		if (reportFileRef.current) {
			reportFileRef.current.value = "";
		}
	}

	function handleSubmit(event) {
		event.preventDefault();
		setIsSubmitting(true);
		setSubmissionError("");

		try {
			const nextErrors = validateAppointmentForm(appointmentValues);

			if (Object.keys(nextErrors).length > 0) {
				return;
			}

			const reportFileName = reportFileRef.current?.files?.[0]?.name ?? "";
			const selectedDoctorRecord = doctors.find((doctor) => doctor.id === Number(appointmentValues.doctorId));

			const newAppointment = {
				id: Date.now(),
				patientName: form.patientName.trim(),
				phone: form.phone.trim(),
				doctorId: Number(appointmentValues.doctorId),
				date: appointmentValues.date,
				time: appointmentValues.time,
				status: "Pending",
				note: appointmentValues.note.trim(),
				reportFileName,
			};

			onAddAppointment(newAppointment);
			logInfo("AppointmentForm", {
				message: `Booked appointment for ${newAppointment.patientName}`,
				doctor: selectedDoctorRecord?.name,
			});
			setSuccessMessage(`Appointment booked successfully for ${newAppointment.patientName}.`);
			handleReset(true);
		} catch (error) {
			const friendlyMessage = "We could not save the appointment. Please try again.";
			setSubmissionError(friendlyMessage);
			logError("AppointmentForm", {
				message: error instanceof Error ? error.message : friendlyMessage,
			});
		} finally {
			setIsSubmitting(false);
		}
	}

	return (
		<form className="appointment-form" onSubmit={handleSubmit} noValidate>
			{/* [REQ-7] Controlled component booking form inputs */}
			{selectedDoctor ? (
				<div className="selected-doctor-banner">
					Booking for <strong>{selectedDoctor.name}</strong>
					<span>{formatCurrency(selectedDoctor.visitingFee)}</span>
				</div>
			) : null}

			<label className="form-field">
				<span>Patient Name *</span>
				<input name="patientName" value={form.patientName} onChange={handleChange} placeholder="Rakib Hasan" />
				{fieldErrors.patientName ? <small className="field-error">{fieldErrors.patientName}</small> : null}
			</label>

			<label className="form-field">
				<span>Phone Number *</span>
				<input name="phone" value={form.phone} onChange={handleChange} placeholder="017XXXXXXXX" />
				{fieldErrors.phone ? <small className="field-error">{fieldErrors.phone}</small> : null}
			</label>

			<label className="form-field">
				<span>Doctor *</span>
				<select name="doctorId" value={selectedDoctorId ? String(selectedDoctorId) : ""} onChange={handleDoctorChange}>
					<option value="">Please select a doctor</option>
					{doctors.map((doctor) => (
						<option key={doctor.id} value={doctor.id}>
							{doctor.name} — {doctor.department}
						</option>
					))}
				</select>
				{fieldErrors.doctorId ? <small className="field-error">{fieldErrors.doctorId}</small> : null}
			</label>

			<div className="form-grid form-grid--two">
				<label className="form-field">
					<span>Date *</span>
					<input type="date" name="date" value={form.date} onChange={handleChange} min={getTodayInputValue()} />
					  {fieldErrors.date ? <small className="field-error">{fieldErrors.date}</small> : null}
				</label>

				<label className="form-field">
					<span>Time *</span>
					<input type="time" name="time" value={form.time} onChange={handleChange} />
					  {fieldErrors.time ? <small className="field-error">{fieldErrors.time}</small> : null}
				</label>
			</div>

			<label className="form-field">
				<span>Note (optional)</span>
				<textarea
					name="note"
					value={form.note}
					onChange={handleChange}
					rows="4"
					placeholder="Write a short note..."
				/>
				<small className="field-help">Max 200 characters</small>
				{fieldErrors.note ? <small className="field-error">{fieldErrors.note}</small> : null}
			</label>

			<label className="form-field">
				<span>Report file (optional) — uncontrolled example</span>
				{/* [REQ-8] Uncontrolled component with useRef */}
				<input ref={reportFileRef} type="file" />
			</label>

			{successMessage ? <Badge tone="completed">{successMessage}</Badge> : null}
			{fieldErrors.form ? <p className="field-error field-error--summary">{fieldErrors.form}</p> : null}

			<div className="form-actions">
				{/* [REQ-10] Click event + form submit event handling */}
				<Button type="submit" disabled={!canSubmit || isSubmitting}>
					{isSubmitting ? "Booking..." : "Book Appointment"}
				</Button>
				<Button type="button" variant="ghost" onClick={handleReset}>
					Reset
				</Button>
			</div>
		</form>
	);
}
