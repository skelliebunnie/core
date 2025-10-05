const countdownCont = document.querySelector("#countdown");

function countdown(start=100, end=0) {
	let printNum = start;
	while(printNum >= end) {
		countdownCont.innerHTML += `${printNum}<br>`;
		printNum = printNum - 2;
	}
}
countdown();