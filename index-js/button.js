const top_button = document.querySelector(".top_button");
const picture_button = document.querySelector(".picture_button");
const video_button = document.querySelector(".video_button");
const music_button = document.querySelector(".music_button");
const more_button = document.querySelector(".music_button");

const top_ = document.querySelector(".top");
const picture = document.querySelector(".picture");
const video = document.querySelector(".video");
const music = document.querySelector(".music");

top_button.addEventListener("click", () => {
    top_.scrollIntoView({ behavior: "smooth", block: "start" });
});

picture_button.addEventListener("click", () => {
    picture.scrollIntoView({ behavior: "smooth", block: "start" });
});

video_button.addEventListener("click", () => {
    video.scrollIntoView({ behavior: "smooth", block: "start" });
});

music_button.addEventListener("click", () => {
    music.scrollIntoView({ behavior: "smooth", block: "start" });
});

more_button.addEventListener("click", () => {
    window.open(
        "https://github.com/happy-every-time/he-studio",
        "_blank",
        "noopener,noreferrer",
    );
    return false;
});
