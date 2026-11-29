const more_button = document.querySelector(".more_button");

more_button.addEventListener("click", () => {
    window.open(
        "https://github.com/happy-every-time/he-studio",
        "_blank",
        "noopener,noreferrer",
    );
    return false;
});

const musics_div = document.querySelector(".musicss");
const mdIt = window.markdownit({
    html: false,
    linkify: true,
    breaks: true,
    highlight(str, lang) {
        if (lang && window.hljs && hljs.getLanguage(lang)) {
            try {
                return (
                    '<pre class="hljs"><code>' +
                    hljs.highlight(str, {
                        language: lang,
                        ignoreIllegals: true,
                    }).value +
                    "</code></pre>"
                );
            } catch (_) {}
        }
        return (
            '<pre class="hljs"><code>' +
            mdIt.utils.escapeHtml(str) +
            "</code></pre>"
        );
    },
});

async function GetmusicssList() {
    url =
        "https://raw.githubusercontent.com/happy-every-time/he-studio/main/music/musics.txt";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.text();

        let musics = result;
        musics = musics.split("\n");
        let SOURCES = [];
        let music = [];
        musics_div.innerHTML = "";
        for (let i = 0; i < musics.length; i++) {
            SOURCES.push({
                el: ".md-" + i,
                url:
                    "https://raw.githubusercontent.com/happy-every-time/he-studio-external-files/main/" +
                    musics[i] +
                    "/main/README.md",
            });
            musics_div.innerHTML +=
                `\
<div id="picture">
    <p id="picture-name">` +
                musics[i] +
                `</p>
    <a href="https://raw.githubusercontent.com/happy-every-time/he-studio-external-files/main/` +
                musics[i].split(" ")[0] +
                `/music.mp3" download>Music</a>
    <br />
    <details open>
        <summary>README.md</summary>
        <section class="md-` +
                String(i) +
                `" id="README">
            Loading from github
        </section>
    </details>
</div>`;
            music.push(musics[i].split(" "));
        }

        loadAll(SOURCES);
    } catch (error) {
        console.error(error.message);
    }
}

async function load({ el, url }) {
    const app = document.querySelector(el);
    if (!app) {
        console.error("容器不存在:", el);
        return;
    }
    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("HTTP " + res.status);
        const text = await res.text();
        app.innerHTML = DOMPurify.sanitize(mdIt.render(text));
    } catch (err) {
        app.innerHTML = `<div class="err">加载失败：${err.message}<br>${url}</div>`;
        console.error("[loadOne]", url, err);
    }
}

async function loadAll(SOURCES) {
    await Promise.allSettled(SOURCES.map(load));
}

GetmusicssList();
