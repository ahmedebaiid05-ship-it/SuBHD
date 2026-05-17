// Handle Cards

let MainImage;
let Overlay = document.querySelector(".overlay");
let MainImageClose = document.querySelector(".main-close");
let MainImageDiv;
let CardsContainer = document.querySelector(".cards .container");
let Cards;
let Memories = [
    "First day we met and I was sure that we are not just friends.",
    "Our first date, even though we denied it.",
    "The second time I opened my heart to you and trusted you.",
    "The date was for my birthday, and I received my first gift from you, which was perfume.",
    "The first day we met was after we confessed our feelings, but we had agreed beforehand to go to the gym, so our first meeting after was there.",
    "That day you were indescribably beautiful, and I will never forget how you looked that day.",
    "It might have been a day without anything particularly important, but that day I felt like we had become one.",
    "This is your second birthday since I've known you, and our first birthday together.",
    "It was an ordinary day, but I love this picture.",
    "It was exam day for both of us, and afterwards we sat in McDonald's and you wrote on my hand like that.",
    "That day, I had an exam, and when I finished, I found you waiting for me, and you brought the chocolate with you, and you wrote my paper for me, and it is with me until now.",
    "Last day of thanaweya amma, meو you and my mom spent a lot of time together, and I was so happy because I was spending my last day at school with the two people I love most..",
    "This day we went to the cinema, and when I hugged you there, your lipstick stained my shirt, and it's still at it is till now.",
    "Early in my university days, I was at the university that day and then met you at our favorite spot, and it was one of our best days.",
    "I think it was the first time we smoked shisha together, and that day you took my jacket for a whole week afterward.",
    "On this day we sat together in the second most frequent place we used to sit, we drank two cups of coffee and walked a lot in the streets, and on that day we had our first kiss, where I tricked you into doing it.",
    "That day we had gone out because two years before, on this very day, we had met for the first time, and I had brought you a gift, and we had sat for the first time in that place on the Nile.",
    "Same day but I love this picture.",
    "Same day but we wanted to make that Tik Tok trend.",
    "I am sorry, I know that's alot memories from that day but you insisted on taking this picture and I love it so much.",
    "One of our best days ever where we broke our fast together during Ramadanو and then in Zodiac I made you the first cup oof coffee by myself.",
    "Same day but you was incredibly beautiful in this picture and before we had take this pic I bought you a cute keychain.",
    "That day I took you to the job interview, and afterwards we sat and talked a lot, but what you didn't know was that I was happy for you, but I wasn't happy either because I knew that work would take you away from me a lot.",
    "It was an ordinary day where we met and drank coffee, but you were stunningly beautiful, more natural and beautiful than ever."]
let Dates = [
    "24-Jan-2023",
    "02-Mar-2023",
    "03-April-2023",
    "09-Dec-2023",
    "30-Jan-2024",
    "11-April-2024",
    "04-May-2024",
    "17-May-2024",
    "02-Jul-2024",
    "12-Jul-2024",
    "14-Jul-2024",
    "20-Jul-2024",
    "17-Sep-2024",
    "01-Oct-2024",
    "22-Oct-2024",
    "03-Feb-2025",
    "05-Feb-2025",
    "05-Feb-2025",
    "05-Feb-2025",
    "05-Feb-2025",
    "12-Mar-2025",
    "12-Mar-2025",
    "11-Dec-2025",
    "26-Feb-2026"]
let ArrowLeft = document.querySelector(".left");
let ArrowRight = document.querySelector(".right");
let CurrentIndex = 0;
let timeoutId;
let SoundOn = true;
let Sound = document.querySelector(".sound");
let Song = document.querySelector(".song");
function makingCards () {
    for (let i = 1; i <= 24; i++) {

        let Card;
        let ImageElement;
        let Text;
        let ImageDiv;
        let Date;
        let MainText;
        let Ribbon;

        Card = document.createElement("div");
        Card.classList.add("card");

        Text = document.createElement("p");
        ImageDiv = document.createElement("div");
        Date = document.createElement("p");

        Ribbon = document.createElement("div");
        Ribbon.classList.add("ribbon")
        Ribbon.innerHTML = `<p>To my love🎀</p>`

        ImageDiv.classList.add("image");
        Text.classList.add("text");
        Date.classList.add("date");

        if ( i < 3) {
            ImageElement = document.createElement("video");
            ImageElement.src = `images/${i}.mp4`
            ImageElement.muted = true;
            ImageElement.loop = true;
            ImageElement.autoplay = true;
        } else {
            ImageElement = document.createElement("img");
            ImageElement.src = `images/${i}.JPG`
        }

        Text.innerHTML = `Memory: ${Memories[i - 1]}`;
        Date.innerHTML = `Date: ${Dates[i - 1]}`;
        ImageDiv.append(ImageElement);
        ImageDiv.append(Text);
        ImageDiv.append(Ribbon)
        Card.append(ImageDiv);
        Card.append(Date);

        CardsContainer.append(Card);

    }


    Cards = document.querySelectorAll(".card");

    Cards.forEach((card, index) => {

        let lastTap = 0;

        card.addEventListener("dblclick", () => {
            openCard(card, index);
        });

        card.addEventListener("touchend", () => {
            const now = Date.now();
            const diff = now - lastTap;

                if (diff < 300 && diff > 0) {
                    openCard(card, index);
                }

                lastTap = now;
            });

    });


}

makingCards();

document.addEventListener("click", () => {
    if (Song.paused) {
        Song.play();
        Sound.innerHTML = "🔊";
        SoundOn = true;
    }
}, { once: true });

function openCard(card, index) {

    let MainMedia;
    let FullImg;
    let media;
    let Text;

    CurrentIndex = index;

    Overlay.classList.add("dim");
    MainImageClose.classList.add("dim");

    Text = document.createElement("p");

    MainImageDiv = document.createElement("div");
    media = card.querySelector("img, video");

    FullImg = String(media.src).slice(0,-4) + "a" +  String(media.src).slice(-4, )

    MainImageDiv.classList.add("main-image");

    if (media.tagName === "IMG") {
        MainMedia = document.createElement("img");
        MainMedia.src = FullImg;
    } 
    else if (media.tagName === "VIDEO") {
        MainMedia = document.createElement("video");
        MainMedia.src = FullImg;
        MainMedia.muted = true;
        MainMedia.autoplay = true;
        MainMedia.loop = true;
        MainMedia.controls = true;
    }

    Text.innerHTML = `Memory: ${Memories[index]}`;

    MainMedia.classList.add("main-img");

    MainImageDiv.append(MainMedia);
    MainImageDiv.append(Text);
    document.body.append(MainImageDiv);
}

MainImageClose.addEventListener("click", () => {
    MainImageClose.classList.remove("dim");
    Overlay.classList.remove("dim");
    MainImageDiv.remove();
    ArrowLeft.classList.remove("active");
    ArrowRight.classList.remove("active")
})

document.addEventListener("click", () => {

    if ( document.querySelector(".main-image")) {
        MainText = document.querySelector(".main-image p");
        MainText.classList.toggle("active");
        ArrowLeft.classList.add("active");
        ArrowRight.classList.add("active");
    }

    clearTimeout(timeoutId);

    // start a new one
    timeoutId = setTimeout(() => {
        ArrowLeft.classList.remove("active");
        ArrowRight.classList.remove("active");
    }, 5000);

})

ArrowLeft.addEventListener("click", () => {
    if ( CurrentIndex > 0) {
        MainImageDiv.remove();
        openCard(Cards[CurrentIndex - 1], CurrentIndex - 1)
    }
})

ArrowRight.addEventListener("click", () => {
    if ( CurrentIndex < 23) {
        MainImageDiv.remove();
        openCard(Cards[CurrentIndex + 1], CurrentIndex + 1)
    }
})


window.addEventListener("load", () => {

    const container = document.getElementById("fireworks");

    const fireworks = new Fireworks.default(container, {
        speed: 2,
        acceleration: 1.05,
        friction: 0.97,
        gravity: 1.5,
        particles: 50,
        trace: 3
    });

    fireworks.start();

    // stop after 5 seconds (optional)
    setTimeout(() => {
        fireworks.stop();
    }, 5000);
});

Song.play();

Sound.addEventListener("click", () => {
    if (SoundOn) {
        Sound.innerHTML = "🔇";
        SoundOn = false;
        Song.pause();
    } else {
        Sound.innerHTML = "🔊";
        SoundOn = true;
        Song.play();
    }
})