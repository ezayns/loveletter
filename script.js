
    function createHearts() {
        const container = document.getElementById('hearts-container');
        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('div');
            heart.classList.add('heart');

            const left = Math.random() * 100;
            const top = Math.random() * 100;
            const size = Math.random() * 15 + 10;
            const duration = Math.random() * 10 + 5;
            const delay = Math.random() * 5;

            heart.style.left = `${left}vw`;
            heart.style.top = `${top}vh`;
            heart.style.width = `${size}px`;
            heart.style.height = `${size}px`;
            heart.style.animationDuration = `${duration}s`;
            heart.style.animationDelay = `${delay}s`;

            container.appendChild(heart);
        }
    }

    const letters = {
        1: {
            title: "The Night Before",
            content: `My Dearest Justina,

tToday we write our exams. Yes we!! But this is for you my love. I though of you and just like you i thought i could come up with something really pretty. Motivating And just to give you a push. Everything you do to me and are to me bae. Firstly I love you
And secondly. Dont Give up babe, dont doubt yourself. You're a QUEEN my queen and i want you to know that you got this and you can do it. Dont fear babe. Remember you're smart, amazing , attractive and for me I am already proud of you and im sure we all will when you win. So keep the faith My loVe

You’ve already made me proud.`,
            signature: "All my love and unwavering belief,\nYour Zayn"
        },
        2: {
            title: "For Morning Strength",
            content: `Good morning, my beautiful Justina.

Today is your day to shine. Take a deep breath and feel the strength you’ve built through your hard work. Look in the mirror and see what I see: a brilliant, courageous woman capable of conquering anything.

Walk into your exam with confidence. You’ve prepared, you’re ready, and you are more powerful than any doubt that tries to shake you.

Go be amazing, my love.`,
            signature: "Forever your biggest fan,\nZayn"
        },
        3: {
            title: "The Mid-Way Boost",
            content: `My Justina,

You’re halfway through, and I want you to pause and feel proud of yourself. The determination, focus, and resilience you’re showing amaze me. You are handling this journey like the incredible woman you are.

If you feel tired, remember this: you are stronger than you think, and I believe in you completely. I’m with you in spirit, holding your hand and cheering you on.

Keep going, beautiful. You’re doing so well.`,
            signature: "With all my heart,\nZayn"
        },
        4: {
            title: "The Final Push",
            content: `To my incredible Justina,

This is the final stretch, and you’ve come so far. You’ve handled every challenge with grace and strength, and now you’re right at the finish line.

Walk into this last exam with confidence and ease. Not with pressure, but with pride. You are brilliant, prepared, and so much more than any test could measure.

I’ll be waiting with the biggest hug, proud of you no matter what.`,
            signature: "Yours, always and completely,\nZayn"
        }
    };

    const closingMessages = [
        "You Are Beautiful My Queen",
        "Hugs and Kisses Babe",
        "You've Got This My Love",
        "I'm So Proud Of You",
        "You Shine Brighter Than Stars",
        "My Heart Is Always With You"
    ];

    const closingTexts = [
        "Remember how amazing you are. I love you more than words can say.",
        "Sending you all my love and strength. You're incredible.",
        "Your strength and beauty amaze me every single day.",
        "I believe in you with all my heart. Always and forever.",
        "You are capable of amazing things. Never forget that.",
        "No matter what, I'm here for you. Always."
    ];

    const dayCards = document.querySelectorAll('.day-card');
    const letterContainer = document.getElementById('letterContainer');
    const letterContent = document.getElementById('letterContent');
    const letterSignature = document.getElementById('letterSignature');
    const closeBtn = document.getElementById('closeBtn');
    const closingMessage = document.getElementById('closingMessage');
    const closingTitle = document.getElementById('closingTitle');
    const closingText = document.getElementById('closingText');

    createHearts();

    dayCards.forEach(card => {
        card.addEventListener('click', function() {
            const day = this.getAttribute('data-day');
            openLetter(day);
        });
    });

    function openLetter(day) {
        const letter = letters[day];

        document.getElementById('letterScroll').scrollTop = 0;

        letterContent.innerHTML = '';
        letterSignature.innerHTML = '';

        letterContainer.style.display = 'block';
        closingMessage.style.display = 'none';

        typeWriter(letter.content, letterContent, function() {
            typeWriter(letter.signature, letterSignature, null, 100);
        });

        setTimeout(() => {
            letterContainer.classList.add('letter-open');
        }, 300);
    }

    function typeWriter(text, element, callback, speed = 30) {
        let i = 0;
        element.innerHTML = '';

        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else if (callback) {
                callback();
            }
        }
        type();
    }

    closeBtn.addEventListener('click', function() {
        letterContainer.classList.remove('letter-open');

        setTimeout(() => {
            letterContainer.style.display = 'none';

            const randomIndex = Math.floor(Math.random() * closingMessages.length);
            closingTitle.textContent = closingMessages[randomIndex];
            closingText.textContent = closingTexts[randomIndex];
            closingMessage.style.display = 'block';
        }, 800);
    });

    dayCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
        card.style.animation = 'fadeInUp 0.8s ease forwards';
    });

    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
