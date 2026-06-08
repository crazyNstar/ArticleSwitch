const toggleBtn = document.getElementById('toggleBtn');
const darkBtn = document.getElementById('darkBtn');
const langBtn = document.getElementById('langBtn');
const articleBox = document.getElementById('articleBox');
const articleContent = document.getElementById('articleContent');
const fontSizeSlider = document.getElementById('fontSizeSlider');
const sizeDisplay = document.getElementById('sizeDisplay');

const translations = {
    zh: `
        <h2>從海洋深處到臥室床頭：揭開 IKEA 鯊魚 BLÅHAJ 的「藍色傳奇」</h2>
        <span class="date">2026-04-28</span>
        <figure>
            <a href="https://www.ikea.com.tw/zh/products/kids-toys/comfort-toys/blahaj-art-10373589" target="_blank">
                <img src="Pictures/blahajs.png" alt="IKEA 鯊魚" title="蓬鬆的大小鯊">
            </a>
            <figcaption>圖源來自IKEA台灣／許多人以為 IKEA 鯊魚只有一種，但事實上，這隻藍色巨星經歷過幾次重要的物種演化。</figcaption>
        </figure>
        <p>IKEA 鯊魚的故事始於2010年推出的Grössby。當時的設計與現在略有不同，顏色偏深灰色，背鰭與尾鰭的形狀較為剛硬。Grössby在市場上的反應雖然不錯，但並未引發全球性的熱潮。到了 2012 年，Grössby宣告停產，鯊魚家族曾短暫地從貨架上消失。</p>
        <p>沈寂兩年後，IKEA於2014年正式發表了改良後的BLÅHAJ（瑞典語意為「大青鯊」）。設計師調整了配色，選用了更具親和力的明亮灰藍色，並優化了填充物的柔軟度，讓它更適合環抱。正式 2014 年的這個版本，開啟了往後十年的「鯊魚盛世」。</p>
        <p>這隻有著憨厚表情、水汪汪大眼的大青鯊，在過去十年間橫掃全球，穩做IKEA填充玩具界的銷量王座。有趣的是，這隻鯊魚曾面臨「滅絕危機」。2021 年，英國IKEA曾因供應鏈問題一度宣佈鯊魚將下架，引發全球網友集體哀悼與請願，這場危機反而讓BLÅHAJ的身價與討論度攀上巔峰，最終IKEA決定保留這款藍色傳奇。</p>
        <p>BLÅHAJ的設計核心在於「擬人化的陪伴」。它長達100公分的體型，剛好是成年人擁抱的最佳尺寸。而最關鍵的設計細節在於那雙刺繡眼睛。不同於市面上常見的塑膠鈕扣眼，IKEA自1997年起為了提升兒童玩耍的安全性，全面改用刺繡五官，防止幼童誤吞零件。這項改動意外賦予了鯊魚一種「空洞卻溫柔」的神情，彷彿無論你多累、多委屈，它都能毫無怨言地聽你傾訴。內部填充物則選用 100% 再生聚酯繊維，體現了品牌對永續發展的承諾。</p>
        <p>BLÅHAJ之所以能超越年齡層，社交媒體功不可沒。網友們熱衷於將鯊魚放在餐桌旁喝咖啡、坐在電腦前加班，或是蓋著被子「賴床」。這種「厭世感偏」與現代人的生活高度重合，讓它成為最佳的心理慰藉。</p>
        <p>根據2026年初的最新數據，BLÅHAJ的全球累積銷量已突破數千萬隻。BLÅHAJ熱潮並未隨時間消退，反而因產品線的擴張而更顯穩固。100公分的經典大鯊與2022起販售的小鯊，這兩款尺寸的組合銷售，在 2026 年的促銷活動中，創下了單日賣出超過五萬組的驚人紀錄。</p>
        <p>BLÅHAJ的成功證明了：在充滿壓力的數位時代，人們需要的往往不是精密的電子產品，而是一個柔軟、安全且帶點幽默感的出口。從 2010 年的 Grossby 到如今遍布全球的BLÅHAJ，IKEA大青鯊用它十幾年的進化史告訴我們：溫慢與陪伴，永遠是人類最核心的需求。</p>
    `,
    en: `
        <h2>From Deep Sea to Bedside: Unveiling the Legend of IKEA's BLÅHAJ</h2>
        <span class="date">2026-04-28</span>
        <figure>
            <a href="https://www.ikea.com.tw/zh/products/kids-toys/comfort-toys/blahaj-art-10373589" target="_blank">
                <img src="Pictures/blahajs.png" alt="IKEA Shark" title="Fluffy Big and Small Sharks">
            </a>
            <figcaption>Source: IKEA.TW / While many believe there is only one type of IKEA shark, this blue icon has undergone several key evolutionary changes.</figcaption>
        </figure>
        <p>The story of the IKEA shark began in 2010 with the introduction of "Grössby". The design at that time was slightly different from today, with a darker gray color and stiffer dorsal and caudal fins. Although Grössby received a decent market response, it did not trigger a global phenomenon. In 2012, Grössby was discontinued, and the shark family briefly vanished from the shelves.</p>
        <p>After two years of silence, IKEA officially released the improved "BLÅHAJ" (Swedish for "Blue Shark") in 2014. Designers adjusted the color scheme to a brighter, friendlier gray-blue and optimized the softness of the filling to make it more huggable. It was this 2014 version that kicked off the decade-long "Shark Golden Age".</p>
        <p>With its goofy expression and watery eyes, this blue shark swept the globe over the past ten years, securing its throne as IKEA's bestselling plush toy. Interestingly, this shark once faced an "extinction crisis". In 2021, IKEA UK announced that the shark would be discontinued due to supply chain issues, sparking collective mourning and petitions from global netizens. This crisis actually boosted BLÅHAJ's value and popularity to a peak, leading IKEA to keep this blue legend.</p>
        <p>The core of BLÅHAJ's design lies in "anthropomorphic companionship." Its 100-centimeter body is the perfect size for an adult embrace. The most critical design detail is its embroidered eyes. Unlike common plastic button eyes, IKEA switched to embroidered facial features in 1997 to enhance safety for children, preventing toddlers from accidentally swallowing small parts. This change unexpectedly gave the shark an "empty yet gentle" look, as if it is always ready to listen to your complaints without judgment. The inner filling is made of 100% recycled polyester, reflecting the brand's commitment to sustainability.</p>
        <p>Social media played a massive role in allowing BLÅHAJ to transcend age groups. Netizens love placing the shark at dining tables to drink coffee, in front of computers for overtime work, or tucked into bed "sleeping in." This sense of shared "daily fatigue" aligns perfectly with modern life, making it the ultimate psychological comfort.</p>
        <p>According to the latest data from early 2026, BLÅHAJ's cumulative global sales have surpassed tens of millions. The BLÅHAJ craze has not faded with time; instead, it has become more secure with product line expansions. The combination of the classic 100cm shark and the 55cm small shark (sold since 2022) set an astonishing single-day promotional record in 2026, selling over 50,000 sets.</p>
        <p>The success of BLÅHAJ proves that in a stressful digital age, what people need is often not precise electronic gadgets, but a soft, safe, and humorous outlet. From the 2010 Grössby to today's ubiquitous BLÅHAJ, this blue shark's over ten-year evolutionary history tells us: warmth and companionship will always be core human needs.</p>
    `
};

let currentLang = 'zh';

toggleBtn.addEventListener('click', function() {
    articleBox.classList.toggle('vertical-mode');
    if (articleBox.classList.contains('vertical-mode')) {
        toggleBtn.textContent = '切換為橫式閱讀';
        currentLang = 'zh';
        articleContent.innerHTML = translations.zh;
        langBtn.textContent = 'English';
        langBtn.disabled = true;
    } else {
        toggleBtn.textContent = '切換為中文直書';
        langBtn.disabled = false;
    }
    syncFontSize();
});

langBtn.addEventListener('click', function() {
    if (currentLang === 'zh') {
        currentLang = 'en';
        articleContent.innerHTML = translations.en;
        langBtn.textContent = 'Mandarin';
    } else {
        currentLang = 'zh';
        articleContent.innerHTML = translations.zh;
        langBtn.textContent = 'English';
    }
    syncFontSize();
});

fontSizeSlider.addEventListener('input', syncFontSize);

function syncFontSize() {
    const currentSize = fontSizeSlider.value + 'px';
    sizeDisplay.textContent = `(${currentSize})`;
    const paragraphs = document.querySelectorAll('.box p');
    paragraphs.forEach(p => {
        p.style.fontSize = currentSize;
    });
}

darkBtn.addEventListener('click', function() {
    articleBox.classList.toggle('dark-mode');
    document.body.classList.toggle('dark-bg');
});

syncFontSize();