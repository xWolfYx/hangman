import { fetchQuestions, shuffleQuestions } from "./gameLogic";
import { renderGameUI, showModal } from "./gameUI";
import { hangmanParts } from "./hangmanParts";
import type { QuestionType } from "./types";

let incorrectGuessCount = 0;
export let gameFinished = false;
export let activeQuestion: { id: number; word: string; hint: string };
let activeQuestionIndex = 0;
let questions: QuestionType[];

export async function setQuestions() {
	questions = shuffleQuestions(await fetchQuestions());
}

export function setActiveQuestion() {
	activeQuestion = questions[activeQuestionIndex];
	return activeQuestion;
}

export function handleGuess(letter: string) {
	const { word } = activeQuestion;

	const answerSpans = document.querySelectorAll(".answer-div span");

	if (!word.split("").includes(letter.toLowerCase())) {
		++incorrectGuessCount;

		document
			.querySelector(".gallows-div")
			?.insertAdjacentHTML(
				"beforeend",
				`<img src="${hangmanParts[incorrectGuessCount]}" alt="${hangmanParts[incorrectGuessCount]}" class="part${incorrectGuessCount}">`,
			);

		const counterSpan = document.querySelector(".counter-span");
		if (counterSpan) counterSpan.textContent = String(incorrectGuessCount);
	}

	for (let i = 0; i < word.length; i++) {
		if (word[i].toUpperCase() === letter) {
			answerSpans[i].textContent = letter;
		}
	}
	checkGameOver();
}

function checkGameOver() {
	if (gameFinished) return;

	const answerDiv = document.querySelector(".answer-div");
	if (!answerDiv) return;

	const hasWon = [...answerDiv.children].every(
		(span) => span.textContent !== "_",
	);

	const hasLost = incorrectGuessCount >= 6;

	if (!hasLost && !hasWon) return;

	gameFinished = true;

	if (hasWon) initWin();
	else initGameOver();
}

function initGameOver() {
	showModal(`You've lost. Your word was ${activeQuestion.word}`, "Try Again");
	document
		.querySelector(".restart-button")
		?.addEventListener("click", showNextQuestion);
}

function initWin() {
	showModal(`Yes! It's ${activeQuestion.word}. Congratulations!`, "Next Round");
	document
		.querySelector(".restart-button")
		?.addEventListener("click", showNextQuestion);
}

function showNextQuestion() {
	incorrectGuessCount = 0;
	activeQuestionIndex++;
	gameFinished = false;
	document.querySelector(".modal")?.remove();
	document.querySelector(".overlay")?.remove();
	setActiveQuestion();
	renderGameUI();
}

export { incorrectGuessCount, questions };
