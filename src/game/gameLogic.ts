import keySoundFile from "../assets/sounds/keyboard-sound.wav";

export async function fetchQuestions() {
	try {
		const res = await fetch("/words.json");
		if (!res.ok) {
			throw new Error(`HTTP error: ${res.status}`);
		}

		const { questions } = await res.json();
		return [...questions];
	} catch (err) {
		console.log(err);
		throw err;
	}
}

export function shuffleQuestions<T>(array: T[]): T[] {
	// Fisher-Yates shuffle algorithm
	for (let i = array.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[array[i], array[j]] = [array[j], array[i]];
	}
	return array;
}

export function playSound() {
	const keySound = new Audio(keySoundFile);
	keySound.currentTime = 0;
	keySound.play();
}
