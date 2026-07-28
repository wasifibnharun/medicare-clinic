import { Button } from "../ui/Button";

export function CrashTest({ onCrash }) {
	return (
		<Button variant="outline-danger" onClick={onCrash} className="crash-test-button">
			Crash Test
		</Button>
	);
}
