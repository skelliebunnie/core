const gofigureCont = document.querySelector("#gofigure");

function goFigure(start=1, end=100) {
	let currentNum = start;
	
	while(currentNum <= end) {
		gofigureCont.innerHTML += `${currentNum} : `;
		if(currentNum % 4 == 0) gofigureCont.innerHTML += "Go";
		if(currentNum % 5 == 0) gofigureCont.innerHTML += "Figure";
		
		gofigureCont.innerHTML += `<br>`;
		currentNum += 1;
	}
}
goFigure();