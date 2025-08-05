document.addEventListener('DOMContentLoaded', () => {
    // --- Questions Data (Chapter 12: Hydrocarbons) ---
    const questions_data = [
        // Alkanes Basics (1-10)
        { question: "What is the general formula for alkanes?", urdu_question: "الکینز کا عمومی فارمولا کیا ہے؟", options: ["CnH2n", "CnH2n-2", "CnH2n+2", "CnHn"], answer: "CnH2n+2" },
        { question: "Alkanes are also known as:", urdu_question: "الکینز کو اور کس نام سے جانا جاتا ہے؟", options: ["Olefins", "Paraffins", "Acetylenes", "Aromatics"], answer: "Paraffins" },
        { question: "Which type of bonds are present between carbon atoms in alkanes?", urdu_question: "الکینز میں کاربن ایٹموں کے درمیان کس قسم کے بانڈ ہوتے ہیں؟", options: ["Single bonds", "Double bonds", "Triple bonds", "Both double and triple bonds"], answer: "Single bonds" },
        { question: "What is the main component of natural gas?", urdu_question: "قدرتی گیس کا بنیادی جزو کیا ہے؟", options: ["Ethane", "Propane", "Butane", "Methane"], answer: "Methane" },
        { question: "Saturated hydrocarbons are compounds that contain only:", urdu_question: "سیر شدہ ہائیڈروکاربن وہ مرکبات ہیں جن میں صرف _____ ہوتے ہیں۔", options: ["Carbon-carbon double bonds", "Carbon-carbon triple bonds", "Carbon-carbon single bonds", "Carbon and oxygen bonds"], answer: "Carbon-carbon single bonds" },
        { question: "What is the name of the alkane with 3 carbon atoms?", urdu_question: "3 کاربن ایٹم والے الکین کا نام کیا ہے؟", options: ["Methane", "Ethane", "Propane", "Butane"], answer: "Propane" },
        { question: "The first four members of the alkane series exist in which state at room temperature?", urdu_question: "کمرے کے درجہ حرارت پر الکین سیریز کے پہلے چار ارکان کس حالت میں پائے جاتے ہیں؟", options: ["Solid", "Liquid", "Gas", "Plasma"], answer: "Gas" },
        { question: "Why are alkanes considered least reactive?", urdu_question: "الکینز کو سب سے کم رد عمل والا کیوں سمجھا جاتا ہے؟", options: ["They are polar", "Due to presence of double bonds", "Due to their saturated nature (single bonds)", "They are gases"], answer: "Due to their saturated nature (single bonds)" },
        { question: "The process of obtaining alkanes commercially from crude petroleum is called:", urdu_question: "خام پیٹرولیم سے تجارتی پیمانے پر الکینز حاصل کرنے کے عمل کو کیا کہتے ہیں؟", options: ["Cracking", "Fractional distillation", "Polymerization", "Hydrogenation"], answer: "Fractional distillation" },
        { question: "Which of the following is a saturated hydrocarbon?", urdu_question: "مندرجہ ذیل میں سے کون سا ایک سیر شدہ ہائیڈروکاربن ہے؟", options: ["Ethene", "Ethyne", "Propane", "Benzene"], answer: "Propane" },

        // Alkenes Basics (11-20)
        { question: "What is the general formula for alkenes?", urdu_question: "الکینز کا عمومی فارمولا کیا ہے؟", options: ["CnH2n+2", "CnH2n-2", "CnHn", "CnH2n"], answer: "CnH2n" },
        { question: "Alkenes are characterized by the presence of at least one:", urdu_question: "الکینز کی خصوصیت کم از کم ایک _____ کی موجودگی ہے۔", options: ["C-C single bond", "C-C double bond", "C-C triple bond", "C-H bond"], answer: "C-C double bond" },
        { question: "Alkenes are also known as:", urdu_question: "الکینز کو اور کس نام سے جانا جاتا ہے؟", options: ["Paraffins", "Aromatics", "Olefins", "Acetylenes"], answer: "Olefins" },
        { question: "The simplest alkene is:", urdu_question: "سب سے سادہ الکین کونسی ہے؟", options: ["Methane", "Propene", "Ethene", "Butene"], answer: "Ethene" },
        { question: "The removal of water from an alcohol to form an alkene is called:", urdu_question: "الکحل سے پانی نکال کر الکین بنانے کے عمل کو کیا کہتے ہیں؟", options: ["Hydration", "Dehydration", "Halogenation", "Hydrogenation"], answer: "Dehydration" },
        { question: "Which catalyst is commonly used for the hydrogenation of alkenes?", urdu_question: "الکینز کی ہائیڈروجنیشن کے لیے عام طور پر کون سا کیٹالسٹ استعمال ہوتا ہے؟", options: ["Iron (Fe)", "Zinc (Zn)", "Nickel (Ni)", "Copper (Cu)"], answer: "Nickel (Ni)" },
        { question: "Addition of a halogen (like Br₂) to an alkene is a test for:", urdu_question: "الکین میں ہالوجن (جیسے Br₂) کا اضافہ کس چیز کا ٹیسٹ ہے؟", options: ["Saturation", "Acidity", "Unsaturation", "Basicity"], answer: "Unsaturation" },
        { question: "Which product is formed when ethene reacts with KMnO₄ solution?", urdu_question: "جب ایتھین کا KMnO₄ محلول کے ساتھ ردعمل ہوتا ہے تو کون سی پروڈکٹ بنتی ہے؟", options: ["Ethanol", "Ethanoic acid", "Ethylene glycol", "Ethanal"], answer: "Ethylene glycol" },
        { question: "What is the main use of ethene in agriculture?", urdu_question: "زراعت میں ایتھین کا بنیادی استعمال کیا ہے؟", options: ["As a fertilizer", "As a pesticide", "For artificial ripening of fruits", "To improve soil quality"], answer: "For artificial ripening of fruits" },
        { question: "The removal of a hydrogen halide (HX) from an alkyl halide is called:", urdu_question: "الکائل ہیلائیڈ سے ہائیڈروجن ہیلائیڈ (HX) کو ہٹانے کو کیا کہتے ہیں؟", options: ["Dehydration", "Dehydrohalogenation", "Halogenation", "Hydrolysis"], answer: "Dehydrohalogenation" },

        // Alkynes Basics (21-30)
        { question: "What is the general formula for alkynes?", urdu_question: "الکائنز کا عمومی فارمولا کیا ہے؟", options: ["CnH2n+2", "CnH2n", "CnH2n-2", "CnHn"], answer: "CnH2n-2" },
        { question: "Alkynes contain at least one:", urdu_question: "الکائنز میں کم از کم ایک _____ ہوتا ہے۔", options: ["Carbon-carbon single bond", "Carbon-carbon double bond", "Carbon-carbon triple bond", "Carbon-oxygen bond"], answer: "Carbon-carbon triple bond" },
        { question: "The common name for ethyne is:", urdu_question: "ایتھائن کا عام نام کیا ہے؟", options: ["Olefin", "Propylene", "Acetylene", "Methane"], answer: "Acetylene" },
        { question: "Oxidation of acetylene with KMnO₄ ultimately produces:", urdu_question: "ایسیٹیلین کی KMnO₄ کے ساتھ تکسید سے آخر میں کیا بنتا ہے؟", options: ["Glycol", "Formic acid", "Glyoxal", "Oxalic acid"], answer: "Oxalic acid" },
        { question: "The flame produced by burning acetylene with oxygen is used for:", urdu_question: "آکسیجن کے ساتھ ایسیٹیلین جلانے سے پیدا ہونے والا شعلہ کس لیے استعمال ہوتا ہے؟", options: ["Cooking", "Lighting", "Welding", "Heating rooms"], answer: "Welding" },
        { question: "Alkynes are generally prepared by the dehydrohalogenation of:", urdu_question: "الکائنز عام طور پر کس کی ڈی ہائیڈروہیلوجینیشن سے تیار کی جاتی ہیں؟", options: ["Alkanes", "Vicinal dihalides", "Alcohols", "Ethers"], answer: "Vicinal dihalides" },
        { question: "How many molecules of H₂ are required to completely hydrogenate one molecule of propyne?", urdu_question: "پروپائن کے ایک مالیکیول کو مکمل طور پر ہائیڈروجنیٹ کرنے کے لیے H₂ کے کتنے مالیکیول درکار ہیں؟", options: ["1", "2", "3", "4"], answer: "2" },
        { question: "Which of the following is an alkyne?", urdu_question: "مندرجہ ذیل میں سے کون سا ایک الکائن ہے؟", options: ["C3H8", "C3H6", "C3H4", "C6H6"], answer: "C3H4" },
        { question: "Alkynes are generally _______ soluble in water.", urdu_question: "الکائنز پانی میں _______ حل پذیر ہیں۔", options: ["highly", "moderately", "slightly", "completely"], answer: "slightly" },
        { question: "The reaction of alkynes with bromine water results in:", urdu_question: "الکائنز کا برومین واٹر کے ساتھ رد عمل کا نتیجہ کیا ہوتا ہے؟", options: ["No reaction", "Formation of a red precipitate", "Decolourization of bromine water", "A blue color appears"], answer: "Decolourization of bromine water" },
        
        // Reactions and Properties (31-50)
        { question: "Hydrogenation is a type of _______ reaction.", urdu_question: "ہائیڈروجنیشن _______ رد عمل کی ایک قسم ہے۔", options: ["Substitution", "Elimination", "Addition", "Oxidation"], answer: "Addition" },
        { question: "Halogenation of methane in the presence of direct sunlight is:", urdu_question: "براہ راست سورج کی روشنی میں میتھین کی ہیلوجینیشن _______ ہوتی ہے۔", options: ["Very slow", "Moderate", "Explosive", "Impossible"], answer: "Explosive" },
        { question: "The reaction of alkanes with halogens is a _______ reaction.", urdu_question: "الکینز کا ہیلوجنز کے ساتھ رد عمل ایک _______ رد عمل ہے۔", options: ["addition", "substitution", "elimination", "polymerization"], answer: "substitution" },
        { question: "Complete combustion of a hydrocarbon produces:", urdu_question: "ایک ہائیڈروکاربن کے مکمل احتراق سے کیا پیدا ہوتا ہے؟", options: ["CO and H₂O", "CO₂ and H₂", "C and H₂O", "CO₂ and H₂O"], answer: "CO₂ and H₂O" },
        { question: "Incomplete combustion of an alkane produces _______, which is a poisonous gas.", urdu_question: "الکین کے نامکمل احتراق سے _______ پیدا ہوتی ہے، جو ایک زہریلی گیس ہے۔", options: ["Carbon dioxide", "Sulphur dioxide", "Carbon monoxide", "Nitrogen dioxide"], answer: "Carbon monoxide" },
        { question: "The process where large hydrocarbon molecules are broken down into smaller, more useful ones is called:", urdu_question: "وہ عمل جس میں بڑے ہائیڈروکاربن مالیکیولز کو چھوٹے، زیادہ مفید مالیکیولز میں توڑا جاتا ہے، کیا کہلاتا ہے؟", options: ["Polymerization", "Cracking", "Distillation", "Reforming"], answer: "Cracking" },
        { question: "A homologous series is a series of compounds with the same:", urdu_question: "ایک ہومولوگس سیریز ایک ہی _______ والے مرکبات کی ایک سیریز ہے۔", options: ["Molecular formula", "Functional group", "Density", "Number of atoms"], answer: "Functional group" },
        { question: "Which alcohol is dehydrated to prepare ethene?", urdu_question: "ایتھین تیار کرنے کے لیے کس الکحل کی ڈی ہائیڈریشن کی جاتی ہے؟", options: ["Methanol", "Ethanol", "Propanol", "Butanol"], answer: "Ethanol" },
        { question: "Baeyer's test uses _______ to detect unsaturation.", urdu_question: "بیئر کا ٹیسٹ غیر سیری کا پتہ لگانے کے لیے _______ کا استعمال کرتا ہے۔", options: ["Acidic KMnO₄", "Alkaline KMnO₄", "Bromine water", "HCl"], answer: "Alkaline KMnO₄" },
        { question: "The addition of HBr to propene follows:", urdu_question: "پروپین میں HBr کا اضافہ _______ کی پیروی کرتا ہے۔", options: ["Anti-Markovnikov's rule", "Markovnikov's rule", "Hund's rule", "Pauli's principle"], answer: "Markovnikov's rule" },
        { question: "Polymerization of ethene produces:", urdu_question: "ایتھین کی پولیمرائزیشن سے کیا بنتا ہے؟", options: ["Polystyrene", "Polyvinyl chloride", "Polythene", "Teflon"], answer: "Polythene" },
        { question: "Which of these is used as a general anaesthetic?", urdu_question: "ان میں سے کون سا عام بے ہوشی کی دوا کے طور پر استعمال ہوتا ہے؟", options: ["Methane", "Ethene", "Acetylene", "Benzene"], answer: "Ethene" },
        { question: "The reaction CH₄ + Cl₂ → CH₃Cl + HCl is an example of:", urdu_question: "رد عمل CH₄ + Cl₂ → CH₃Cl + HCl کس کی مثال ہے؟", options: ["Addition", "Substitution", "Elimination", "Polymerization"], answer: "Substitution" },
        { question: "Which compound is formed by the reaction of ethyl bromide with alcoholic KOH?", urdu_question: "ایتھائل برومائیڈ کا الکوحلک KOH کے ساتھ رد عمل سے کون سا مرکب بنتا ہے؟", options: ["Ethane", "Ethene", "Ethyne", "Ethanol"], answer: "Ethene" },
        { question: "Vegetable ghee is prepared from vegetable oil by:", urdu_question: "بناسپتی گھی، بناسپتی تیل سے _______ کے ذریعے تیار کیا جاتا ہے۔", options: ["Oxidation", "Halogenation", "Hydrogenation", "Cracking"], answer: "Hydrogenation" },
        { question: "The carbon atoms in alkanes have _______ hybridization.", urdu_question: "الکینز میں کاربن ایٹموں میں _______ ہائبرڈائزیشن ہوتی ہے۔", options: ["sp", "sp²", "sp³", "dsp²"], answer: "sp³" },
        { question: "The carbon atoms in alkenes have _______ hybridization.", urdu_question: "الکینز میں کاربن ایٹموں میں _______ ہائبرڈائزیشن ہوتی ہے۔", options: ["sp", "sp²", "sp³", "dsp³"], answer: "sp²" },
        { question: "The carbon atoms in alkynes have _______ hybridization.", urdu_question: "الکائنز میں کاربن ایٹموں میں _______ ہائبرڈائزیشن ہوتی ہے۔", options: ["sp", "sp²", "sp³", "s"], answer: "sp" },
        { question: "Mustard gas, a poisonous substance, is prepared from:", urdu_question: "مسٹرڈ گیس، ایک زہریلا مادہ، کس سے تیار کی جاتی ہے؟", options: ["Methane", "Ethane", "Ethene", "Ethyne"], answer: "Ethene" },
        { question: "The removal of halogens from a tetrahalide using Zinc dust produces an:", urdu_question: "زنک ڈسٹ کا استعمال کرتے ہوئے ٹیٹرا ہیلائیڈ سے ہیلوجنز کو ہٹانے سے ایک _______ بنتا ہے۔", options: ["Alkane", "Alkene", "Alkyne", "Alcohol"], answer: "Alkyne" },
        
        // General and Mixed Concepts (51-60)
        { question: "Hydrocarbons are organic compounds made up of only:", urdu_question: "ہائیڈروکاربن صرف _______ سے بنے نامیاتی مرکبات ہیں۔", options: ["Carbon and Oxygen", "Hydrogen and Oxygen", "Carbon and Hydrogen", "Carbon and Nitrogen"], answer: "Carbon and Hydrogen" },
        { question: "Which class of hydrocarbons are considered 'parent' organic compounds?", urdu_question: "ہائیڈروکاربن کی کونسی کلاس کو 'والدین' نامیاتی مرکبات سمجھا جاتا ہے؟", options: ["Alcohols", "Hydrocarbons", "Ethers", "Acids"], answer: "Hydrocarbons" },
        { question: "Cyclohexane is an example of a(n):", urdu_question: "سائیکلوہیکسین کس کی مثال ہے؟", options: ["Aromatic hydrocarbon", "Alicyclic hydrocarbon", "Alkene", "Alkyne"], answer: "Alicyclic hydrocarbon" },
        { question: "Benzene (C₆H₆) is the simplest example of a(n):", urdu_question: "بینزین (C₆H₆) کس کی سب سے سادہ مثال ہے؟", options: ["Aromatic hydrocarbon", "Alkane", "Alkene", "Alicyclic compound"], answer: "Aromatic hydrocarbon" },
        { question: "Successive members in a homologous series differ by a _______ group.", urdu_question: "ایک ہومولوگس سیریز میں پے در پے اراکین ایک _______ گروپ سے مختلف ہوتے ہیں۔", options: ["-CH-", "-CH₂-", "-CH₃-", "-C₂H₅-"], answer: "-CH₂-" },
        { question: "Which of the following is insoluble in water?", urdu_question: "مندرجہ ذیل میں سے کون سا پانی میں ناقابل حل ہے؟", options: ["Ethanol", "Sugar", "Hexane", "Salt (NaCl)"], answer: "Hexane" },
        { question: "The process of converting vegetable oil into solid fat (margarine) is an example of:", urdu_question: "سبزیوں کے تیل کو ٹھوس چربی (مارجرین) میں تبدیل کرنے کا عمل کس کی ایک مثال ہے؟", options: ["Hydrogenation", "Saponification", "Esterification", "Oxidation"], answer: "Hydrogenation" },
        { question: "Chlorination of methane to produce chloroform (CHCl₃) is what type of reaction?", urdu_question: "کلوروفارم (CHCl₃) بنانے کے لئے میتھین کی کلورینیشن کس قسم کا رد عمل ہے؟", options: ["Addition", "Elimination", "Polymerization", "Substitution"], answer: "Substitution" },
        { question: "A compound with the formula C₄H₆ could be a(n):", urdu_question: "فارمولا C₄H₆ والا مرکب کیا ہو سکتا ہے؟", options: ["Alkane", "Alkene", "Alkyne", "Aromatic"], answer: "Alkyne" },
        { question: "Why are hydrocarbons used as fuels?", urdu_question: "ہائیڈروکاربن کو ایندھن کے طور پر کیوں استعمال کیا جاتا ہے؟", options: ["They are rare", "Their combustion is highly endothermic", "Their combustion is highly exothermic", "They are very stable"], answer: "Their combustion is highly exothermic" }
    ];

    // DOM Elements
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const startBtn = document.getElementById('start-btn');
    const nameEntry = document.getElementById('name_entry');
    const phoneEntry = document.getElementById('phone_entry');
    const welcomeMessage = document.getElementById('welcome-message');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionsContainer = document.getElementById('options-container');
    const optionButtons = optionsContainer.getElementsByClassName('option-btn');
    const feedbackLabel = document.getElementById('feedback-label');

    // Modal elements
    const recordModal = document.getElementById('record-modal');
    const viewRecordBtn = document.getElementById('view-record-btn');
    const closeBtn = document.querySelector('.close-button');
    const printRecordBtn = document.getElementById('print-record-btn');
    
    // Quiz State
    let currentQuestionIndex = 0;
    let score = 0;
    let correctAnswersCount = 0;
    let incorrectAnswersCount = 0;
    let userName = '';
    let phoneNumber = '';
    let shuffledQuestions = [];
    let questionTimer;

    // --- Functions ---

    function startQuiz() {
        userName = nameEntry.value.trim();
        phoneNumber = phoneEntry.value.trim();

        if (userName === "" || phoneNumber === "") {
            alert("Please enter both your name and phone number.");
            return;
        }

        loginScreen.style.display = 'none';
        quizScreen.style.display = 'flex';
        welcomeMessage.textContent = `Welcome, ${userName}!`;
        
        // Reset and start quiz
        currentQuestionIndex = 0;
        score = 0;
        correctAnswersCount = 0;
        incorrectAnswersCount = 0;
        scoreLabel.textContent = `Score: 0`;
        shuffledQuestions = [...questions_data].sort(() => Math.random() - 0.5).slice(0, 60); // Select 60 random questions
        
        displayQuestion();
    }

    function displayQuestion() {
        // Clear previous feedback and styles
        feedbackLabel.textContent = '';
        feedbackLabel.className = '';
        Array.from(optionButtons).forEach(btn => {
            btn.disabled = false;
            btn.className = 'option-btn';
        });

        if (currentQuestionIndex >= shuffledQuestions.length) {
            showFinalResults();
            return;
        }

        progressLabel.textContent = `Question: ${currentQuestionIndex + 1} / ${shuffledQuestions.length}`;
        const qData = shuffledQuestions[currentQuestionIndex];
        
        questionEng.textContent = qData.question;
        questionUrdu.textContent = qData.urdu_question;

        const options = [...qData.options].sort(() => Math.random() - 0.5);
        for (let i = 0; i < optionButtons.length; i++) {
            optionButtons[i].textContent = options[i];
            optionButtons[i].onclick = () => checkAnswer(options[i]);
        }
    }

    function checkAnswer(selectedOption) {
        clearTimeout(questionTimer);
        Array.from(optionButtons).forEach(btn => btn.disabled = true);

        const correctAnswer = shuffledQuestions[currentQuestionIndex].answer;

        if (selectedOption === correctAnswer) {
            score += 5;
            correctAnswersCount++;
            feedbackLabel.textContent = "Correct!";
            feedbackLabel.className = 'correct';
        } else {
            incorrectAnswersCount++;
            feedbackLabel.textContent = `Wrong! Correct answer: ${correctAnswer}`;
            feedbackLabel.className = 'wrong';
        }
        
        // Highlight answers
        Array.from(optionButtons).forEach(btn => {
            if (btn.textContent === correctAnswer) {
                btn.classList.add('correct');
            } else if (btn.textContent === selectedOption) {
                btn.classList.add('wrong');
            }
        });

        scoreLabel.textContent = `Score: ${score}`;
        questionTimer = setTimeout(nextQuestion, 3000);
    }

    function nextQuestion() {
        currentQuestionIndex++;
        displayQuestion();
    }

    function showFinalResults() {
        const totalQuestions = shuffledQuestions.length;
        const totalPossibleScore = totalQuestions * 5;
        const message = `Quiz Complete, ${userName}!\n\n` +
                        `Your Final Score: ${score} / ${totalPossibleScore}\n` +
                        `تمام سوالات مکمل ہو چکے ہیں! آپ کا ریکارڈ محفوظ کر لیا گیا ہے۔`;
        alert(message);
        
        // Go back to login screen
        quizScreen.style.display = 'none';
        loginScreen.style.display = 'block';
    }

    function showRecord() {
        const attempted = currentQuestionIndex;
        const percentage = attempted > 0 ? (score / (attempted * 5)) * 100 : 0;

        document.getElementById('record-name').textContent = `Player Name: ${userName}`;
        document.getElementById('record-phone').textContent = `Phone Number: ${phoneNumber}`;
        document.getElementById('record-attempted').textContent = `Questions Attempted: ${attempted}`;
        document.getElementById('record-correct').textContent = `Correct Answers: ${correctAnswersCount}`;
        document.getElementById('record-incorrect').textContent = `Incorrect Answers: ${incorrectAnswersCount}`;
        document.getElementById('record-score').textContent = `Current Score: ${score}`;
        document.getElementById('record-percentage').textContent = `Percentage Score: ${percentage.toFixed(2)}%`;
        
        recordModal.style.display = 'block';
    }

    function printRecord() {
        const attempted = currentQuestionIndex;
        const percentage = attempted > 0 ? (score / (attempted * 5)) * 100 : 0;
        
        const fileContent = `--- Player Quiz Record ---\n` +
            `Player Name: ${userName}\n` +
            `Phone Number: ${phoneNumber}\n` +
            `--------------------------\n` +
            `Chapter: Hydrocarbons\n` +
            `Questions Attempted: ${attempted}\n` +
            `Correct Answers: ${correctAnswersCount}\n` +
            `Incorrect Answers: ${incorrectAnswersCount}\n` +
            `Final Score: ${score}\n` +
            `Percentage: ${percentage.toFixed(2)}%\n` +
            `--------------------------\n`;
            
        const blob = new Blob([fileContent], { type: 'text/plain' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${userName}_Hydrocarbons_Record.txt`;
        link.click();
        URL.revokeObjectURL(link.href);
    }


    // --- Event Listeners ---
    startBtn.addEventListener('click', startQuiz);
    viewRecordBtn.addEventListener('click', showRecord);
    closeBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);
    
    window.addEventListener('click', (event) => {
        if (event.target == recordModal) {
            recordModal.style.display = 'none';
        }
    });
});