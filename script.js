const readline = require("readline-sync");
const chalk = require("chalk");

// const	          Variable declare karta hai
// require()	      Package ko import karta hai
// readline-sync	  User se input leta hai
// chalk	          Text ko color karta hai

console.log(chalk.blue("Welcome to Digital Quiz Game!"));

const questions = [
    {
        question: "Which of the following HTML5 tags is considered semantic?",
        options: [
            "A. <header>",
            "B. <div>",
            "C. <span>",
            "D. <p>"
        ],
        answer: "A"
    },

    {
        question: "What attribute is used on an <input> element to ensure the user must fill it out before submitting a form?",
        options:[
            "A. mandatory",
            "B. essential",
            "C. required",
            "D. important"
        ],
        answer: "C"
    },

        {
        question: "Which of the following CSS selectors has the highest specificity?",
        options:[
            "A. .my-class",
            "B. #unique-id",
            "C. div p",
            "D. *[title]"
        ],
        answer: "B"
    },

    {
        question: "Which CSS property aligns flex items along the cross axis in a flex container?",
        options:[
            "A. align-items",
            "B. justify-content",
            "C. flex-direction",
            "D. flex-wrap"
        ],
        answer: "A"
    },

    {
        question: "What is the output of typeof null in JavaScript?",
        options:[
            "A. 'boolean'",
            "B. 'null'",
            "C. 'undefined'",
            "D. 'object'"
        ],
        answer: "D"
    },

    {
        question: "What is the main difference in scoping behavior between let and var?",
        options:[
            "A. let is function-scoped and var is block-scoped",
            "B. let is block-scoped and var is function-scoped",
            "C. let is global-scoped and var is block-scoped",
            "D. let is block-scoped and var is global-scoped"
        ],
        answer: "B"
    },

    {
        question: "What is the primary difference between display: none and visibility: hidden?",
        options:[
            "A. display: none removes the element from the document flow, while visibility: hidden keeps the element in the flow but makes it invisible",
            "B. display: none makes the element invisible, while visibility: hidden removes it from the document flow",
            "C. display: none and visibility: hidden have the same effect",
            "D. display: none only works on block-level elements, while visibility: hidden works on all elements"
        ],
        answer: "A"
    },


    {
        question: "What state does a JavaScript Promise transition into when its asynchronous operation completes successfully?",
        options:[
            "A. pending",
            "B. resolved",
            "C. rejected",
            "D. progress"
        ],
        answer: "B"
    },

    {
        question: "Which HTML5 tag is semantically most appropriate for enclosing a primary website navigation bar or menu?",
        options:[
            "A. <nav>",
            "B. <menu>",
            "C. <navigation>",
            "D. <sidebar>"
        ],
        answer: "A"
    },

    {
        question: "In a CSS Flexbox layout, which property controls the alignment of flex items along the main axis?",
        options:[
            "A. align-items",
            "B. flex-direction",
            "C. flex-wrap",
            "D. justify-content"
        ],
        answer: "D"
    },
]


let score = 0;
for (let i = 0; i < questions.length; i++) {
    console.log(questions[i].question);
    console.log(questions[i].options);
    let userAnswer = readline.question("Enter your answer: ").toUpperCase();
    console.log("You answered: " + userAnswer);
    if (userAnswer === questions[i].answer) {
        score++;
        console.log(chalk.green("Correct!"));
    } else {
        console.log(chalk.red("Incorrect!"));
    }
}
console.log(chalk.yellow("Your Score: " + score));


if (score === questions.length) {
    console.log(chalk.green("Excellent! Perfect Score!"));
}
else if (score >= 6) {
    console.log(chalk.yellow("Good job!"));
}
else{
    console.log(chalk.red("Keep Practicing!"));
}