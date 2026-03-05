function startMagic() {

    // Music start
    const music = document.getElementById('bday-music');
    music.play().catch(e => console.log("Autoplay blocked"));

    // Show content
    document.getElementById('initial').style.display = 'none';
    document.getElementById('main-content').style.display = 'block';

    // Confetti blast
    setInterval(() => {

        confetti({
            particleCount: 6,
            angle: 60,
            spread: 60,
            origin: { x: 0 },
            colors: ['#ff007f', '#38bdf8', '#7ee787']
        });

        confetti({
            particleCount: 6,
            angle: 120,
            spread: 60,
            origin: { x: 1 },
            colors: ['#ff007f', '#38bdf8', '#7ee787']
        });

    }, 180);

    // Balloons
    setInterval(createBalloon, 500);

    // Sparkles
    setInterval(createSparkle, 200);

    // Candle flame
    setTimeout(() => {

        const flame = document.getElementById('flame');

        if (flame) {
            flame.style.opacity = '1';
            flame.classList.add('burn');
        }

    }, 1000);

    // Image slider
    let images = document.querySelectorAll('.slider img');

    let index = 0;

    setInterval(() => {

        images[index].classList.remove('active');

        index = (index + 1) % images.length;

        images[index].classList.add('active');

    }, 3000);

}



setTimeout(()=>{

// candle blow
const flame = document.getElementById("flame");
flame.style.opacity="0";

const smoke = document.createElement("div");
smoke.className="smoke";

document.querySelector(".candle").appendChild(smoke);

},4000);


setTimeout(()=>{

const knife = document.getElementById("knife");

knife.style.right="40px";
knife.style.transform="rotate(10deg)";

},5000);

function createBalloon() {

    const container = document.getElementById('balloons');

    const balloon = document.createElement('div');

    const colors = [
        '#ff007f',
        '#38bdf8',
        '#7ee787',
        '#ffcc00',
        '#f472b6'
    ];

    balloon.className = 'balloon';

    balloon.style.left = Math.random() * 100 + 'vw';

    balloon.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];

    const duration = Math.random() * 3 + 5;

    balloon.style.animationDuration = duration + 's';

    container.appendChild(balloon);

    setTimeout(() => {

        balloon.remove();

    }, duration * 1000);

}


function createSparkle() {

    const container = document.getElementById('sparkles');

    const sparkle = document.createElement('div');

    sparkle.className = 'sparkle';

    sparkle.style.left = Math.random() * 100 + 'vw';
    sparkle.style.top = Math.random() * 100 + 'vh';

    container.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 2000);

}

setInterval(()=>{

const star=document.createElement("div");
star.className="shooting-star";

star.style.left=Math.random()*100+"vw";

document.body.appendChild(star);

setTimeout(()=>{
star.remove();
},3000);

},2000);