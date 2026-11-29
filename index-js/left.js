const scroller = document.querySelector(".main");
const sections = [
    ...document.querySelectorAll(".picture, .video, .music, .project"),
];
const buttons = [
    ...document.querySelectorAll(
        ".picture_button, .video_button, .music_button, .project_button",
    ),
];

let visible = new Set();
//let activeId = null;

function setActive(c) {
    //if (id === activeId) return;
    //activeId = id;
    console.log("." + String(c).id);
    if (c in ["picture", "video", "music", "project"]) {
        document.querySelector("." + String(c)).id = "left_button_active";
    }
}

function atBottom() {
    return (
        scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4
    );
}

const observer = new IntersectionObserver(
    (entries) => {
        console.log(entries);
        for (const e of entries) {
            if (e.isIntersecting) {
                visible.add(e.target.class);
            } else {
                visible.delete(e.target.class);
            }
        }

        if (atBottom()) {
            setActive(sections[sections.length - 1].class);
            return;
        }

        const current = sections.find((s) => visible.has(s.class));
        if (current) setActive(current.class);
    },
    {
        root: scroller,
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0,
    },
);

sections.forEach((s) => observer.observe(s));
