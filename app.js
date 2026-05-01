// QuizForge — Interactive Quiz App
const QUESTIONS = {
    js: [
        {q:'What does `typeof null` return?',options:['null','object','undefined','number'],answer:1,explain:'This is a well-known JavaScript bug. typeof null returns "object".'},
        {q:'Which method adds an element to the end of an array?',options:['push()','pop()','shift()','unshift()'],answer:0,explain:'push() adds to the end, unshift() adds to the beginning.'},
        {q:'What is a closure in JavaScript?',options:['A function with access to its outer scope','A sealed object','A loop construct','An error handler'],answer:0,explain:'A closure is a function that retains access to its lexical scope.'},
        {q:'Which keyword declares a block-scoped variable?',options:['var','let','both','neither'],answer:1,explain:'let and const are block-scoped; var is function-scoped.'},
        {q:'What does `===` check?',options:['Value only','Type only','Value and type','Reference'],answer:2,explain:'Strict equality checks both value and type without coercion.'},
        {q:'What is the output of `[] + []`?',options:['[]','""','0','undefined'],answer:1,explain:'Arrays are converted to strings and concatenated, resulting in an empty string.'},
        {q:'Which is NOT a primitive type?',options:['string','boolean','object','symbol'],answer:2,explain:'Object is not a primitive type in JavaScript.'},
        {q:'What does `Promise.all()` do?',options:['Runs promises sequentially','Resolves when all resolve','Resolves when any resolves','Rejects all'],answer:1,explain:'Promise.all resolves when all promises resolve, rejects if any reject.'},
        {q:'What is event delegation?',options:['Handling events on a parent element','Creating custom events','Removing event listeners','Event cancellation'],answer:0,explain:'Event delegation uses event bubbling to handle events on a parent.'},
        {q:'Which array method does NOT mutate the original?',options:['sort()','splice()','map()','push()'],answer:2,explain:'map() returns a new array without modifying the original.'},
    ],
    python: [
        {q:'What is a list comprehension?',options:['A loop','Concise list creation','A class','A module'],answer:1,explain:'List comprehensions provide a concise way to create lists.'},
        {q:'Which keyword defines a function?',options:['func','function','def','define'],answer:2,explain:'Python uses "def" to define functions.'},
        {q:'What does `pip` do?',options:['Runs scripts','Package manager','Debugger','Compiler'],answer:1,explain:'pip is the package installer for Python.'},
        {q:'What is a decorator?',options:['A design pattern','Function modifier','Class attribute','Variable type'],answer:1,explain:'Decorators modify or extend function behavior using @syntax.'},
        {q:'Which is immutable?',options:['list','dict','tuple','set'],answer:2,explain:'Tuples are immutable sequences in Python.'},
        {q:'What does `self` refer to?',options:['The module','The instance','The class','The parent'],answer:1,explain:'self refers to the instance of the class.'},
        {q:'What is a generator?',options:['A class factory','Lazy iterator','Type hint','Package'],answer:1,explain:'Generators yield values lazily using the yield keyword.'},
        {q:'What does `__init__` do?',options:['Destroys object','Initializes object','Imports module','Creates class'],answer:1,explain:'__init__ is the constructor that initializes new instances.'},
        {q:'Which is a valid f-string?',options:["f'Hello {name}'","f(Hello {name})","format('Hello')","f[Hello]"],answer:0,explain:'f-strings use f"..." with curly braces for expressions.'},
        {q:'What is `None`?',options:['0','Empty string','Null equivalent','False'],answer:2,explain:'None is Python\'s null equivalent representing no value.'},
    ],
    web: [
        {q:'What does CSS stand for?',options:['Cascading Style Sheets','Computer Style System','Creative Style Syntax','Coded Style Sheets'],answer:0,explain:'CSS = Cascading Style Sheets.'},
        {q:'Which HTML tag is semantic for navigation?',options:['<div>','<nav>','<menu>','<link>'],answer:1,explain:'<nav> is the semantic HTML5 element for navigation.'},
        {q:'What is the box model?',options:['3D rendering','Content+padding+border+margin','Animation model','Grid system'],answer:1,explain:'The box model consists of content, padding, border, and margin.'},
        {q:'What does API stand for?',options:['Application Programming Interface','Applied Protocol Integration','App Process Input','Auto Program Instance'],answer:0,explain:'API = Application Programming Interface.'},
        {q:'Which HTTP method is idempotent?',options:['POST','GET','PATCH','None'],answer:1,explain:'GET is idempotent — calling it multiple times has the same effect.'},
        {q:'What is a CDN?',options:['Code Distribution Network','Content Delivery Network','Central Data Node','Cloud Dev Network'],answer:1,explain:'CDN = Content Delivery Network for distributed content serving.'},
        {q:'Which is a CSS preprocessor?',options:['jQuery','SASS','React','Node'],answer:1,explain:'SASS/SCSS is a CSS preprocessor that adds variables, nesting, etc.'},
        {q:'What is localStorage?',options:['Server storage','Browser key-value store','Database','Cache'],answer:1,explain:'localStorage is a browser API for persistent key-value storage.'},
        {q:'What does SPA stand for?',options:['Simple Page App','Single Page Application','Styled Page Architecture','Server Page App'],answer:1,explain:'SPA = Single Page Application.'},
        {q:'Which protocol is secure?',options:['HTTP','FTP','HTTPS','SMTP'],answer:2,explain:'HTTPS uses TLS encryption for secure communication.'},
    ],
    cs: [
        {q:'What is Big O notation?',options:['A programming language','Algorithm complexity','A data type','Memory address'],answer:1,explain:'Big O describes the upper bound of algorithm time/space complexity.'},
        {q:'Which data structure uses FIFO?',options:['Stack','Queue','Tree','Graph'],answer:1,explain:'Queue = First In, First Out. Stack = LIFO.'},
        {q:'What is recursion?',options:['A loop','Function calling itself','A data type','Error handling'],answer:1,explain:'Recursion is when a function calls itself with a base case.'},
        {q:'What is a hash table?',options:['Sorted array','Key-value store','Binary tree','Linked list'],answer:1,explain:'Hash tables map keys to values using a hash function.'},
        {q:'Which sort is O(n log n)?',options:['Bubble Sort','Merge Sort','Insertion Sort','Selection Sort'],answer:1,explain:'Merge Sort has O(n log n) time complexity in all cases.'},
        {q:'What is polymorphism?',options:['Multiple forms','Single inheritance','Data hiding','Memory allocation'],answer:0,explain:'Polymorphism allows objects to take multiple forms.'},
        {q:'What is a binary search prerequisite?',options:['Unsorted data','Sorted data','Linked list','Hash table'],answer:1,explain:'Binary search requires sorted data to work correctly.'},
        {q:'What is TCP?',options:['Reliable protocol','Unreliable protocol','Encryption','Compression'],answer:0,explain:'TCP is a reliable, connection-oriented transport protocol.'},
        {q:'What is a mutex?',options:['Data type','Mutual exclusion lock','Function','Variable'],answer:1,explain:'A mutex ensures mutual exclusion in concurrent programming.'},
        {q:'What is DRY?',options:['Debug Run Yield',"Don't Repeat Yourself",'Data Resource Yield','Direct Runtime'],answer:1,explain:'DRY = Don\'t Repeat Yourself — a software engineering principle.'},
    ],
};

let current = 0, score = 0, questions = [], answered = false, timerInterval = null, timeLeft = 15;
const LETTERS = ['A','B','C','D'];

function startQuiz() {
    const cat = document.getElementById('category').value;
    questions = [...QUESTIONS[cat]].sort(() => Math.random() - 0.5).slice(0, 10);
    current = 0; score = 0; showScreen('quiz'); renderQuestion();
}

function showScreen(name) {
    ['start','quiz','result'].forEach(s => document.getElementById(`${s}-screen`).style.display = 'none');
    document.getElementById(`${name}-screen`).style.display = name === 'start' ? 'flex' : 'block';
}

function renderQuestion() {
    answered = false; timeLeft = 15; startTimer();
    const q = questions[current];
    document.getElementById('question-num').textContent = `${current+1}/${questions.length}`;
    document.getElementById('score-display').textContent = `Score: ${score}`;
    document.getElementById('progress-bar').style.width = `${((current)/questions.length)*100}%`;
    document.getElementById('question').textContent = q.q;
    document.getElementById('options').innerHTML = q.options.map((o,i) =>
        `<div class="option" onclick="selectAnswer(${i})"><span class="option-letter">${LETTERS[i]}</span>${o}</div>`
    ).join('');
    document.getElementById('explanation').style.display = 'none';
    document.getElementById('next-btn').style.display = 'none';
}

function selectAnswer(idx) {
    if (answered) return; answered = true; clearInterval(timerInterval);
    const q = questions[current];
    const options = document.querySelectorAll('.option');
    options.forEach((o,i) => {
        o.classList.add('disabled');
        if (i === q.answer) o.classList.add('correct');
        if (i === idx && i !== q.answer) o.classList.add('wrong');
    });
    if (idx === q.answer) score++;
    document.getElementById('explanation').textContent = '💡 ' + q.explain;
    document.getElementById('explanation').style.display = 'block';
    document.getElementById('next-btn').style.display = 'block';
    document.getElementById('score-display').textContent = `Score: ${score}`;
}

function nextQuestion() {
    current++;
    if (current >= questions.length) showResults();
    else renderQuestion();
}

function startTimer() {
    clearInterval(timerInterval);
    document.getElementById('timer').textContent = `⏱️ ${timeLeft}`;
    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').textContent = `⏱️ ${timeLeft}`;
        if (timeLeft <= 0) { clearInterval(timerInterval); selectAnswer(-1); }
    }, 1000);
}

function showResults() {
    showScreen('result');
    const pct = Math.round((score/questions.length)*100);
    document.getElementById('result-score').textContent = `${score}/${questions.length}`;
    document.getElementById('result-pct').textContent = `${pct}% correct`;
    document.getElementById('result-emoji').textContent = pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '📚';
    document.getElementById('result-title').textContent = pct >= 80 ? 'Excellent!' : pct >= 50 ? 'Good Job!' : 'Keep Learning!';
    document.getElementById('progress-bar').style.width = '100%';
}
