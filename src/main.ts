import "./scss/styles.scss";
import { setActiveQuestion, setQuestions } from "./game/gameState";
import { renderGameUI } from "./game/gameUI";

async function initNewGame() {
	try {
		await setQuestions();
		setActiveQuestion();
		renderGameUI();
	} catch (err) {
		console.log(err);
	}
}

initNewGame();
