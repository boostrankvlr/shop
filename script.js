
// ================================
// 1. ตั้งค่า Google Sheets
// ================================

// ID ของ Google Sheets
// หากเปลี่ยนไฟล์ชีต ให้แก้ตรงนี้

const SHEET_ID =
    "1RkqHqA0VfBNu8xp7ySDIrc6h5skb8SHK";

const PRICE_SHEET = "Prices";
const SETTINGS_SHEET = "Settings";


// ================================
// 2. ลำดับแรงค์ทั้งหมด
// ================================

const tiers = [
    "Iron",
    "Bronze",
    "Silver",
    "Gold",
    "Platinum",
    "Diamond",
    "Ascendant",
    "Immortal"
];

const ranks = tiers.flatMap(tier => [
    `${tier} 1`,
    `${tier} 2`,
    `${tier} 3`
]);

ranks.push("Radiant");


// ================================
// 3. สีเรืองแสงของแต่ละแรงค์
// ================================

const rankColors = {
    Iron: "#a7a7a7",
    Bronze: "#da985b",
    Silver: "#cddce8",
    Gold: "#ffd557",
    Platinum: "#49e2dc",
    Diamond: "#c58bff",
    Ascendant: "#53ed9d",
    Immortal: "#ff527b",
    Radiant: "#fff0a4"
};


// ================================
// 4. ตั้งค่าร้านเริ่มต้น
// ================================

const settings = {
    shop_name: "Boost Rank Valorant by Phatchuu",
    discord: "https://discord.gg/twYHKVTC",
    discount_steps: 4,
    discount_text: "ติดต่อร้านเพื่อสอบถามส่วนลด",
    notice: "กรณี ELO ไม่ดี อาจมีส่วนต่างเล็กน้อยและใช้เวลานานขึ้น"
};

// ไม่มีราคาสมมติ หากโหลดชีตไม่สำเร็จ

let priceData = new Map();

const currentSelect =
    document.getElementById("current-rank");

const targetSelect =
    document.getElementById("target-rank");

const sheetStatus =
    document.getElementById("sheet-status");


// ================================
// 5. อ่านข้อมูล Google Sheets
// ================================

function readSheet(sheetName) {

    return new Promise((resolve, reject) => {

        const url =
            `https://docs.google.com/spreadsheets/d/${SHEET_ID}` +
            `/gviz/tq?sheet=${encodeURIComponent(sheetName)}` +
            `&headers=1`;

        const query =
            new google.visualization.Query(url);

        query.setQuery("select A, B");

        let timer = setTimeout(() => {
            reject(new Error("หมดเวลาการเชื่อมต่อ Google Sheets"));
        }, 15000);

        query.send(response => {

            clearTimeout(timer);

            if (response.isError()) {
                reject(new Error(response.getMessage()));
                return;
            }

            const table = response.getDataTable();
            const data = [];

            for (let i = 0; i < table.getNumberOfRows(); i++) {
                data.push([
                    table.getValue(i, 0),
                    table.getValue(i, 1)
                ]);
            }

            resolve(data);

        });
    });
}


// ================================
// 6. โหลดราคาจากแท็บ Prices
// ================================

async function loadPrices() {

    const rows = await readSheet(PRICE_SHEET);
    const newPrices = new Map();

    for (const [rank, price] of rows) {

        const name = String(rank ?? "").trim();

        // ข้ามช่องราคาที่ว่าง
        if (price === null ||
            String(price).trim() === "") {
            continue;
        }

        const numericPrice = Number(
            String(price).replace(/,/g, "")
        );

        // รับเฉพาะแรงค์และราคาที่ถูกต้อง
        if (
            ranks.includes(name) &&
            Number.isFinite(numericPrice) &&
            numericPrice >= 0
        ) {
            newPrices.set(name, numericPrice);
        }
    }

    if (newPrices.size === 0) {
        throw new Error("ไม่พบราคาในแท็บ Prices");
    }

    priceData = newPrices;
}


// ================================
// 7. โหลดการตั้งค่าร้าน
// ================================

async function loadSettings() {

    const rows = await readSheet(SETTINGS_SHEET);

    for (const [key, value] of rows) {

        const name = String(key ?? "").trim();

        if (
            Object.hasOwn(settings, name) &&
            value !== null &&
            String(value).trim() !== ""
        ) {
            settings[name] = value;
        }
    }

    document.title = settings.shop_name;

    document.getElementById("shop-name")
        .textContent = settings.shop_name;

    document.getElementById("notice")
        .textContent = settings.notice;

    // อนุญาตเฉพาะลิงก์ Discord แบบ HTTPS
    try {
        const discordURL = new URL(settings.discord);

        if (
            discordURL.protocol === "https:" &&
            ["discord.gg", "discord.com"]
                .includes(discordURL.hostname)
        ) {
            document.getElementById("contact-button")
                .href = discordURL.href;
        }
    } catch (error) {
        console.warn("ลิงก์ Discord ไม่ถูกต้อง");
    }
}


// ================================
// 8. สร้างตัวเลือกแรงค์
// ================================

function createOption(select, rank) {

    const option = document.createElement("option");

    option.value = rank;
    option.textContent = rank;

    select.appendChild(option);
}

function buildRankOptions() {

    currentSelect.replaceChildren();

    // Radiant เป็นแรงค์สูงสุด
    // จึงไม่แสดงเป็นแรงค์ต้นทาง

    ranks.slice(0, -1).forEach(rank => {
        createOption(currentSelect, rank);
    });

    currentSelect.value = "Platinum 2";

    updateTargetOptions();

    targetSelect.value = "Diamond 3";

    currentSelect.disabled = false;
    targetSelect.disabled = false;
}


// ================================
// 9. ห้ามเลือกแรงค์ปลายทางต่ำกว่า
//    หรือเท่ากับแรงค์ปัจจุบัน
// ================================

function updateTargetOptions() {

    const previousTarget = targetSelect.value;

    const currentIndex =
        ranks.indexOf(currentSelect.value);

    const availableRanks =
        ranks.slice(currentIndex + 1);

    targetSelect.replaceChildren();

    availableRanks.forEach(rank => {
        createOption(targetSelect, rank);
    });

    if (availableRanks.includes(previousTarget)) {
        targetSelect.value = previousTarget;
    }
}


// ================================
// 10. เปลี่ยนรูปและสีของแรงค์
// ================================

function getRankTier(rank) {
    return rank.split(" ")[0];
}

function getRankImage(rank) {

    const tier = getRankTier(rank).toLowerCase();

    return `./ranks/${tier}.png`;
}

function updateRankDisplay(type, rank) {

    const tier = getRankTier(rank);

    const card =
        document.getElementById(`${type}-card`);

    const image =
        document.getElementById(`${type}-icon`);

    const fallback =
        document.getElementById(`${type}-fallback`);

    card.style.setProperty(
        "--rank-color",
        rankColors[tier] || "#dc8fff"
    );

    document.getElementById(`${type}-name`)
        .textContent = rank;

    fallback.textContent = tier.toUpperCase();

    image.hidden = true;
    fallback.hidden = false;

    image.onload = () => {
        image.hidden = false;
        fallback.hidden = true;
    };

    // ถ้ายังไม่ได้อัปโหลดรูปแรงค์
    // ให้แสดงชื่อแรงค์แทน

    image.onerror = () => {
        image.hidden = true;
        fallback.hidden = false;
    };

    image.alt = rank;
    image.src = getRankImage(rank);

    if (image.complete && image.naturalWidth > 0) {
        image.hidden = false;
        fallback.hidden = true;
    }
}


// ================================
// 11. จัดรูปแบบราคา
// ================================

function formatPrice(price) {

    return `฿${price.toLocaleString("th-TH", {
        maximumFractionDigits: 2
    })}`;
}


// ================================
// 12. สร้างรายการราคาต่อขั้น
// ================================

function addPriceRow(from, to, price) {

    const list =
        document.getElementById("price-list");

    const row = document.createElement("div");
    row.className = "price-row";

    const name = document.createElement("div");
    name.className = "step-name";

    const image = document.createElement("img");
    image.className = "step-icon";
    image.src = getRankImage(from);
    image.alt = "";

    image.onerror = () => {
        image.hidden = true;
    };

    const label = document.createElement("span");
    label.textContent = `${from} → ${to}`;

    name.append(image, label);

    const amount = document.createElement("span");
    amount.className = "step-price";

    amount.textContent =
        price === null
            ? "สอบถามร้าน"
            : formatPrice(price);

    row.append(name, amount);
    list.appendChild(row);
}


// ================================
// 13. คำนวณราคาบูสแรงค์
// ================================

function calculatePrice() {

    const current = currentSelect.value;
    const target = targetSelect.value;

    const start = ranks.indexOf(current);
    const end = ranks.indexOf(target);

    if (start < 0 || end <= start) {
        return;
    }

    updateRankDisplay("current", current);
    updateRankDisplay("target", target);

    const list =
        document.getElementById("price-list");

    const totalElement =
        document.getElementById("total-price");

    const discountElement =
        document.getElementById("discount-message");

    list.replaceChildren();

    let total = 0;
    let needsQuote = false;

    const steps = end - start;

    // คิดราคาจากแรงค์ต้นทางไปแรงค์ถัดไป
    // ไม่คิดราคาของแรงค์ปลายทางซ้ำ

    for (let i = start; i < end; i++) {

        const from = ranks[i];
        const to = ranks[i + 1];

        // Radiant ต้องสอบถามราคาเสมอ
        const price =
            to === "Radiant"
                ? null
                : priceData.get(from) ?? null;

        addPriceRow(from, to, price);

        if (price === null) {
            needsQuote = true;
        } else {
            total += price;
        }
    }

    // แสดงจำนวนขั้น
    document.getElementById("step-count")
        .textContent = `${steps} ขั้น`;

    // หากมีขั้นใดไม่มีราคา
    // จะไม่แสดงราคารวมที่ไม่ครบ

    totalElement.textContent = needsQuote
        ? "สอบถามราคา"
        : formatPrice(total);

    // แสดงข้อความส่วนลดเมื่อเกินจำนวนขั้นที่กำหนด

    const threshold = Number(
        settings.discount_steps
    );

    const discountSteps =
        Number.isFinite(threshold) && threshold >= 0
            ? threshold
            : 4;

    discountElement.hidden =
        steps <= discountSteps;

    discountElement.textContent =
        settings.discount_text;
}


// ================================
// 14. ตรวจจับการเปลี่ยนแรงค์
// ================================

currentSelect.addEventListener("change", () => {

    updateTargetOptions();
    calculatePrice();

});

targetSelect.addEventListener(
    "change",
    calculatePrice
);


// ================================
// 15. เริ่มต้นระบบ
// ================================

async function init() {

    try {

        // โหลดการตั้งค่าและราคาพร้อมกัน

        const [pricesResult, settingsResult] =
            await Promise.allSettled([
                loadPrices(),
                loadSettings()
            ]);

        if (pricesResult.status === "rejected") {
            throw pricesResult.reason;
        }

        buildRankOptions();
        calculatePrice();

        sheetStatus.textContent =
            settingsResult.status === "fulfilled"
                ? "ราคาจาก Google Sheets"
                : "โหลดราคาแล้ว (ใช้การตั้งค่าร้านเริ่มต้น)";

    } catch (error) {

        console.error(error);

        sheetStatus.textContent =
            "ไม่สามารถโหลดราคาได้ กรุณาติดต่อร้าน";

        document.getElementById("total-price")
            .textContent = "สอบถามราคา";

    }
}


// ================================
// 16. โหลด Google Visualization API
// ================================

if (
    typeof google !== "undefined" &&
    google.charts
) {

    google.charts.load("current", {
        packages: ["table"]
    });

    google.charts.setOnLoadCallback(init);

} else {

    sheetStatus.textContent =
        "เชื่อมต่อระบบราคาไม่สำเร็จ กรุณาติดต่อร้าน";

}
