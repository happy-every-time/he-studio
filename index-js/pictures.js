const pictures_div = document.querySelector(".pictures");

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
        let picture = [];
        pictures_div.innerHTML = "";
        for (let i = 0; i < pictures.length; i++) {
            pictures_div.innerHTML +=
                `\
<div id="picture-tiem">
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
    <img src="https://raw.githubusercontent.com/happy-every-time/he-studio-external-files/main/` +
                pictures[i].split(" ")[0] +
                `/4K.png" width="40%" height="40%" />
</div>`;
            picture.push(pictures[i].split(" "));
        }
    } catch (error) {
        console.error(error.message);
    }
}

GetPicturesList();
