const musics_div = document.querySelector(".musics");

async function GetmusicsList() {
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
        let music = [];
        musics_div.innerHTML = "";
        for (let i = 0; i < musics.length; i++) {
            musics_div.innerHTML +=
                `\
<div id="music-item">
    <p id="music-name">` +
                musics[i] +
                `</p>
</div>`;
            music.push(musics[i].split(" "));
        }
    } catch (error) {
        console.error(error.message);
    }
}

GetmusicsList();
