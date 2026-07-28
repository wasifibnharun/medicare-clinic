export function formatCurrency(amount) {
	return `৳ ${Number(amount).toLocaleString("en-BD")}`;
}

export function formatDate(dateValue) {
	if (!dateValue) {
		return "";
	}

	return new Intl.DateTimeFormat("en-GB", {
		day: "2-digit",
		month: "short",
		year: "numeric",
	}).format(new Date(`${dateValue}T00:00:00`));
}

export function formatTime(timeValue) {
	if (!timeValue) {
		return "";
	}

	const [hours, minutes] = timeValue.split(":").map(Number);
	const date = new Date();
	date.setHours(hours, minutes, 0, 0);

	return new Intl.DateTimeFormat("en-GB", {
		hour: "2-digit",
		minute: "2-digit",
	}).format(date);
}

export function formatDateTime(dateValue, timeValue) {
	return `${formatDate(dateValue)} · ${formatTime(timeValue)}`;
}

export function getInitials(name) {
	return name
		.split(" ")
		.filter(Boolean)
		.slice(0, 2)
		.map((part) => part[0])
		.join("")
		.toUpperCase();
}

export function getTodayInputValue() {
	const date = new Date();
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");

	return `${year}-${month}-${day}`;
}
