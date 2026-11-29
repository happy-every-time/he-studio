const top_button = document.querySelector(".top_button");
const picture_button = document.querySelector(".picture_button");
const video_button = document.querySelector(".video_button");
const music_button = document.querySelector(".music_button");
const more_button = document.querySelector(".more_button");
const project_button = document.querySelector(".project_button");

const head = document.querySelector(".head");
const body = document.querySelector(".top");
const picture = document.querySelector(".picture");
const video = document.querySelector(".video");
const music = document.querySelector(".music");
const project = document.querySelector(".project");

function setActive() {
    top_button.id = "left_button";
    picture_button.id = "left_button";
    video_button.id = "left_button";
    music_button.id = "left_button";
    project_button.id = "left_button";
}

top_button.addEventListener("click", () => {
    body.scrollIntoView({ behavior: "smooth", block: "start" });
    head.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive();
    top_button.id = "left_button_active";
});

picture_button.addEventListener("click", () => {
    picture.scrollIntoView({ behavior: "smooth", block: "start" });
    head.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive();
    picture_button.id = "left_button_active";
});

video_button.addEventListener("click", () => {
    video.scrollIntoView({ behavior: "smooth", block: "start" });
    head.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive();
    video_button.id = "left_button_active";
});

music_button.addEventListener("click", () => {
    music.scrollIntoView({ behavior: "smooth", block: "start" });
    head.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive();
    music_button.id = "left_button_active";
});

project_button.addEventListener("click", () => {
    project.scrollIntoView({ behavior: "smooth", block: "start" });
    head.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive();
    project_button.id = "left_button_active";
});

more_button.addEventListener("click", () => {
    window.open(
        "https://github.com/happy-every-time/he-studio",
        "_blank",
        "noopener,noreferrer",
    );
    return false;
});
