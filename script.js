let sira = 0;

let muzikBasladi = false;

let sahneler = [

    "sahne1.png",
    "sahne2.png",
    "sahne3.png"

];

document.getElementById("kugu").onclick = ilerle;

function ilerle(){

    if(!muzikBasladi){

        document.getElementById("muzik").play();

        muzikBasladi = true;
    }

    if(sira == 1){

        document.getElementById("miyav").play();

    }

    let kugu = document.getElementById("kugu");

    kugu.classList.add("suzul");

    let kalpler = setInterval(() => {

        let kalp = document.createElement("div");

        kalp.className = "kalp";

        kalp.innerHTML = "💗";

        kalp.style.left =
            (kugu.offsetLeft + 20) + "px";

        kalp.style.top =
            (kugu.offsetTop + 20) + "px";

        document.getElementById("oyun")
            .appendChild(kalp);

        setTimeout(() => {
            kalp.remove();
        },1500);

    },180);

    setTimeout(() => {

        clearInterval(kalpler);

        sira++;

        if(sira < sahneler.length){

            document.getElementById("sahne").src =
            sahneler[sira];
        }

        kugu.classList.remove("suzul");

        kugu.style.opacity = "1";

    },1800);
}