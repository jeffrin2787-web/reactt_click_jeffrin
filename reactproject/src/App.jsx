import { useState } from 'react';
import './App.css';

function App() {
	const [count, setCount] = useState(0);

	return (
		<main className="app-shell">
			<section className="counter-panel" aria-labelledby="student-name">
				<p className="eyebrow">Student counter</p>
				<h1 id="student-name">Us, Ni, Jeffrin</h1>
				<p className="subtitle">Department of IT · Second year</p>

				<div className="count-display" aria-live="polite">
					<span className="count-label">Current count</span>
					<strong>{count}</strong>
				</div>

				<div className="counter-actions">
					<button type="button" onClick={() => setCount((value) => value - 1)}>
						−
						<span className="sr-only">Decrease count</span>
					</button>
					<button type="button" onClick={() => setCount(0)}>
						Reset
					</button>
					<button type="button" onClick={() => setCount((value) => value + 1)}>
						+
						<span className="sr-only">Increase count</span>
					</button>
				</div>
			</section>
		</main>
	);
}

export default App;
