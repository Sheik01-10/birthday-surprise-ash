
// =================================
// QUESTIONS
// =================================

const questions = [

    {
        type: "normal",
        question: "Na Endha Visayathula Unna Rombo Tholla Panniruken 😅?",
        options: [
            "Qn Kettu",
            "Dought Kettu",
            "Puriyalanu",
            "Both 😂s"
        ]
    },

    {
        type: "surah",
        question: "Un Name La Oru Surah Iruku Theriyuma",
        options: [
            "YES",
            "NO"
        ]
    },

    {
        type: "feeling",
        question: "Naan Eppovavadhu Unna Hurt Pannirukena? Illa Unakku Pidikkadha Maari Nadandhirukkana?",
        options: [
            "YES 😔",
            "NO 😊"
        ]
    },

    {
        type: "song",
        question: "Un Name La Song Iruku Theriyuma 😹?",
        options: [
            "YES",
            "NO"
        ]
    }

];


let currentQuestion = 0;
let selectedOption = null;

let thirdQuestionAnswer = "";
let thirdQuestionReason = "";


// =================================
// GO TO PAGE
// =================================

function goToPage(pageNumber) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage =
        document.getElementById(`page${pageNumber}`);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    startMusic();

    if (pageNumber === 3) {
        currentQuestion = 0;
        showQuestion();
    }
}


// =================================
// MUSIC
// =================================

function startMusic() {

    const music = document.getElementById("bgMusic");

    if (music) {
        music.play().catch(() => {});
    }
}


// =================================
// SHOW QUESTION
// =================================

function showQuestion() {

    const current = questions[currentQuestion];

    const questionText =
        document.getElementById("questionText");

    const questionNumber =
        document.getElementById("questionNumber");

    const optionsBox =
        document.getElementById("optionsBox");

    const nextButton =
        document.getElementById("nextButton");

    const songBox =
        document.getElementById("songBox");

    const videoBox =
        document.getElementById("videoBox");

    const surahBox =
        document.getElementById("surahBox");

    const surahImageBox =
        document.getElementById("surahImageBox");

    const thirdQuestionBox =
        document.getElementById("thirdQuestionBox");

    const reasonBox =
        document.getElementById("reasonBox");

    const thirdReaction =
        document.getElementById("thirdReaction");

    const songInput =
        document.getElementById("songInput");

    const surahInput =
        document.getElementById("surahInput");

    const reasonInput =
        document.getElementById("reasonInput");

    const video =
        document.getElementById("wishVideo");


    // RESET

    selectedOption = null;

    nextButton.disabled = true;

    optionsBox.innerHTML = "";

    songBox.style.display = "none";
    videoBox.style.display = "none";
    surahBox.style.display = "none";
    surahImageBox.style.display = "none";
    thirdQuestionBox.style.display = "none";

    reasonBox.style.display = "none";

    thirdReaction.innerHTML = "";

    songInput.value = "";
    surahInput.value = "";
    reasonInput.value = "";

    video.pause();
    video.currentTime = 0;


    // QUESTION TEXT

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of 4`;

    questionText.textContent = current.question;


    // CREATE OPTIONS

    current.options.forEach((option, index) => {

        const optionButton =
            document.createElement("button");

        optionButton.className = "answer-option";

        optionButton.textContent = option;


        optionButton.onclick = () => {

            selectedOption = index;

            document
                .querySelectorAll(".answer-option")
                .forEach(btn => {
                    btn.classList.remove("selected");
                });

            optionButton.classList.add("selected");


            // =================================
            // Q2 - SURAH QUESTION
            // =================================

            if (current.type === "surah") {

                if (index === 0) {

                    surahBox.style.display = "block";

                    surahImageBox.style.display = "none";

                    nextButton.disabled = true;

                    surahInput.focus();

                } else {

                    surahBox.style.display = "none";

                    surahImageBox.style.display = "block";

                    nextButton.disabled = false;

                }

            }


            // =================================
            // Q3 - FEELING QUESTION
            // =================================

            else if (current.type === "feeling") {

                thirdQuestionBox.style.display = "block";

                if (index === 0) {

                    // YES - EMOTIONAL REACTION

                    thirdQuestionAnswer = "YES";

                    thirdReaction.innerHTML = "🥺 😔 😢";

                    reasonBox.style.display = "block";

                    nextButton.disabled = true;

                    reasonInput.focus();

                } else {

                    // NO - HAPPY REACTION

                    thirdQuestionAnswer = "NO";

                    thirdQuestionReason = "";

                    reasonInput.value = "";

                    reasonBox.style.display = "none";

                    thirdReaction.innerHTML = "🥳 😊 ✨";

                    nextButton.disabled = false;

                }

            }


            // =================================
            // Q4 - SONG QUESTION
            // =================================

            else if (current.type === "song") {

                if (index === 0) {

                    // YES - SONG INPUT

                    songBox.style.display = "block";

                    videoBox.style.display = "none";

                    nextButton.disabled = true;

                    songInput.focus();

                } else {

                    // NO - VIDEO

                    songBox.style.display = "none";

                    videoBox.style.display = "block";

                    nextButton.disabled = true;

                    video.play().catch(() => {});

                }

            }


            // =================================
            // NORMAL QUESTION
            // =================================

            else {

                nextButton.disabled = false;

            }

        };


        optionsBox.appendChild(optionButton);

    });

}


// =================================
// INPUTS + VIDEO
// =================================

document.addEventListener("DOMContentLoaded", () => {

    const songInput =
        document.getElementById("songInput");

    const surahInput =
        document.getElementById("surahInput");

    const reasonInput =
        document.getElementById("reasonInput");

    const video =
        document.getElementById("wishVideo");


    // SONG INPUT - Q4 YES

    songInput.addEventListener("input", () => {

        if (
            currentQuestion === 3 &&
            selectedOption === 0
        ) {

            document.getElementById("nextButton").disabled =
                songInput.value.trim().length === 0;

        }

    });


    // SURAH INPUT - Q2 YES

    surahInput.addEventListener("input", () => {

        if (
            currentQuestion === 1 &&
            selectedOption === 0
        ) {

            document.getElementById("nextButton").disabled =
                surahInput.value.trim().length === 0;

        }

    });


    // Q3 REASON INPUT - YES

    reasonInput.addEventListener("input", () => {

        if (
            currentQuestion === 2 &&
            selectedOption === 0
        ) {

            thirdQuestionReason =
                reasonInput.value.trim();

            document.getElementById("nextButton").disabled =
                thirdQuestionReason.length === 0;

        }

    });


    // VIDEO FINISHED - Q4 NO

    video.addEventListener("ended", () => {

        if (
            currentQuestion === 3 &&
            selectedOption === 1
        ) {

            document.getElementById("nextButton").disabled =
                false;

        }

    });


    showQuestion();

});


// =================================
// MONGODB API HELPER
// =================================

async function saveBirthdayResponse(type, answer, details = "") {
    const response = await fetch("/api/responses", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ type, answer, details })
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to save response");
    }

    return true;
}

// =================================
// NEXT QUESTION
// =================================


async function nextQuestion() {

    if (selectedOption === null) return;

    const current = questions[currentQuestion];

    const surahInput = document.getElementById("surahInput");
    const reasonInput = document.getElementById("reasonInput");
    const songInput = document.getElementById("songInput");
    const nextButton = document.getElementById("nextButton");

    let answer = current.options[selectedOption];
    let details = "";

    // Validate Q2
    if (currentQuestion === 1 && selectedOption === 0) {
        details = surahInput.value.trim();
        if (!details) return;
    }

    // Validate Q3
    if (currentQuestion === 2 && selectedOption === 0) {
        details = reasonInput.value.trim();
        if (!details) return;
    }

    // Validate Q4
    if (currentQuestion === 3 && selectedOption === 0) {
        details = songInput.value.trim();
        if (!details) return;
    }

    // Save response to MongoDB
    nextButton.disabled = true;

    try {
        await saveBirthdayResponse(
            `question_${currentQuestion + 1}`,
            answer,
            details
        );
    } catch (error) {
        alert("Response save aagala pa. Server & MongoDB connection check pannitu try again.");
        nextButton.disabled = false;
        return;
    }

    currentQuestion++;

    // Finish questions
    if (currentQuestion >= questions.length) {
        goToPage(4);
        showPersonalMessage();
        return;
    }

    showQuestion();
}




// =================================
// PAGE 4 MESSAGE
// =================================

function showPersonalMessage() {

    const message = document.getElementById("personalMessage");

    message.textContent = `Ne indha page varaiku variviya nu therila apdi vandha Alhamdulillah ... Sari ne ketta la en avuna reason solitu iruka nu adhu en theriyuma 1 year la maths revision apo test eludhitu irundhanga la apo nanu riffu vu break poitu varumbodhu test eludha endha desk u ila patha correct ah un pinnadi 2 desk free ah irundhuchu na poradhuku munnadi riffu kadaisila poi ukka dhuttan vera way ila dha nalana un pinnadi ukkandhe test eludha eludha ne takkunu front la poi ukkandhuttr sari nanu edhu perusa yosikkala apro shalini bus eranguna kappuram call panni thittuna ena enda ne pinna di poi ukkandha apdinu kathina enaka onnu purila en enna achu vra desk ila ma dha poi ukkandha apdi nu sonna ave ne ukkandhu pathutu orundhiyama adhu avaluku uncomfortable ah feel ayiruchu nu sonna adha ketta udane enaku la oru mari ayiruchu ne chumma nenachu pare oru payyanuku puduchavanga avana pathu enaku ipdi uncomfortable ah feel ayiruchu nu sonna epdi Iruku la pa apro onnu na unna thapu sollala enaku oru mari ayiruchu adhu la enaku semma ya guilt achuu adhu naladha na eppa unkita pesunala ne edhu nenachura kudadhu nu nenachu na reason sollikitte irupen .

sari sari adhula vuduu bus la enna nadandhalu en edhu kamichukka mattikura unaku oru issue achu nu kelvi patte unaku uncomfortable rendu per pannanu ga nu enaku theunjuduchu vudane enta vandhu avanuga pesunanuga senior mulama enaku adhan sangattama irundhuchu unaku oru prblm nu innoruthavanga soldra dha patha apro busla yu sari clg la yu sari unaku , akka ku apro andha pullaiku endha prblm nalu sollu enkitta enaku puridhu ne bold ah na ponnu dha ne ye ellathayu handle pannipanu theriyum but irundhalum ne edhachuna enta sollu na iruken. Apro bus la avanga sonna dha kettu robo tension ayiruchu sari inshallah edhunala sollu enta ok va.

... Apro avlodha na ella solliten sari ne enna pathi edhavdhu sollanum na kila oru text box irukum adhula vena sollu .`;

}


// =================================
// FINAL PAGE REPLY
// =================================


async function sendFinalMessage() {

    const replyInput = document.getElementById("replyInput");
    const replyStatus = document.getElementById("replyStatus");
    const sendButton = document.getElementById("sendMessageButton");

    const reply = replyInput.value.trim();

    if (!reply) {
        replyStatus.textContent = "Konjam message type pannunga pa 😊";
        return;
    }

    sendButton.disabled = true;
    replyStatus.textContent = "Sending...";

    try {
        await saveBirthdayResponse(
            "final_message",
            reply
        );

        replyStatus.textContent =
            "Thank you for sharing your thoughts! 😊";

        replyInput.value = "";

    } catch (error) {
        replyStatus.textContent =
            "Message save aagala. Please try again.";

    } finally {
        sendButton.disabled = false;
    }
}

window.goToPage = goToPage;
window.nextQuestion = nextQuestion;
window.sendFinalMessage = sendFinalMessage;
