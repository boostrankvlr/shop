
<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>BOOST RANK | VALORANT</title>

<link href="https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800&family=Orbitron:wght@500;700;900&display=swap" rel="stylesheet">

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background: #090611;
    color: white;
    font-family: 'Kanit', sans-serif;
    overflow-x: hidden;
}

body::before {
    content: "";
    position: fixed;
    inset: 0;
    background:
    radial-gradient(ellipse at 20% 20%, #6e1b9c44, transparent 40%),
    radial-gradient(ellipse at 80% 70%, #d52cba33, transparent 40%);
    pointer-events: none;
    z-index: -1;
}

nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 22px 8%;
    border-bottom: 1px solid #a52cff44;
    background: #10091be0;
}

.logo {
    font-family: 'Orbitron';
    font-size: 20px;
    font-weight: 900;
    color: #ed9bff;
    text-shadow: 0 0 15px #c32cff;
}

nav a {
    color: #fff;
    text-decoration: none;
    margin-left: 25px;
    transition: .3s;
}

nav a:hover {
    color: #ed8cff;
}

.hero {
    text-align: center;
    padding: 85px 15px 55px;
    position: relative;
}

.hero small {
    color: #dca1ff;
    letter-spacing: 5px;
}

.hero h1 {
    font-family: 'Orbitron';
    font-size: clamp(35px, 7vw, 75px);
    font-weight: 900;
    margin: 20px 0;
    background: linear-gradient(90deg,#a22aff,#ff8ae9,#a22aff);
    background-size: 200%;
    -webkit-background-clip: text;
    color: transparent;
    animation: gradient 4s linear infinite;
    filter: drop-shadow(0 0 15px #c42bff);
}

@keyframes gradient {
    to { background-position: 200%; }
}

.hero p {
    color: #c6b7d5;
    font-size: 17px;
}

.glow-line {
    width: 180px;
    height: 3px;
    background: #e879ff;
    box-shadow: 0 0 20px #e879ff;
    margin: 30px auto;
}

.section-title {
    text-align: center;
    font-size: 28px;
    margin: 35px 0;
    color: #f2c4ff;
    text-shadow: 0 0 15px #c32cff;
}

.rank-container {
    width: 90%;
    max-width: 1100px;
    margin: auto;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
}

.rank-card {
    position: relative;
    background: linear-gradient(135deg,#20102f,#100b1d 70%);
    border: 1px solid #a63be9;
    border-radius: 15px;
    padding: 25px;
    overflow: hidden;
    transition: .35s;
    box-shadow: 0 0 12px #9b2be533;
}

.rank-card::before {
    content: "";
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: -120%;
    background: linear-gradient(110deg,transparent,#ffffff15,transparent);
    transition: .6s;
}

.rank-card:hover::before {
    left: 120%;
}

.rank-card:hover {
    transform: translateY(-8px) scale(1.02);
    border-color: #ff8af5;
    box-shadow: 0 0 30px #d52cff88;
}

.rank-name {
    font-family: 'Orbitron';
    font-size: 21px;
    color: #e6a3ff;
    margin-bottom: 18px;
}

.prices {
    display: grid;
    grid-template-columns: repeat(3,1fr);
    gap: 10px;
}

.price {
    text-align: center;
    padding: 13px 5px;
    background: #ffffff09;
    border: 1px solid #b34aff66;
    border-radius: 10px;
    transition: .3s;
}

.price:hover {
    background: #9224c844;
    box-shadow: 0 0 15px #dc67ff;
}

.price span {
    display: block;
    color: #bbaac9;
    font-size: 12px;
}

.price strong {
    display: block;
    font-size: 23px;
    color: #ff9df2;
    text-shadow: 0 0 10px #df4cff;
}

.note {
    text-align: center;
    color: #9e8cae;
    font-size: 13px;
    margin-top: 15px;
}

.contact {
    text-align: center;
    margin: 75px 15px;
    padding: 45px 15px;
    border: 1px solid #a63be9;
    border-radius: 20px;
    background: linear-gradient(135deg,#271039,#10091b);
    box-shadow: 0 0 30px #a52cff33;
}

.contact h2 {
    color: #f2b1ff;
    font-size: 30px;
}

.contact p {
    margin: 15px 0 25px;
    color: #c7b6d3;
}

.discord {
    display: inline-block;
    padding: 14px 35px;
    background: linear-gradient(90deg,#9b35ef,#ed54d4);
    border-radius: 50px;
    text-decoration: none;
    color: white;
    font-weight: 700;
    box-shadow: 0 0 20px #bc3aff88;
    transition: .3s;
}

.discord:hover {
    transform: scale(1.08);
    box-shadow: 0 0 35px #ed54d4;
}

footer {
    text-align: center;
    padding: 25px;
    color: #806b91;
    border-top: 1px solid #a52cff33;
}

.star {
    position: fixed;
    color: #eaa1ff;
    pointer-events: none;
    animation: float 5s linear infinite;
    opacity: .7;
    z-index: -1;
}

@keyframes float {
    0% {
        transform: translateY(100vh) rotate(0deg);
        opacity: 0;
    }
    20% { opacity: .8; }
    100% {
        transform: translateY(-10vh) rotate(360deg);
        opacity: 0;
    }
}

@media(max-width:650px) {
    nav { padding: 18px 5%; }
    nav a { margin-left: 10px; font-size: 12px; }
    .rank-container { grid-template-columns: 1fr; }
    .hero { padding-top: 60px; }
}
</style>
</head>

<body>

<nav>
    <div class="logo">✦ BOOST RANK</div>
    <div>
        <a href="#prices">ราคา</a>
        <a href="#contact">ติดต่อ</a>
    </div>
</nav>

<section class="hero">
    <small>VALORANT BOOSTING SERVICE</small>
    <h1>BOOST RANK</h1>
    <p>YOUR RANK IS OUR MISSION ✦</p>
    <div class="glow-line"></div>
    <p>บริการรับบูสแรงค์ VALORANT</p>
</section>

<h2 class="section-title" id="prices">
    ✦ RANK PRICE LIST ✦
</h2>

<div class="rank-container" id="rankList"></div>

<div class="note">
    * ราคาเป็นตัวอย่าง สามารถปรับเปลี่ยนได้ตามรายละเอียดงาน
</div>

<section class="contact" id="contact">
    <h2>READY TO RANK UP?</h2>
    <p>อยากขึ้นแรงค์ ติดต่อเราได้เลย</p>
    <a class="discord"
       href="https://discord.gg/twYHKVTC"
       target="_blank">
       ✦ CONTACT FOR BOOST RANK ✦
    </a>
</section>

<footer>
    BOOST RANK BY PHATCHUU
    <br>
    VALORANT SERVICE © 2026
</footer>

<script>
const ranks = [
    {name:"IRON", prices:[25,30,35]},
    {name:"BRONZE", prices:[40,45,60]},
    {name:"SILVER", prices:[65,70,75]},
    {name:"GOLD", prices:[80,85,90]},
    {name:"PLATINUM", prices:[95,105,115]},
    {name:"DIAMOND", prices:[150,200,250]},
    {name:"ASCENDANT", prices:[300,350,400]},
    {name:"IMMORTAL", prices:[400,500,600]}
];

const rankList = document.getElementById("rankList");

ranks.forEach(rank => {
    const card = document.createElement("div");
    card.className = "rank-card";

    card.innerHTML = `
        <div class="rank-name">✦ ${rank.name}</div>
        <div class="prices">
            ${rank.prices.map((price,i) => `
                <div class="price">
                    <span>${rank.name} ${["I","II","III"][i]}</span>
                    <strong>${price}฿</strong>
                </div>
            `).join("")}
        </div>
    `;

    rankList.appendChild(card);
});

// Floating stars
function createStar() {
    const star = document.createElement("div");
    star.className = "star";
    star.innerHTML = "✦";
    star.style.left = Math.random()*100 + "vw";
    star.style.fontSize = (10+Math.random()*15)+"px";
    star.style.animationDuration = (4+Math.random()*5)+"s";

    document.body.appendChild(star);

    setTimeout(() => star.remove(),9000);
}

setInterval(createStar,350);
</script>

</body>
</html>
