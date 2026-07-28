function createEntry(level, context, payload) {
	return {
		timestamp: new Date().toISOString(),
		level,
		context,
		payload,
	};
}

function write(level, context, payload) {
	const entry = createEntry(level, context, payload);
	const writer = level === "error" ? console.error : level === "warn" ? console.warn : console.info;
	writer(`[${entry.timestamp}] [${entry.context}]`, entry.payload);
	return entry;
}

export function logInfo(context, payload) {
	return write("info", context, payload);
}

export function logWarn(context, payload) {
	return write("warn", context, payload);
}

export function logError(context, payload) {
	return write("error", context, payload);
}
