window.onload = function () {
    // HTML 요소 선택
    let stage = document.querySelector("#stage");
    let portrait = document.querySelector("#portrait");
    let image = document.querySelector("#portrait img");
    let message = document.querySelector("#message");
    let result = document.querySelector("#result");
    let quote = document.querySelector("#quote");
    let source = document.querySelector("#source");
    let answerBox = document.querySelector("#answerBox");
    let answer = document.querySelector("#answer");
    let again = document.querySelector("#again");
    let effect = document.querySelector("#effect");
    let hint = document.querySelector("#hint");

    let state = "idle";

    function randomNumber(length) {
        return Math.floor(Math.random() * length);
    }

    // 빛 입자 만들기
    function createParticles() {
        let output = "";

        for (let i = 0; i < 30; i++) {
            output += '<span class="particle"></span>';
        }

        effect.innerHTML = output;
        let particles = document.querySelectorAll(".particle");

        for (let i = 0; i < particles.length; i++) {
            if (i % 2 == 0) {
                particles[i].style.left = randomNumber(23) + 4 + "%";
            } else {
                particles[i].style.left = randomNumber(23) + 73 + "%";
            }

            particles[i].style.top = randomNumber(63) + 12 + "%";
            particles[i].style.animationDelay = -i * 0.12 + "s";
        }
    }

    // 화면 상태 변경
    function changeState(nextState) {
        state = nextState;
        stage.className = state;
        portrait.disabled = state != "idle";

        if (state == "idle") {
            hint.style.display = "block";
        } else {
            hint.style.display = "none";
        }
    }

    // 처음 화면으로 돌아가기
    function reset() {
        changeState("idle");

        result.style.display = "none";
        answerBox.style.display = "none";
        again.style.display = "none";
        again.disabled = true;

        let greetingNumber = randomNumber(greetings.length);

        message.textContent = "“" + greetings[greetingNumber] + "”";
    }

    // 철학자 사진 클릭
    portrait.onclick = function () {
        if (state != "idle") {
            return;
        }

        let quoteNumber = randomNumber(quotes.length);
        let selected = quotes[quoteNumber];

        // 뽑힌 명언 안에 있는 답변 중에서 하나를 고른다.
        let answers = selected[2];
        if (!answers || answers.length == 0) {
            message.textContent = "data.js에서 이 명언의 답변을 확인해 주세요.";
            return;
        }
        let answerNumber = randomNumber(answers.length);

        changeState("loading");
        let loadingNumber = randomNumber(loadingMessages.length);
        message.textContent = loadingMessages[loadingNumber];

        setTimeout(function () {
            changeState("result");
            message.textContent = "";

            quote.textContent = "“" + selected[0] + "”";
            source.textContent = selected[1];
            result.style.display = "block";

            setTimeout(function () {
                answer.textContent = "“" + answers[answerNumber] + "”";
                answerBox.style.display = "block";
            }, 600);

            // 답변이 나타난 다음에 버튼을 보여 준다.
            setTimeout(function () {
                again.style.display = "inline-block";
                again.disabled = false;
            }, 1200);
        }, 2400);
    };

    // 다시 뽑기 버튼 클릭
    again.onclick = function () {
        if (state != "result" || again.disabled) {
            return;
        }

        reset();
        portrait.focus();
    };

    if (image.naturalWidth == 0) {
        message.textContent = "images 폴더의 philosopher.png를 확인해 주세요.";
        return;
    }

    if (typeof quotes == "undefined" || quotes.length == 0 ||
        greetings.length == 0 || loadingMessages.length == 0) {
        message.textContent = "data.js의 문장 목록을 확인해 주세요.";
        return;
    }

    createParticles();
    reset();
};