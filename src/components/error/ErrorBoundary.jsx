import { Component } from "react";
import { logError } from "../../utils/logger";
import { FallbackUI } from "./FallbackUI";

// [REQ-11] Error Boundary + Fallback UI
export class ErrorBoundary extends Component {
	constructor(props) {
		super(props);
		this.state = {
			hasError: false,
			error: null,
		};
	}

	static getDerivedStateFromError(error) {
		return {
			hasError: true,
			error,
		};
	}

	componentDidCatch(error, errorInfo) {
		logError("ErrorBoundary", {
			message: error.message,
			componentStack: errorInfo.componentStack,
		});
	}

	handleTryAgain = () => {
		this.setState({
			hasError: false,
			error: null,
		});
	};

	render() {
		if (this.state.hasError) {
			return <FallbackUI error={this.state.error} onTryAgain={this.handleTryAgain} />;
		}

		return this.props.children;
	}
}
