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
        projects_div.innerHTML = "";
        for (let i = 0; i < projects.length; i++) {
            projects_div.innerHTML +=
                `\
<div id="project-item">
    <p id="project-name">` +
                projects[i].split(" ")[1] +
                `</p>
    <p id="information">` +
                projects[i].split(" ")[2] +
                `</p>
    <a href="https://github.com/happy-every-time/` +
                projects[i].split(" ")[0] +
                `"target="_blank">Github</a>
</div>`;
        }
    } catch (error) {
        console.error(error.message);
    }
}

GetProjectsList();
