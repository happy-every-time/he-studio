const more_button = document.querySelector(".more_button");

more_button.addEventListener("click", () => {
    window.open(
        "https://github.com/happy-every-time/he-studio",
        "_blank",
        "noopener,noreferrer",
    );
    return false;
});

async function LoadFromGithub(url, name) {
    const res = await fetch(
        "https://raw.githubusercontent.com/happy-every-time/" +
            url +
            "/main/README.md",
    );
    const md = await res.text();

    const viewer = document.querySelector(name);
    const oldScript = viewer.querySelector('script[type="text/markdown"]');

    const newScript = document.createElement("script");
    newScript.type = "text/markdown";
    newScript.textContent = md;

    viewer.replaceChild(newScript, oldScript);
}

LoadFromGithub("BackPropagation", ".md0");
