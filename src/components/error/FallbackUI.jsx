import { Button } from "../ui/Button";

export function FallbackUI({ error, onTryAgain }) {
	return (
		<div className="fallback-ui" role="alert">
			<h2 className="fallback-ui__title">Something went wrong</h2>
			<p className="fallback-ui__message">
				This section could not be displayed. The rest of the page is still working.
			</p>
			<details className="fallback-ui__details">
				<summary>Show error details</summary>
				<pre>{error?.message || "Unknown error"}</pre>
			</details>
			<Button onClick={onTryAgain} variant="solid-danger">
				Try Again
			</Button>
		</div>
	);
}
