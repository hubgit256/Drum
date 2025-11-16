let images = document.querySelectorAll(".inst img");

// CLICK
for (let i = 0; i < images.length; i++) {
    images[i].addEventListener("click", function () {
        playSound(this.id);
        animate(this.id);
    });
}

// KEYBOARD
document.addEventListener("keydown", function (event) {
    let key = event.key.toLowerCase();
    playSound(key);
    animate(key);
});

// PLAY SOUND
function playSound(key) {
    switch (key) {
        case "crash":
        case "w":
            let c = document.getElementById("cra");
            c.currentTime = 0;
            c.play();
            break;

        case "tom1":
        case "a":
            let t1 = document.getElementById("to1");
            t1.currentTime = 0;
            t1.play();
            break;

        case "kick":
        case "s":
            let k = document.getElementById("ki");
            k.currentTime = 0;
            k.play();
            break;

        case "snare":
        case "d":
            let sn = document.getElementById("sn");
            sn.currentTime = 0;
            sn.play();
            break;

        case "tom2":
        case "j":
            let t2 = document.getElementById("to2");
            t2.currentTime = 0;
            t2.play();
            break;

        case "tom3":
        case "k":
            let t3 = document.getElementById("to3");
            t3.currentTime = 0;
            t3.play();
            break;

        case "tom4":
        case "l":
            let t4 = document.getElementById("to4");
            t4.currentTime = 0;
            t4.play();
            break;
    }
}

// ANIMATION
function animate(id) {
    let img = document.getElementById(id);
    if (img) {
        img.classList.add("active");
        setTimeout(() => {
            img.classList.remove("active");
        }, 150);
    }
}
