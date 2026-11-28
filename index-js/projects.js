const projects_div = document.querySelector(".projects");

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
<div id="project">
    <p id="project_name">` +
                projects[i].split(" ")[1] +
                `</p>
    <p id="information">` +
                projects[i].split(" ")[2] +
                `</p>
    <a href="https://github.com/happy-every-time/` +
                projects[i].split(" ")[0] +
                `">Github</a>
</div>`;
            project.push(projects[i].split(" "));
        }

        loadAll(SOURCES);
    } catch (error) {
        console.error(error.message);
    }
}

GetProjectsList();
