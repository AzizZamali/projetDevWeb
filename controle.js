function dateTime(params) {
    
    let timeupdate =()=>{
        let d = new Date();
        let ch = String(d);
        document.getElementById("dt").innerHTML = ch.substring(0, ch.indexOf("GMT") );
    };
    timeupdate();
    setInterval(timeupdate,1000);
    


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
    "tunisia","russia","france","algeria","germany","italy","spain","canada","egypt","brazil"
];
const chiox = [
    "tunisia","brazil","france","spain",
    "brazil","france","spain","russia",
    "tunisia","france","brazil","spain",
    "italy","spain","algeria","canada",
    "italy","spain","germany","canada",
    "italy","russia","brazil","france",
    "spain","canada","egypt","russia",
    "canada","spain","brazil","egypt",
    "canada","italy","egypt","spain",
    "brazil","tunisia","egypt","france",
];
const imgs=["image/flag-png-medium.png",
    "image/flag-png-large.png",
    "image/flag-png-medium (1).png",
    "image/flag-png-medium (2).png",
    "image/flag-png-medium (3).png",
    "image/flag-png-medium (4).png",
    "image/flag-png-medium (5).png",
    "image/flag-png-medium (6).png",
    "image/flag-png-medium (7).png",
    "image/flag-png-medium (8).png"
];
function start() {
    round=0;
    score=0;
    game();
}
function game(){
        if(round==10){
            document.getElementById("game").style.display="none";
            document.getElementById("res").style.display="block";
            document.getElementById("divres").style.display="block";
            document.getElementById("res").value="Game over! your score is "+score+" out of 10";
        }
        
        
       
        for(let j=0;j<4;j++){
            document.getElementById("op"+String(j+1)).innerHTML=chiox[j+round*4];
        }
        document.getElementById("im").src=imgs[round];
        
        
}
function sendChioce(id){
    if (round >= 10){
        return ;
    }

    const c1=document.getElementById(id).innerHTML.toLowerCase();
    const c2 = countries[round].toLowerCase();

    if (c1==c2){
        score++;
        document.getElementById(id).style.backgroundColor="green";

    } else {
        document.getElementById(id).style.backgroundColor="red";
    }
    round++;
    setTimeout(() => {
        game();
        document.getElementById(id).style.background="aqua";
    }, 150);
}
function webblur(){
    document.getElementById("bg1").style.filter="blur(10px)";
}
function webblurof(){
    document.getElementById("bg1").style.filter="blur(0px)";
}
function verfiPass(){
    const pass1=document.getElementById("pass1");
    const pass2=document.getElementById("pass2");
    if(pass2.value!=pass1.value){
        pass2.style.background="red";
    }else{
        pass2.style.background="white";
    }
}
function changeColor(ch,id){
    document.getElementById(id).style.background=ch;
}