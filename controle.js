
let a1 = document.getElementsByClassName("a1");
for (let i = 0; i < a1.length; i++) {
    a1[i].addEventListener("click", webblurof);
}

window.addEventListener("load", function () {
    if (document.getElementById("b1")) {
        dateTime();
    }
    if (document.getElementById("b2")) {
        ms();
    }
});
if (document.getElementById("pass2")) {
    document.getElementById("pass2").addEventListener("keyup", verfiPass);
}
if (document.getElementById("signUp") && document.getElementById("signIn")) {
    document.getElementById("signUp").addEventListener("click", webblur);
    document.getElementById("signIn").addEventListener("click", webblur);
}
if (document.getElementById("bmap")) {
    for (let i = 1; i < 7; i++) {
        const c = document.getElementById("c" + i);
        if (c) {
            c.addEventListener("mouseout", aff2);
            c.addEventListener("mouseenter", function () {
                affData("c" + i);
            });
        }
    }
}
if (document.getElementById("bgame")) {
    for (let i = 1; i < 5; i++) {
        const c = document.getElementById("op" + i);
        if (c) {
            c.addEventListener("click", function () {
                sendChioce("op" + i);
            });
            c.addEventListener("mouseenter", function () {
                changeColor("rgb(0, 0, 92)", "op" + i);
            });
            c.addEventListener("mouseout", function () {
                changeColor("aqua", "op" + i);
            });
        }
    }
}
if (document.getElementById("bgal")) {

    if (document.getElementById("woninfo")) {
        document.getElementById("woninfo").addEventListener("click", affichdet);
    }
    if (document.getElementById("av")) {
        document.getElementById("av").addEventListener("click", function () {
            changeImage(-1);
        });
    }
    if (document.getElementById("ap")) {
        document.getElementById("ap").addEventListener("click", () => changeImage(1));
    }
    for (let i = 0; i < 7; i++) {
        const c = document.getElementById("m" + i);
        if (c) {
            c.addEventListener("click", function () {
                wondrespass("m" + i);
            });

        }
    }
}
function dateTime(params) {

    let timeupdate = () => {
        let d = new Date();
        let ch = String(d);
        document.getElementById("dt").innerHTML = ch.substring(0, ch.indexOf("GMT"));
    };
    timeupdate();
    setInterval(timeupdate, 1000);



}

function ms() {
    document.getElementById("music").play();

}

function affData(id) {

    let ch = document.getElementById(id).alt;
    let name = ch.substring(0, ch.indexOf("#"));
    ch = ch.substring(ch.indexOf("#") + 1);
    let sur = ch.substring(0, ch.indexOf("#"));
    ch = ch.substring(ch.indexOf("#") + 1);
    let nb = ch.substring(0, ch.indexOf("#"));
    ch = ch.substring(ch.indexOf("#") + 1);
    let nbp = ch.substring(0, ch.indexOf("#"));
    console.log(ch, sur, nb, nbp);
    document.getElementById("aff").innerHTML = `
        <span>NAME:</span> ${name}<br>
        <span>SURFACE:</span> ${sur}<br>
        <span>COUNTRIES:</span> ${nb}<br>
        <span>POPULATION:</span> ${nbp}`
}

function aff2() {
    document.getElementById("aff").innerHTML = "";
}
const countries = [
    {
        country: "tunisia",
        choix: ["tunisia", "brazil", "france", "spain"],
        img: "image/flag-png-medium.png"
    },
    {
        country: "russia",
        choix: ["brazil", "france", "spain", "russia"],
        img: "image/flag-png-large.png"
    },
    {
        country: "france",
        choix: ["tunisia", "france", "brazil", "spain"],
        img: "image/flag-png-medium (1).png"
    },
    {
        country: "algeria",
        choix: ["italy", "spain", "algeria", "canada"],
        img: "image/flag-png-medium (2).png"
    },
    {
        country: "germany",
        choix: ["italy", "spain", "germany", "canada"],
        img: "image/flag-png-medium (3).png"
    },
    {
        country: "italy",
        choix: ["italy", "russia", "brazil", "france"],
        img: "image/flag-png-medium (4).png"
    },
    {
        country: "spain",
        choix: ["spain", "canada", "egypt", "russia"],
        img: "image/flag-png-medium (5).png"
    },
    {
        country: "canada",
        choix: ["canada", "spain", "brazil", "egypt"],
        img: "image/flag-png-medium (6).png"
    },
    {
        country: "egypt",
        choix: ["canada", "italy", "egypt", "spain"],
        img: "image/flag-png-medium (7).png"
    },
    {
        country: "brazil",
        choix: ["brazil", "tunisia", "egypt", "france"],
        img: "image/flag-png-medium (8).png"
    }
];
function start() {
    round = 0;
    score = 0;
    game();
}
function game() {
    if (round == 10) {
        document.getElementById("game").style.display = "none";
        document.getElementById("res").style.display = "block";
        document.getElementById("divres").style.display = "block";

        document.getElementById("res").value =
            "Game over! your score is " + score + " out of 10";

        return;
    }

    for (let j = 0; j < 4; j++) {
        document.getElementById("op" + (j + 1)).innerHTML =
            countries[round].choix[j];
    }

    document.getElementById("im").src = countries[round].img;
}
function sendChioce(id) {
    if (round >= 10) {
        return;
    }
    const c1 = document.getElementById(id).innerHTML.toLowerCase();
    const c2 = countries[round].country.toLowerCase();
    if (c1 == c2) {
        score++;
        document.getElementById(id).style.backgroundColor = "green";
    } else {
        document.getElementById(id).style.backgroundColor = "red";
    }
    round++;
    setTimeout(() => {
        game();
        document.getElementById(id).style.backgroundColor = "aqua";
    }, 150);
}
function webblur() {
    document.getElementById("bg1").style.filter = "blur(10px)";
}
function webblurof() {
    document.getElementById("bg1").style.filter = "blur(0px)";
    document.getElementById("b1").style.filter = "blur(10px)";
    document.getElementById("b1").style.transform = "scale(0.98)";
    setTimeout(() => {
        document.getElementById("b1").style.filter = "blur(5px)";
        document.getElementById("b1").style.transform = "scale(1.01)";
    }, 150);
    setTimeout(() => {
        document.getElementById("b1").style.filter = "blur(0px)";
        document.getElementById("b1").style.transform = "scale(1)";
    }, 300);

}
function verfiPass() {
    const pass1 = document.getElementById("pass1");
    const pass2 = document.getElementById("pass2");
    if (pass2.value != pass1.value) {
        pass2.style.background = "red";
    } else {
        pass2.style.background = "white";
    }
}
function changeColor(ch, id) {
    document.getElementById(id).style.background = ch;
}
const imgs2 = ["image/gallery/giza.svg",
    "image/gallery/christ-redeemer.svg",
    "image/gallery/colosseum.svg",
    "image/gallery/machu-picchu.svg",
    "image/gallery/petra.svg",
    "image/gallery/taj-mahal.svg",
    "image/gallery/great-wall.svg"];
const changewon = [
    "Giza Pyramid#Egypt#c. 2560 BC#Royal tomb",
    "Christ the Redeemer#Brazil#1931#Art Deco statue",
    "Colosseum#Italy#c. 80 AD#Amphitheatre",
    "Machu Picchu#Peru#c. 1450#Incan citadel",
    "Petra#Jordan#c. 312 BC#Historical city",
    "Taj Mahal#India#1643#Mausoleum",
    "Great Wall of China#China#c. 7th Century BC#Fortifications"
];
function wondrespass(id) {

    let x = parseInt(id[1]);
    let ch = changewon[x];
    let name = ch.substring(0, ch.indexOf("#"));
    ch = ch.substring(ch.indexOf("#") + 1);
    let coun = ch.substring(0, ch.indexOf("#"));
    ch = ch.substring(ch.indexOf("#") + 1);
    document.getElementById("affimg").style.backgroundImage = `url('${imgs2[x]}')`;
    document.getElementById("nb").innerHTML = String(x + 1) + "/7";
    document.getElementById("woncname").innerHTML = coun;
    document.getElementById("wonname").innerHTML = name;
    document.getElementById("infoo").innerHTML = `
        <span class="na">NAME:</span> ${name}<br>
        <span class="na">COUNTRY:</span> ${coun}<br>
        <span class="na">DATE:</span> ${ch.substring(0, ch.indexOf("#"))}<br>
        <span class="na">DESCRIPTION:</span> ${ch.substring(ch.indexOf("#") + 1)}
    `;

}
function affichdet() {
    let y = parseInt(document.getElementById("nb").innerHTML[0]) - 1;
    document.getElementById("infoo").style.display = "block";
    document.getElementById("affimg").style.background = "rgba(0, 210, 255, 0.3)";
    setTimeout(() => {
        document.getElementById("infoo").style.display = "none";
        document.getElementById("affimg").style.background = "none";
        wondrespass("m" + y);
    }, 1000);
}
function changeImage(x) {
    let y = parseInt(document.getElementById("nb").innerHTML[0]) - 1;
    wondrespass("m" + (x + y + imgs2.length) % imgs2.length);
    setInterval(wondrespass("m" + (x + y + imgs2.length) % imgs2.length), 5000);
}
const update = () => {
    let y = parseInt(document.getElementById("nb").innerHTML[0]) - 1;
    wondrespass("m" + (y + 1 + imgs2.length) % imgs2.length)
}
if (document.getElementById("bgal")) {
    setInterval(update, 5000);
}
