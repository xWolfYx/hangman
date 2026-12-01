import gallows from "../assets/images/gallows.png";
import { playSound } from "./gameLogic";
import {
	activeQuestion,
	gameFinished,
	handleGuess,
	incorrectGuessCount,
} from "./gameState";
import { hangmanParts } from "./hangmanParts";
import type { QuestionType } from "./types";

console.log(hangmanParts);

export function renderGameUI() {
	setDomTree();
}

function handleKeyboardClick(e: MouseEvent) {
	const target = e.target as HTMLButtonElement;
	if (target.matches(".key")) {
		target.disabled = true;
		playSound();
		handleGuess(target.textContent ?? "");
	}
}

function handleKeyDown(e: KeyboardEvent) {
	const key = e.key.toUpperCase();
	if (!/^[A-Z]$/.test(key)) return;
	const button = document.querySelector(
		`button[data-key="${key}"]`,
	) as HTMLButtonElement | null;

	if (button && button.disabled !== true && gameFinished !== true)
		button.disabled = true;
	else return;
	playSound();
	handleGuess(key);
}

document.addEventListener("click", handleKeyboardClick);
document.addEventListener("keydown", handleKeyDown);

function setDomTree() {
	document.body.innerHTML = `
    <main class="main">
      <div class="container-div">
        <div class="gallows-div">
          <img class="gallows" src="${gallows}">
          <span class="counter-span">${incorrectGuessCount}</span>
        </div>
      </div>
      <div class="question-div">
        <p class="question">${showHint(activeQuestion.hint)}</p>
      </div>
      <div class="answer-div">
        ${renderPlaceholders(activeQuestion)}
      </div>
      <div class="keyboard">
        ${renderKeyboard()}
      </div>
    </main>
  `;
}

function renderKeyboard() {
	const keyboardKeys = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

	const keyboardKeysHTML = keyboardKeys
		.map((key) => `<button class="key" data-key="${key}">${key}</button>`)
		.join("");

	return keyboardKeysHTML;
}

function renderPlaceholders(question: QuestionType) {
	const { word } = question;

	return Array.from({ length: word.length })
		.map(() => `<span>_</span>`)
		.join("");
}

export function showHint(hint: string) {
	return hint;
}

export function showModal(message: string, buttonText: string) {
	const body = document.body;
	body.insertAdjacentHTML(
		"beforeend",
		`<div class="modal" style="display: flex">
        <div class="modal-content">
        <p>${message}</p>
        <button class="restart-button">${buttonText}</button>
        </div>
      </div>
      <div class="overlay" style="display: block"></div>
    `,
	);
}
