// デフォルト出発駅の定義
const homeStations = {
  "koenji": {
    name: "高円寺駅",
    nameEn: "Koenji Station",
    address: "東京都杉並区高円寺南4丁目48",
    lines: ["JR総武線", "JR中央線"],
    note: "土日は中央線快速が通過します"
  },
  "shin-koenji": {
    name: "新高円寺駅",
    nameEn: "Shin-Koenji Station",
    address: "東京都杉並区高円寺南2丁目20-1",
    lines: ["東京メトロ丸ノ内線"],
    note: "荻窪方面・池袋方面へのアクセスが便利"
  },
  "eifukucho": {
    name: "永福町駅",
    nameEn: "Eifukucho Station", 
    address: "東京都杉並区永福2丁目60-31",
    lines: ["京王井の頭線"],
    note: "渋谷・吉祥寺方面へのアクセスが便利"
  }
};

const properties = [
  {
    id: "gran-casa-mizue-503",
    name: "Gran Casa Mizue 503",
    buildingName: "Gran Casa Mizue",
    address: "2-chōme-13-1 Mizue, Edogawa City, Tokyo 132-0011",
    city: "Tokyo",
    rent: 238000,
    ad_fee: 446000,
    expected_sales: { total: 684000 },
    nearby_stations: [{ name: "Mizue", line: "Toei Shinjuku Line", walk: 1 }],
    requires_key_pickup: "yes",
    customer_score: 3
  },
  {
    id: "gran-casa-mizue-210",
    name: "Gran Casa Mizue 210",
    buildingName: "Gran Casa Mizue",
    address: "2-chōme-13-1 Mizue, Edogawa City, Tokyo 132-0011",
    city: "Tokyo",
    rent: 228000,
    ad_fee: 426000,
    expected_sales: { total: 654000 },
    nearby_stations: [{ name: "Mizue", line: "Toei Shinjuku Line", walk: 1 }],
    requires_key_pickup: "no",
    customer_score: 3
  },
  {
    id: "gran-casa-mizue-305",
    name: "Gran Casa Mizue 305",
    buildingName: "Gran Casa Mizue",
    address: "2-chōme-13-1 Mizue, Edogawa City, Tokyo 132-0011",
    city: "Tokyo",
    rent: 205000,
    ad_fee: 380000,
    expected_sales: { total: 585000 },
    nearby_stations: [{ name: "Mizue", line: "Toei Shinjuku Line", walk: 1 }],
    requires_key_pickup: "no",
    customer_score: 3
  },
  {
    id: "crest-court-higashi-nakano-1201",
    name: "Crest Court Higashi Nakano 1201",
    buildingName: "Crest Court Higashi Nakano",
    address: "4-chōme-4-5 Higashinakano, Nakano City, Tokyo 164-0003",
    city: "Tokyo",
    rent: 450000,
    ad_fee: 637500,
    expected_sales: { total: 1087500 },
    nearby_stations: [
      { name: "Higashi-Nakano", line: "JR Chuo Line", walk: 8 },
      { name: "Ochiai", line: "Tozai Line", walk: 5 }
    ],
    requires_key_pickup: "no",
    customer_score: 3
  },
  {
    id: "park-tower-shibuya-1505",
    name: "Park Tower Shibuya 1505",
    buildingName: "Park Tower Shibuya",
    address: "1-2-20 Shibuya, Shibuya City, Tokyo 150-0002",
    city: "Tokyo",
    rent: 520000,
    ad_fee: 980000,
    expected_sales: { total: 1500000 },
    nearby_stations: [{ name: "Shibuya", line: "JR Yamanote Line", walk: 3 }],
    requires_key_pickup: "no",
    customer_score: 5
  },
  {
    id: "roppongi-hills-residence-2208",
    name: "Roppongi Hills Residence 2208",
    buildingName: "Roppongi Hills Residence",
    address: "6-10-1 Roppongi, Minato City, Tokyo 106-0032",
    city: "Tokyo",
    rent: 680000,
    ad_fee: 1200000,
    expected_sales: { total: 1880000 },
    nearby_stations: [{ name: "Roppongi", line: "Tokyo Metro Hibiya Line", walk: 2 }],
    requires_key_pickup: "no",
    customer_score: 5
  },
  {
    id: "azabudai-hills-tower-3501",
    name: "Azabudai Hills Tower 3501",
    buildingName: "Azabudai Hills Tower",
    address: "1-2-1 Azabudai, Minato City, Tokyo 106-0041",
    city: "Tokyo",
    rent: 750000,
    ad_fee: 1350000,
    expected_sales: { total: 2100000 },
    nearby_stations: [{ name: "Kamiyacho", line: "Tokyo Metro Hibiya Line", walk: 5 }],
    requires_key_pickup: "yes",
    customer_score: 5
  },
  {
    id: "daikanyama-grove-502",
    name: "Daikanyama Grove 502",
    buildingName: "Daikanyama Grove",
    address: "20-23 Daikanyama-cho, Shibuya City, Tokyo 150-0034",
    city: "Tokyo",
    rent: 480000,
    ad_fee: 850000,
    expected_sales: { total: 1330000 },
    nearby_stations: [{ name: "Daikanyama", line: "Tokyu Toyoko Line", walk: 4 }],
    requires_key_pickup: "no",
    customer_score: 4
  },
  {
    id: "nakameguro-canal-loft-301",
    name: "Nakameguro Canal Loft 301",
    buildingName: "Nakameguro Canal Loft",
    address: "1-26-1 Nakameguro, Meguro City, Tokyo 153-0051",
    city: "Tokyo",
    rent: 445000,
    ad_fee: 780000,
    expected_sales: { total: 1225000 },
    nearby_stations: [{ name: "Nakameguro", line: "Tokyo Metro Hibiya Line", walk: 2 }],
    requires_key_pickup: "no",
    customer_score: 4
  },
  {
    id: "shinjuku-skyview-2219",
    name: "Shinjuku Skyview 2219",
    buildingName: "Shinjuku Skyview",
    address: "3-38-1 Shinjuku, Shinjuku City, Tokyo 160-0022",
    city: "Tokyo",
    rent: 500000,
    ad_fee: 920000,
    expected_sales: { total: 1420000 },
    nearby_stations: [{ name: "Shinjuku", line: "JR Yamanote Line", walk: 6 }],
    requires_key_pickup: "no",
    customer_score: 4
  },
  {
    id: "kagurazaka-townhouse-102",
    name: "Kagurazaka Townhouse 102",
    buildingName: "Kagurazaka Townhouse",
    address: "6-15 Kagurazaka, Shinjuku City, Tokyo 162-0825",
    city: "Tokyo",
    rent: 395000,
    ad_fee: 720000,
    expected_sales: { total: 1115000 },
    nearby_stations: [{ name: "Iidabashi", line: "Tokyo Metro Tozai Line", walk: 8 }],
    requires_key_pickup: "no",
    customer_score: 3
  },
  {
    id: "ebisu-garden-place-1803",
    name: "Ebisu Garden Place 1803",
    buildingName: "Ebisu Garden Place",
    address: "4-20-3 Ebisu, Shibuya City, Tokyo 150-0013",
    city: "Tokyo",
    rent: 580000,
    ad_fee: 1050000,
    expected_sales: { total: 1630000 },
    nearby_stations: [{ name: "Ebisu", line: "JR Yamanote Line", walk: 3 }],
    requires_key_pickup: "no",
    customer_score: 5
  },
  {
    id: "omotesando-hills-residence-1204",
    name: "Omotesando Hills Residence 1204",
    buildingName: "Omotesando Hills Residence",
    address: "4-12-10 Jingumae, Shibuya City, Tokyo 150-0001",
    city: "Tokyo",
    rent: 620000,
    ad_fee: 1120000,
    expected_sales: { total: 1740000 },
    nearby_stations: [{ name: "Omotesando", line: "Tokyo Metro Ginza Line", walk: 2 }],
    requires_key_pickup: "no",
    customer_score: 5
  },
  {
    id: "aoyama-park-tower-2507",
    name: "Aoyama Park Tower 2507",
    buildingName: "Aoyama Park Tower",
    address: "2-1-1 Minami-Aoyama, Minato City, Tokyo 107-0062",
    city: "Tokyo",
    rent: 720000,
    ad_fee: 1280000,
    expected_sales: { total: 2000000 },
    nearby_stations: [{ name: "Gaiemmae", line: "Tokyo Metro Ginza Line", walk: 4 }],
    requires_key_pickup: "yes",
    customer_score: 5
  },
  {
    id: "harajuku-style-loft-408",
    name: "Harajuku Style Loft 408",
    buildingName: "Harajuku Style Loft",
    address: "1-18-8 Jingumae, Shibuya City, Tokyo 150-0001",
    city: "Tokyo",
    rent: 420000,
    ad_fee: 750000,
    expected_sales: { total: 1170000 },
    nearby_stations: [{ name: "Harajuku", line: "JR Yamanote Line", walk: 5 }],
    requires_key_pickup: "no",
    customer_score: 4
  },
  {
    id: "jingu-mae-modern-601",
    name: "Jingu-mae Modern 601",
    buildingName: "Jingu-mae Modern",
    address: "6-12-8 Jingumae, Shibuya City, Tokyo 150-0001",
    city: "Tokyo",
    rent: 550000,
    ad_fee: 980000,
    expected_sales: { total: 1530000 },
    nearby_stations: [{ name: "Meiji-Jingumae", line: "Tokyo Metro Chiyoda Line", walk: 3 }],
    requires_key_pickup: "no",
    customer_score: 4
  },
  {
    id: "akasaka-mitsuke-tower-1902",
    name: "Akasaka Mitsuke Tower 1902",
    buildingName: "Akasaka Mitsuke Tower",
    address: "3-1-1 Akasaka, Minato City, Tokyo 107-0052",
    city: "Tokyo",
    rent: 600000,
    ad_fee: 1080000,
    expected_sales: { total: 1680000 },
    nearby_stations: [{ name: "Akasaka-mitsuke", line: "Tokyo Metro Ginza Line", walk: 2 }],
    requires_key_pickup: "no",
    customer_score: 4
  },
  {
    id: "toranomon-hills-residence-3205",
    name: "Toranomon Hills Residence 3205",
    buildingName: "Toranomon Hills Residence",
    address: "1-23-1 Toranomon, Minato City, Tokyo 105-0001",
    city: "Tokyo",
    rent: 680000,
    ad_fee: 1220000,
    expected_sales: { total: 1900000 },
    nearby_stations: [{ name: "Toranomon", line: "Tokyo Metro Ginza Line", walk: 1 }],
    requires_key_pickup: "no",
    customer_score: 5
  },
  {
    id: "hongo-campus-view-1103",
    name: "Hongo Campus View 1103",
    buildingName: "Hongo Campus View",
    address: "7-3-1 Hongo, Bunkyo City, Tokyo 113-0033",
    city: "Tokyo",
    rent: 380000,
    ad_fee: 680000,
    expected_sales: { total: 1060000 },
    nearby_stations: [{ name: "Hongo-sanchome", line: "Tokyo Metro Marunouchi Line", walk: 6 }],
    requires_key_pickup: "no",
    customer_score: 3
  },
  {
    id: "kanda-river-view-805",
    name: "Kanda River View 805",
    buildingName: "Kanda River View",
    address: "2-1-1 Kanda-Surugadai, Chiyoda City, Tokyo 101-0062",
    city: "Tokyo",
    rent: 420000,
    ad_fee: 760000,
    expected_sales: { total: 1180000 },
    nearby_stations: [{ name: "Ochanomizu", line: "JR Chuo Line", walk: 7 }],
    requires_key_pickup: "no",
    customer_score: 3
  },
  {
    id: "marunouchi-business-tower-1508",
    name: "Marunouchi Business Tower 1508",
    buildingName: "Marunouchi Business Tower",
    address: "1-1-1 Marunouchi, Chiyoda City, Tokyo 100-0005",
    city: "Tokyo",
    rent: 650000,
    ad_fee: 1180000,
    expected_sales: { total: 1830000 },
    nearby_stations: [{ name: "Tokyo", line: "JR Yamanote Line", walk: 4 }],
    requires_key_pickup: "no",
    customer_score: 5
  },
  {
    id: "ginza-six-residence-2801",
    name: "Ginza Six Residence 2801",
    buildingName: "Ginza Six Residence",
    address: "6-10-1 Ginza, Chuo City, Tokyo 104-0061",
    city: "Tokyo",
    rent: 780000,
    ad_fee: 1400000,
    expected_sales: { total: 2180000 },
    nearby_stations: [{ name: "Ginza", line: "Tokyo Metro Ginza Line", walk: 2 }],
    requires_key_pickup: "yes",
    customer_score: 5
  },
  {
    id: "tsukiji-fish-market-loft-402",
    name: "Tsukiji Fish Market Loft 402",
    buildingName: "Tsukiji Fish Market Loft",
    address: "4-13-1 Tsukiji, Chuo City, Tokyo 104-0045",
    city: "Tokyo",
    rent: 350000,
    ad_fee: 640000,
    expected_sales: { total: 990000 },
    nearby_stations: [{ name: "Tsukiji", line: "Tokyo Metro Hibiya Line", walk: 5 }],
    requires_key_pickup: "no",
    customer_score: 3
  },
  {
    id: "tsukishima-waterfront-1605",
    name: "Tsukishima Waterfront 1605",
    buildingName: "Tsukishima Waterfront",
    address: "1-1-1 Tsukishima, Chuo City, Tokyo 104-0052",
    city: "Tokyo",
    rent: 480000,
    ad_fee: 860000,
    expected_sales: { total: 1340000 },
    nearby_stations: [{ name: "Tsukishima", line: "Tokyo Metro Yurakucho Line", walk: 3 }],
    requires_key_pickup: "no",
    customer_score: 4
  },
  {
    id: "toyosu-bay-view-2203",
    name: "Toyosu Bay View 2203",
    buildingName: "Toyosu Bay View",
    address: "1-1-1 Toyosu, Koto City, Tokyo 135-0061",
    city: "Tokyo",
    rent: 520000,
    ad_fee: 940000,
    expected_sales: { total: 1460000 },
    nearby_stations: [{ name: "Toyosu", line: "Tokyo Metro Yurakucho Line", walk: 4 }],
    requires_key_pickup: "no",
    customer_score: 4
  },
  {
    id: "kiba-park-residence-1407",
    name: "Kiba Park Residence 1407",
    buildingName: "Kiba Park Residence",
    address: "2-1-1 Kiba, Koto City, Tokyo 135-0042",
    city: "Tokyo",
    rent: 400000,
    ad_fee: 720000,
    expected_sales: { total: 1120000 },
    nearby_stations: [{ name: "Kiba", line: "Tokyo Metro Tozai Line", walk: 5 }],
    requires_key_pickup: "no",
    customer_score: 3
  },
  {
    id: "monzen-nakacho-traditional-903",
    name: "Monzen-nakacho Traditional 903",
    buildingName: "Monzen-nakacho Traditional",
    address: "2-1-1 Monzen-nakacho, Koto City, Tokyo 135-0048",
    city: "Tokyo",
    rent: 360000,
    ad_fee: 660000,
    expected_sales: { total: 1020000 },
    nearby_stations: [{ name: "Monzen-nakacho", line: "Tokyo Metro Tozai Line", walk: 4 }],
    requires_key_pickup: "no",
    customer_score: 3
  }
];

const propertyGrid = document.getElementById("property-grid");
const pastedPropertyGrid = document.getElementById("pasted-property-grid");
const sendBtn = document.getElementById("send-btn");
const scheduleOutput = document.getElementById("schedule-output");
const homeInput = document.getElementById("home-location");
const pasteTextarea = document.getElementById("paste-properties");
const parseBtn = document.getElementById("parse-btn");
const customInputWrapper = document.getElementById("custom-input-wrapper");
const selectedHomeAddress = document.getElementById("selected-home-address");
const viewingStartTimeInput = document.getElementById("viewing-start-time");
const copyItineraryBtn = document.getElementById("copy-itinerary-btn");
const checkboxMap = new Map();
const pastedCheckboxMap = new Map();
const pastedProperties = [];
let currentItineraryMarkdown = "";

// 駅選択のイベントリスナーを設定
const stationRadios = document.querySelectorAll('input[name="home-station"]');
stationRadios.forEach(radio => {
  radio.addEventListener("change", handleStationChange);
});

// 初期状態を設定
handleStationChange();

// Set default viewing start time to today at 16:00
function initializeViewingStartTime() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const defaultTime = `${year}-${month}-${day}T16:00`;
  viewingStartTimeInput.value = defaultTime;
}

initializeViewingStartTime();

// Copy button functionality
copyItineraryBtn.addEventListener("click", async () => {
  if (!currentItineraryMarkdown) return;

  try {
    await navigator.clipboard.writeText(currentItineraryMarkdown);
    const originalText = copyItineraryBtn.textContent;
    copyItineraryBtn.textContent = "コピーしました";
    copyItineraryBtn.classList.add("copied");

    setTimeout(() => {
      copyItineraryBtn.textContent = originalText;
      copyItineraryBtn.classList.remove("copied");
    }, 2000);
  } catch (err) {
    console.error("Failed to copy:", err);
    alert("コピーに失敗しました");
  }
});

renderProperties();

// 駅選択の変更ハンドラ
function handleStationChange() {
  const selectedRadio = document.querySelector('input[name="home-station"]:checked');
  const selectedValue = selectedRadio?.value;
  
  if (selectedValue === "custom") {
    customInputWrapper.style.display = "block";
    homeInput.focus();
  } else {
    customInputWrapper.style.display = "none";
    // 選択された駅の住所を設定
    if (homeStations[selectedValue]) {
      selectedHomeAddress.value = homeStations[selectedValue].address;
    }
  }
}

// ホームロケーションを取得する関数
function getHomeLocation() {
  const selectedRadio = document.querySelector('input[name="home-station"]:checked');
  const selectedValue = selectedRadio?.value;
  
  if (selectedValue === "custom") {
    return {
      name: homeInput.value.trim() || "Custom Location",
      address: homeInput.value.trim(),
      lines: [],
      note: ""
    };
  }
  
  return homeStations[selectedValue] || homeStations["koenji"];
}

// Parse pasted properties button
parseBtn.addEventListener("click", () => {
  const text = pasteTextarea.value.trim();
  if (!text) {
    alert("Please paste property information first.");
    return;
  }

  const parsed = parsePropertyText(text);
  if (parsed.length === 0) {
    alert("Could not parse any properties from the pasted text. Please check the format.");
    return;
  }

  parsed.forEach(prop => {
    // Avoid duplicates by checking address
    if (!pastedProperties.some(p => p.address === prop.address && p.name === prop.name)) {
      pastedProperties.push(prop);
    }
  });

  renderPastedProperties();
  pasteTextarea.value = "";
  updateButtonState();
});

function parsePropertyText(text) {
  const results = [];

  // 物件ブロックを分割するための改善されたロジック
  // 「部屋番号」を含む行を見つけて、その前にある物件名と一緒に分割
  // 各物件は「物件名 部屋番号：XXX」というパターンで始まる
  
  // 全角数字を半角に変換する関数
  const toHalfWidth = (str) => {
    return str.replace(/[０-９]/g, (s) => String.fromCharCode(s.charCodeAt(0) - 0xFEE0));
  };

  // テキストを正規化（全角数字を半角に変換）
  const normalizedText = toHalfWidth(text);
  
  // 「部屋番号」を含む行をマーカーとして、テキストを分割
  // 物件名 + 部屋番号：XXX のパターンを探す
  const propertyPattern = /([^\n]+部屋番号[：:]\s*[0-9０-９]+)/g;
  
  // すべての「部屋番号」行の位置を見つける
  const matches = [];
  let match;
  while ((match = propertyPattern.exec(text)) !== null) {
    matches.push({
      index: match.index,
      text: match[0]
    });
  }

  // マッチがない場合は空配列を返す
  if (matches.length === 0) {
    // 従来のパーサーを試す（フォールバック）
    const lines = text.split('\n').filter(l => l.trim());
    if (lines.length > 0) {
      const property = parsePropertyBlock(text);
      if (property) {
        results.push(property);
      }
    }
    return results;
  }

  // 各物件ブロックを抽出
  for (let i = 0; i < matches.length; i++) {
    const startIndex = matches[i].index;
    const endIndex = (i + 1 < matches.length) ? matches[i + 1].index : text.length;
    const block = text.substring(startIndex, endIndex).trim();
    
    if (block) {
      const property = parsePropertyBlock(block);
      if (property) {
        results.push(property);
      }
    }
  }

  return results;
}

function parsePropertyBlock(block) {
  const lines = block.split('\n').map(l => l.trim()).filter(l => l);

  if (lines.length < 2) return null;

  // 全角数字を半角に変換
  const toHalfWidth = (str) => {
    return str.replace(/[０-９]/g, (s) => String.fromCharCode(s.charCodeAt(0) - 0xFEE0));
  };

  let name = "";
  let roomNumber = "";
  let address = "";
  let city = "";
  let nearbyStations = [];
  let area = "";
  let adFee = 0;
  let monthlyFee = 0;
  let inStationsSection = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const normalizedLine = toHalfWidth(line);

    // Property name with room number - improved pattern
    // 「物件名 部屋番号：XXX」または「物件名 部屋番号:XXX」
    if (line.includes("部屋番号") && !name) {
      const match = line.match(/(.+?)\s*部屋番号[：:]\s*([0-9０-９]+)/);
      if (match) {
        name = match[1].trim();
        roomNumber = toHalfWidth(match[2].trim());
      }
    }

    // Address - typically starts with 東京都, 神奈川県, etc.
    if (!address && (line.startsWith("東京都") || line.startsWith("神奈川県") || 
        line.startsWith("埼玉県") || line.startsWith("千葉県"))) {
      address = line;
    }

    // City/Ward info (杉並区, 東京都 のようなパターン)
    if (line.match(/[区市町村],?\s*東京都/)) {
      city = line;
    }

    // Nearby Stations section start
    if (line === "Nearby Stations:") {
      inStationsSection = true;
      continue;
    }

    // Parse stations in Nearby Stations section
    if (inStationsSection) {
      // 駅セクションを終了する条件
      if (line.includes(':') || line.match(/^(Area|Ad Fee|Monthly Fee|Preview|Web|View|Favorite)/i) ||
          line.match(/^[0-9]+\.?[0-9]*m²$/) || line.match(/^[1-9][LDKR]/)) {
        inStationsSection = false;
      } else if (line.length > 0 && line.length < 30 && !line.match(/^[0-9]/) && 
                 !line.match(/^[1-9][LDKR]/) && line !== roomNumber) {
        // 駅名として追加（重複チェック付き）
        const stationName = line.trim();
        if (stationName && !nearbyStations.some(s => s.name === stationName)) {
          nearbyStations.push({ name: stationName, line: "Unknown", walk: 5 });
        }
        continue;
      }
    }

    // Area (28.83m² のようなパターン)
    const areaMatch = normalizedLine.match(/(\d+\.?\d*)m²/);
    if (areaMatch && !area) {
      area = areaMatch[1] + "m²";
    }

    // Ad Fee (¥ 266,000 のようなパターン)
    if (line.includes("Ad Fee")) {
      // 次の行または同じ行から金額を取得
      const feeMatch = normalizedLine.match(/[¥￥]\s*([\d,]+)/);
      if (feeMatch) {
        adFee = parseInt(feeMatch[1].replace(/,/g, ''));
      } else if (i + 1 < lines.length) {
        const nextLine = toHalfWidth(lines[i + 1]);
        const nextMatch = nextLine.match(/[¥￥]\s*([\d,]+)/);
        if (nextMatch) {
          adFee = parseInt(nextMatch[1].replace(/,/g, ''));
        }
      }
    }

    // Monthly Fee (¥ 148,000 のようなパターン)
    if (line.includes("Monthly Fee")) {
      const feeMatch = normalizedLine.match(/[¥￥]\s*([\d,]+)/);
      if (feeMatch) {
        monthlyFee = parseInt(feeMatch[1].replace(/,/g, ''));
      } else if (i + 1 < lines.length) {
        const nextLine = toHalfWidth(lines[i + 1]);
        const nextMatch = nextLine.match(/[¥￥]\s*([\d,]+)/);
        if (nextMatch) {
          monthlyFee = parseInt(nextMatch[1].replace(/,/g, ''));
        }
      }
    }
  }

  // Generate full name with room number
  const fullName = roomNumber ? `${name} ${roomNumber}` : name;

  // 物件名がない場合はnullを返す
  if (!fullName || fullName.trim() === "") return null;
  
  // 住所がない場合でも、物件名があればOK（住所は「Unknown」にする）
  if (!address) {
    address = "住所未設定";
  }

  // Generate unique ID with timestamp and random string for uniqueness
  const id = `pasted-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  return {
    id,
    name: fullName,
    buildingName: name,
    address: address,
    city: city || "Tokyo",
    rent: monthlyFee,
    ad_fee: adFee,
    expected_sales: { total: adFee + monthlyFee },
    nearby_stations: nearbyStations.length > 0 ? nearbyStations : [{ name: "Unknown", line: "Unknown", walk: 5 }],
    requires_key_pickup: "no",
    customer_score: 3,
    isPasted: true
  };
}

function renderPastedProperties() {
  pastedPropertyGrid.innerHTML = "";

  pastedProperties.forEach((property) => {
    const label = document.createElement("label");
    label.className = "property-card pasted-property";
    label.htmlFor = `property-${property.id}`;

    const stationInfo = property.nearby_stations[0]
      ? `${property.nearby_stations[0].name}`
      : "Unknown station";

    label.innerHTML = `
      <input
        type="checkbox"
        class="property-card__checkbox"
        id="property-${property.id}"
        data-property="${property.id}"
        aria-label="Select ${property.name}"
        checked
      />
      <button class="remove-pasted-btn" data-id="${property.id}" aria-label="Remove property">×</button>
      <div class="property-card__image pasted">
        <span>${property.buildingName}</span>
      </div>
      <div class="property-card__details">
        <h3>${property.name}</h3>
        <p>${property.address}</p>
        <p class="property-card__rent">${formatRent(property.rent)} / month</p>
      </div>
      <div class="property-card__meta">
        <span>${stationInfo}</span>
        <span>Ad: ${formatRent(property.ad_fee)}</span>
      </div>
    `;

    const checkbox = label.querySelector("input");
    checkbox.addEventListener("change", updateButtonState);
    pastedCheckboxMap.set(property.id, checkbox);

    const removeBtn = label.querySelector(".remove-pasted-btn");
    removeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      removePastedProperty(property.id);
    });

    pastedPropertyGrid.appendChild(label);
  });

  updateButtonState();
}

function removePastedProperty(id) {
  const index = pastedProperties.findIndex(p => p.id === id);
  if (index > -1) {
    pastedProperties.splice(index, 1);
    pastedCheckboxMap.delete(id);
    renderPastedProperties();
  }
}

sendBtn.addEventListener("click", async () => {
  const selected = getSelectedProperties();
  const homeLocationData = getHomeLocation();

  if (!selected.length) {
    scheduleOutput.innerHTML = `<p>Select a couple of homes to generate a mock run-of-show.</p>`;
    return;
  }

  if (!homeLocationData.address) {
    alert("出発駅/場所を選択してください。");
    return;
  }

  const homeDisplayName = homeLocationData.name || homeLocationData.address;
  const linesInfo = homeLocationData.lines?.length > 0 
    ? ` (${homeLocationData.lines.join(", ")})` 
    : "";

  renderStatus(
    `${selected.length}件の物件のルートを計算中...`,
    `出発地: ${homeDisplayName}${linesInfo}`,
    { loading: true }
  );

  // Create a HOME property object with station details
  const homeProperty = {
    name: `START - ${homeDisplayName}`,
    address: homeLocationData.address,
    is_home: true,
    requires_key_pickup: "no",
    nearby_stations: homeLocationData.lines?.map(line => ({
      name: homeLocationData.name,
      line: line,
      walk: 0
    })) || [],
    expected_sales: { total: 0 },
    customer_score: 0,
    station_info: {
      name: homeLocationData.name,
      name_en: homeLocationData.nameEn,
      lines: homeLocationData.lines,
      note: homeLocationData.note
    }
  };

  // Add HOME to the properties list
  const allProperties = [homeProperty, ...selected.map(formatPropertyForWebhook)];

  // Get viewing start time from input
  const viewingStartTime = viewingStartTimeInput.value
    ? new Date(viewingStartTimeInput.value).toISOString()
    : new Date().toISOString();

  const payload = {
    viewing_date: new Date().toISOString().split("T")[0],
    viewing_start_time: viewingStartTime,
    properties: allProperties
  };

  sendBtn.disabled = true;
  const previousLabel = sendBtn.textContent;
  sendBtn.textContent = "Sending...";

  try {
    const response = await fetch("/api/itinerary", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });
    const result = await safeJson(response);

    if (response.ok && result.success) {
      const remoteBody = parseRemoteBody(result.remoteBody);
      
      // === ASYNC POLLING LOGIC ===
      // If the backend returns a Job ID (status: 'queued' or 'processing'),
      // start polling for the final result.
      if (remoteBody && (remoteBody.status === 'queued' || remoteBody.status === 'processing') && remoteBody.jobId) {
          renderStatus("Job Started", `Optimizer is working (Job ID: ${remoteBody.jobId}). waiting for results...`, { loading: true });
          await pollForResults(remoteBody.jobId);
      } else {
          // Standard synchronous response
          renderTimeline(remoteBody);
      }
    } else {
      const message = result?.error || "Planner service returned an unexpected response.";
      renderStatus("Unable to confirm planner response.", message);
    }
  } catch (error) {
    console.error(error);
    renderStatus("Unable to reach the backend. Please try again in a moment.");
  } finally {
    sendBtn.disabled = getSelectedProperties().length === 0;
    sendBtn.textContent = previousLabel;
  }
});

async function pollForResults(jobId) {
    const maxAttempts = 60; // 3 minutes (3s interval)
    let attempt = 0;

    const interval = setInterval(async () => {
        attempt++;
        if (attempt > maxAttempts) {
            clearInterval(interval);
            renderStatus("Timeout", "Job took too long to complete.");
            return;
        }

        try {
            const res = await fetch(`/api/poll?jobId=${jobId}`);
            const data = await safeJson(res);
            
            if (data.status === 'completed' || data.status === 'done') {
                clearInterval(interval);
                // Use the 'output' or 'result' field from the polling response
                renderTimeline(data.output || data.result || data);
            } else if (data.status === 'failed') {
                clearInterval(interval);
                renderStatus("Job Failed", data.error || "Unknown error occurred during processing.");
            } else {
                // Still processing... update status text every few seconds if desired
                console.log(`Polling attempt ${attempt}: ${data.status}`);
            }
        } catch (e) {
            console.error("Polling error", e);
        }
    }, 3000);
}

function parseRemoteBody(body) {
    if (typeof body === 'string') {
        try { return JSON.parse(body); } catch (e) { return body; }
    }
    return body;
}

function renderProperties() {
  properties.forEach((property) => {
    const label = document.createElement("label");
    label.className = "property-card";
    label.htmlFor = `property-${property.id}`;
    label.innerHTML = `
      <input
        type="checkbox"
        class="property-card__checkbox"
        id="property-${property.id}"
        data-property="${property.id}"
        aria-label="Select ${property.name}"
      />
      <div class="property-card__image">
        <span>${property.buildingName}</span>
      </div>
      <div class="property-card__details">
        <h3>${property.name}</h3>
        <p>${property.address}</p>
        <p class="property-card__rent">${formatRent(property.rent)} / month</p>
      </div>
      <div class="property-card__meta">
        <span>${property.nearby_stations[0].name} (${property.nearby_stations[0].walk}m)</span>
        <span>Rev: ${formatRent(property.expected_sales.total)}</span>
      </div>
    `;

    const checkbox = label.querySelector("input");
    checkbox.addEventListener("change", updateButtonState);
    checkboxMap.set(property.id, checkbox);
    propertyGrid.appendChild(label);
  });
}

function updateButtonState() {
  sendBtn.disabled = getSelectedProperties().length === 0;
}

function getSelectedProperties() {
  const fromPreset = properties.filter((property) => checkboxMap.get(property.id)?.checked);
  const fromPasted = pastedProperties.filter((property) => pastedCheckboxMap.get(property.id)?.checked);
  return [...fromPreset, ...fromPasted];
}

function formatRent(amount) {
  return new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
    maximumFractionDigits: 0
  }).format(amount);
}

function formatPropertyForWebhook(property) {
  return {
    name: property.name,
    address: property.address,
    expected_sales: property.expected_sales,
    requires_key_pickup: property.requires_key_pickup,
    nearby_stations: property.nearby_stations
  };
}

async function safeJson(response) {
  try {
    return await response.json();
  } catch (error) {
    return {};
  }
}

function renderStatus(title, bodyText = "", options = {}) {
  scheduleOutput.innerHTML = "";

  const titleEl = document.createElement("p");
  titleEl.textContent = title;
  titleEl.className = options.loading ? "loading-indicator" : "itinerary__meta";
  scheduleOutput.appendChild(titleEl);

  if (bodyText) {
    const block = document.createElement("div");
    block.className = "response-block";
    block.textContent = bodyText;
    scheduleOutput.appendChild(block);
  }
}

/**
 * Parses strict Markdown output from the AI and renders a nice timeline.
 */
function renderTimeline(markdown) {
  scheduleOutput.innerHTML = "";

  const container = document.createElement("div");
  container.className = "timeline-container";

  try {
    if (typeof markdown !== 'string') {
      markdown = markdown.output || JSON.stringify(markdown, null, 2);
    }
    if (markdown.trim().startsWith('{')) {
        try {
            const parsed = JSON.parse(markdown);
            if (parsed.output) markdown = parsed.output;
            else if (parsed.text) markdown = parsed.text;
        } catch (e) {}
    }
    markdown = markdown.replace(/\\n/g, '\n');
    markdown = markdown.replace(/^```[a-z]*\s*/i, '').replace(/\s*```$/, '').trim();

    // Store the markdown for copy functionality
    currentItineraryMarkdown = markdown;
    copyItineraryBtn.disabled = false;

    const lines = markdown.split("\n");
    let html = "";
    let currentBlockType = null; // 'item', 'summary', or null
    
    // Helper to close blocks safely
    const closeCurrentBlock = () => {
        if (currentBlockType === 'item') {
            html += `</div></div>`; // Close .timeline-content and .timeline-item
        } else if (currentBlockType === 'summary') {
            html += `</div>`; // Close .timeline-summary
        }
        currentBlockType = null;
    };

    lines.forEach(line => {
      line = line.trim();
      if (!line) return;

      // 1. Scenario Header (# Scenario 1...)
      if (line.startsWith("# ")) {
          closeCurrentBlock();
          const title = line.replace("# ", "");
          // Render a big separator/title for the scenario
          html += `<div class="scenario-header"><h2>${title}</h2></div>`;
      } 
      // 2. Timeline Item (### Time)
      else if (line.startsWith("### ")) {
          closeCurrentBlock();
          const time = line.replace("### ", "");
          html += `<div class="timeline-item">
                     <div class="timeline-time">${time}</div>
                     <div class="timeline-content">`;
          currentBlockType = 'item';
      } 
      // 3. Summary (## Summary)
      else if (line.startsWith("## ")) {
          closeCurrentBlock();
          html += `<div class="timeline-summary"><h3>${line.replace("## ", "")}</h3>`;
          currentBlockType = 'summary';
      } 
      // 4. Separator (---)
      else if (line === "---") {
          // Ignore or treat as spacer
      } 
      // 5. Content lines
      else {
          if (currentBlockType === 'item') {
             // Handle inner content
             if (line.startsWith("**") && !line.startsWith("- **")) {
                 const title = line.replace(/\*\*/g, "");
                 html += `<h4 class="timeline-title">${title}</h4>`;
             } else if (line.startsWith("- **")) {
                 const content = line.replace("- **", "").replace("**: ", ": ");
                 const [label, val] = content.split(": ");
                 html += `<div class="timeline-detail"><span class="timeline-label">${label}</span> <span class="timeline-value">${val || ""}</span></div>`;
             } else if (line.startsWith("*") && line.endsWith("*")) {
                 const note = line.replace(/\*/g, "");
                 html += `<p class="timeline-note">${note}</p>`;
             } else {
                 html += `<p class="timeline-text">${line}</p>`;
             }
          } else if (currentBlockType === 'summary') {
             // Handle summary content
             html += `<p class="timeline-text">${line}</p>`;
          }
      }
    });

    closeCurrentBlock(); // Close any remaining block at end

    if (!html.trim()) {
        console.warn("Timeline parsing produced empty HTML. Falling back to raw text.");
        html = `<div class="response-block">${markdown}</div>`;
    }

    container.innerHTML = html;
    scheduleOutput.appendChild(container);

  } catch (error) {
    console.error("Error rendering timeline:", error);
    scheduleOutput.innerHTML = `<div class="response-block">${markdown}</div>`;
  }
}
