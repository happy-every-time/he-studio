const more_button = document.querySelector(".more_button");
const pictures_div = document.querySelector(".pictures");

more_button.addEventListener("click", () => {
    window.open(
        "https://github.com/happy-every-time/he-studio",
        "_blank",
        "noopener,noreferrer",
    );
    return false;
});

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

async function GetPicturesList() {
    url =
        "https://raw.githubusercontent.com/happy-every-time/he-studio/main/picture/picture.txt";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.text();

        let pictures = result;
        pictures = pictures.split("\n");
        let SOURCES = [];
        let picture = [];
        pictures_div.innerHTML = "";
        for (let i = 0; i < pictures.length; i++) {
            SOURCES.push({
                el: ".md-" + i,
                url:
                    "https://raw.githubusercontent.com/happy-every-time/he-studio-external-files/main/" +
                    pictures[i].split(" ")[0] +
                    "/README.md",
            });
            pictures_div.innerHTML +=
                `\
<hr />
<div id="picture">
    <p id="picture-name">` +
                pictures[i].split(" ")[1] +
                `</p>
    <p id="information">` +
                pictures[i].split(" ")[2] +
                `</p>
    <a href="https://raw.githubusercontent.com/happy-every-time/he-studio-external-files/main/` +
                pictures[i].split(" ")[0] +
                `/` +
                pictures[i].split(" ")[3] +
                `" download>` +
                pictures[i].split(" ")[3] +
                `</a>
    <br />
    <a href="https://github.com/happy-every-time/he-studio-external-files/main/` +
                pictures[i].split(" ")[0] +
                `" target="_blank">Github</a>
    <br />
    <img src="https://raw.githubusercontent.com/happy-every-time/he-studio-external-files/main/` +
                pictures[i].split(" ")[0] +
                `/1080P.png" width="40%" height="40%" />
    <details open>
        <summary>README.md</summary>
        <section class="md-` +
                String(i) +
                `" id="README">
            Loading from github
        </section>
    </details>
    <details open>
        <summary>Download</summary>
        <section>
            <a href="https://raw.githubusercontent.com/happy-every-time/he-studio-external-files/main/` +
                pictures[i].split(" ")[0] +
                `/4K.png" download>4K</a>
            <a href="https://raw.githubusercontent.com/happy-every-time/he-studio-external-files/main/` +
                pictures[i].split(" ")[0] +
                `/2K.png" download>2K</a>
            <a href="https://raw.githubusercontent.com/happy-every-time/he-studio-external-files/main/` +
                pictures[i].split(" ")[0] +
                `/1080P.png" download>1080P</a>
        </section>
    </details>
</div>`;
            picture.push(pictures[i].split(" "));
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

GetPicturesList();
