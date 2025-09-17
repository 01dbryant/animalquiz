const questions = [
	{
		question: "What is the fastest land animal?",
		answers:[
			{ text: "Cheetah", correct: true },
			{ text: "Lion", correct: false },
			{ text: "Horse", correct: false },
			{ text: "Elephant", correct: false }
		]
	},

	{question: "Which animal is known for its black and white stripes?",
		answers: [
			{ text: "Zebra", correct: true },
			{ text: "Panda", correct: false },
			{ text: "Skunk", correct: false },
			{ text: "Tiger", correct: false }
		]
	},

	{
		question: "Which animal is known as the 'King of the Jungle'?",
		answers: [
			{ text: "Tiger", correct: false },
			{ text: "Elephant", correct: false },
			{ text: "Lion", correct: true },
			{ text: "Giraffe", correct: false }
		]
		
	},
	{
		question: "What is the largest mammal in the world?",
		answers: [
			{ text: "Elephant", correct: false },
			{ text: "Blue Whale", correct: true },
			{ text: "Giraffe", correct: false },
			{ text: "Hippopotamus", correct: false }
		]
	},
	{
		question: "Which bird is known for its colorful feathers and ability to mimic sounds?",
		answers: [
			{ text: "Parrot", correct: true },
			{ text: "Sparrow", correct: false },
			{ text: "Peacock", correct: false },
			{ text: "Canary", correct: false }
		]
	}
];

const questionElement = document.getElementById("question");
const answerbutton=document.getElementById("answer-buttons");
const nextbutton=document.getElementById("next-btn");


let currentQuestionIndex=0;
let score=0;


function startQuiz(){
	currentQuestionIndex=0;
	score=0;
	nextbutton.innerHTML="Next";
	showQuestion();
}

function showQuestion(){
	resetState();
	let currentQuestion=questions[currentQuestionIndex];
	let questionNo=currentQuestionIndex+1;
	questionElement.innerHTML=questionNo+". "+currentQuestion.question;

	currentQuestion.answers.forEach(answer => {
		const button=document.createElement("button");
		button.innerHTML=answer.text;
		button.classList.add("btn");
		answerbutton.appendChild(button);
		if(answer.correct){
			button.dataset.correct=answer.correct;
		}
		button.addEventListener("click", selectAnswer);
	});
}

function resetState(){
	nextbutton.style.display="none";
	while(answerbutton.firstChild){
		answerbutton.removeChild(answerbutton.firstChild);
	}
}

function selectAnswer(e){
	const selectedBtn=e.target;
	const isCorrect=selectedBtn.dataset.correct==="true";
	if(isCorrect){
		selectedBtn.classList.add("correct");
		score++;
	}else{
		selectedBtn.classList.add("incorrect");
	}
	Array.from(answerbutton.children).forEach(button => {
		if(button.dataset.correct==="true"){
			button.classList.add("correct");
		}
		button.disabled=true;
	});
	nextbutton.style.display="block";
}

function showScore(){
	resetState();
	questionElement.innerHTML=`You scored ${score} out of ${questions.length}!`;
	nextbutton.innerHTML="Restart";
	nextbutton.style.display="block";
}






function handleNextButton(){
	currentQuestionIndex++;
	if(currentQuestionIndex < questions.length){
		showQuestion();
	}else{
		showScore();
	}
}

nextbutton.addEventListener("click", () => {
	if(currentQuestionIndex < questions.length){
		handleNextButton();
	}else{
		startQuiz();
	}
});

startQuiz(); 
