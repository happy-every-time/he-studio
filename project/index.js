const more_button = document.querySelector(".more_button");

more_button.addEventListener("click", () => {
    window.open(
        "https://github.com/happy-every-time/he-studio",
        "_blank",
        "noopener,noreferrer",
    );
    return false;
});

const projects_div = document.querySelector(".projects");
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

async function GetProjectsList() {
    url =
        "https://raw.githubusercontent.com/happy-every-time/he-studio/main/project/projects.txt";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.text();

        let projects = result;
        projects = projects.split("\n");
        let SOURCES = [];
        let project = [];
        projects_div.innerHTML = "";
        for (let i = 0; i < projects.length; i++) {
            SOURCES.push({
                el: ".md-" + i,
                url:
                    "https://raw.githubusercontent.com/happy-every-time/" +
                    projects[i].split(" ")[0] +
                    "/main/README.md",
            });
            projects_div.innerHTML +=
                `\
<hr />
<div id="project">
    <p id="project_name">` +
                projects[i].split(" ")[1] +
                `</p>
    <p id="information">` +
                projects[i].split(" ")[2] +
                `</p>
    <a href="https://github.com/happy-every-time/` +
                projects[i].split(" ")[0] +
                `"target="_blank">Github</a>
    <details>
        <summary>README.md</summary>
        <section class="md-` +
                String(i) +
                `" id="README">
            Loading from github
        </section>
    </details>
</div>`;
            project.push(projects[i].split(" "));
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

GetProjectsList();
