const rawData = [
  {
    "SR.NO ": 1,
    "HOTEL NAME": "Dr. Babasaheb Ambedkar Mahavidyalaya      (Tournament Venue)",
    "URL": "https://maps.app.goo.gl/1LYL263g9Q3PqnvbA"
  },
  {
    "SR.NO ": 2,
    "HOTEL NAME": "Arogya bhavan hostel ",
    "PRICE ": "300/Bed ",
    "URL": "https://maps.app.goo.gl/UxaxngupCnKhyiVc6",
    "Hotel Distance Away from Tournament location": "4km "
  },
  {
    "SR.NO ": 3,
    "HOTEL NAME": "Shree Ekvira Devi Sansthan Bhakat Niwas",
    "CONTACT NO ": 7947106519,
    "PRICE ": "100/night",
    "URL": "https://maps.app.goo.gl/7LauK63H4SCRo2tN8",
    "Hotel Distance Away from Tournament location": "4km"
  },
  {
    "SR.NO ": 4,
    "HOTEL NAME": "Gadge Baba Hall",
    "PRICE ": "100/night ",
    "URL": "https://maps.app.goo.gl/eF39CPrvrNuu5KL38",
    "Hotel Distance Away from Tournament location": "6.8km "
  },
  {
    "SR.NO ": 5,
    "HOTEL NAME": "Hotel Shatayu Grand",
    "CONTACT NO ": 8788155596,
    "PRICE ": "800-1.5k/night ",
    "URL": "https://maps.app.goo.gl/e5YBHntMPbZvDkvo9",
    "Hotel Distance Away from Tournament location": "7.8km"
  },
  {
    "SR.NO ": 6,
    "HOTEL NAME": "Hariganga’s The Lake Attitude",
    "CONTACT NO ": 7350020681,
    "PRICE ": "4 - 4.5/night ",
    "URL": "https://maps.app.goo.gl/VfNg49iDeyMoUhLs8",
    "Hotel Distance Away from Tournament location": "2.7km"
  },
  {
    "SR.NO ": 7,
    "HOTEL NAME": "Milan Palace",
    "CONTACT NO ": 1246201126,
    "PRICE ": "3 - 3.5k/night ",
    "URL": "https://maps.app.goo.gl/avwZubZzTTQc27zV8",
    "Hotel Distance Away from Tournament location": "3.9km"
  },
  {
    "SR.NO ": 8,
    "HOTEL NAME": "Jai Bharat lodge/Hotel",
    "CONTACT NO ": 7212675241,
    "PRICE ": "200/bed ",
    "URL": "https://maps.app.goo.gl/rKtbE3tfnL9EHpxXA",
    "Hotel Distance Away from Tournament location": "4.4km"
  },
  {
    "SR.NO ": 9,
    "HOTEL NAME": "Hotel Relish Residency",
    "CONTACT NO ": 7212566545,
    "PRICE ": "1 - 2k/night ",
    "URL": "https://maps.app.goo.gl/him4YAUZU73nbhYp9",
    "Hotel Distance Away from Tournament location": "4.1km"
  },
  {
    "SR.NO ": 10,
    "HOTEL NAME": "Hotel Maharaja",
    "CONTACT NO ": 7823028176,
    "PRICE ": "600-1k/night ",
    "URL": "https://maps.app.goo.gl/497AJyW1GiQJEjjC6",
    "Hotel Distance Away from Tournament location": "4.5km"
  },
  {
    "SR.NO ": 11,
    "HOTEL NAME": "Hotel R K Emperial",
    "CONTACT NO ": 6376007750,
    "PRICE ": "1-2k/night ",
    "URL": "https://maps.app.goo.gl/5x2Tmi31d93br18R8",
    "Hotel Distance Away from Tournament location": "4km"
  },
  {
    "SR.NO ": 12,
    "HOTEL NAME": "The Prime Park",
    "CONTACT NO ": 7066006757,
    "PRICE ": "3k-4k / night ",
    "URL": "https://maps.app.goo.gl/BiAfShpxLdRvdiBh7",
    "Hotel Distance Away from Tournament location": "5.6km"
  },
  {
    "SR.NO ": 13,
    "HOTEL NAME": "Hotel Hindustan International",
    "CONTACT NO ": 7212575375,
    "PRICE ": "1-2k/night ",
    "URL": "https://maps.app.goo.gl/HSqfDDpqby6QuGPt8",
    "Hotel Distance Away from Tournament location": "5.5km"
  },
  {
    "SR.NO ": 14,
    "HOTEL NAME": "Hotel Sunrise Inn",
    "CONTACT NO ": 7212570911,
    "PRICE ": "1.3-2k/night ",
    "URL": "https://maps.app.goo.gl/zd81kRSezpmA69Rc9",
    "Hotel Distance Away from Tournament location": "4.2km "
  },
  {
    "SR.NO ": 15,
    "HOTEL NAME": "Hotel Monarch Luxury      (Dormitory available)",
    "CONTACT NO ": 7212565652,
    "PRICE ": "1.4 - 2k/night  (500) ",
    "URL": "https://maps.app.goo.gl/1RtRFhBJ6D7sHtaW9",
    "Hotel Distance Away from Tournament location": "4.4km"
  },
  {
    "SR.NO ": 16,
    "HOTEL NAME": "Hotel Vandu International",
    "CONTACT NO ": 7212672190,
    "PRICE ": "1.2k/night ",
    "URL": "https://maps.app.goo.gl/DFyq4SQMaNnEJeEr7",
    "Hotel Distance Away from Tournament location": "3.3km "
  },
  {
    "SR.NO ": 17,
    "HOTEL NAME": "Hotel shrihari",
    "CONTACT NO ": 7212566071,
    "PRICE ": "500-1k/night ",
    "URL": "https://maps.app.goo.gl/3xuXzPdeAQAgG31D7",
    "Hotel Distance Away from Tournament location": "3.4km"
  },
  {
    "SR.NO ": 18,
    "HOTEL NAME": "Hotel Ramgiri International",
    "CONTACT NO ": 9421607316,
    "PRICE ": "1.2 - 1.6k/night",
    "URL": "https://maps.app.goo.gl/PJZLTkwTbu8PQ4Ak8",
    "Hotel Distance Away from Tournament location": "3.4km"
  },
  {
    "SR.NO ": 19,
    "HOTEL NAME": "Athena Lounge & Bar",
    "CONTACT NO ": 7083977779,
    "PRICE ": "1k-2k/night ",
    "URL": "https://maps.app.goo.gl/uZWwJgjpq9ZTVXnM8",
    "Hotel Distance Away from Tournament location": "3.7km"
  },
  {
    "SR.NO ": 20,
    "HOTEL NAME": "The Grand Mehfil",
    "CONTACT NO ": 9021160000,
    "PRICE ": "4k-5k/ night ",
    "URL": "https://maps.app.goo.gl/Fn8BsgW7jLZosbRx9",
    "Hotel Distance Away from Tournament location": "2.9km"
  },
  {
    "SR.NO ": 21,
    "HOTEL NAME": "Hotel Centre Point Amravati",
    "CONTACT NO ": 9766923456,
    "PRICE ": "2k-3k / night ",
    "URL": "https://maps.app.goo.gl/MR6k5EGMoZAfyjFJA",
    "Hotel Distance Away from Tournament location": "2.6km"
  },
  {
    "SR.NO ": 22,
    "HOTEL NAME": "Hotel milan palace",
    "CONTACT NO ": 9764251212,
    "PRICE ": "3-3.5k/night ",
    "URL": "https://maps.app.goo.gl/13hvjDK6qvf1J4xf7",
    "Hotel Distance Away from Tournament location": "3.6km"
  },
  {
    "SR.NO ": 23,
    "HOTEL NAME": "Empire Stay",
    "CONTACT NO ": 9503180123,
    "PRICE ": "3k / night ",
    "URL": "https://maps.app.goo.gl/hLZKz1DWZWZZM92s7",
    "Hotel Distance Away from Tournament location": "3.4km"
  },
  {
    "SR.NO ": 24,
    "HOTEL NAME": "Shri Harichand Hotel",
    "CONTACT NO ": 9270467779,
    "PRICE ": "3k-4k / night ",
    "URL": "https://maps.app.goo.gl/QFhe4wyv2VEvKuND7",
    "Hotel Distance Away from Tournament location": "4.9km"
  },
  {
    "SR.NO ": 25,
    "HOTEL NAME": "Hotel Royal Inn",
    "CONTACT NO ": 9763877930,
    "PRICE ": "2k/ night ",
    "URL": "https://maps.app.goo.gl/eEfrecwkh7PuLpf99",
    "Hotel Distance Away from Tournament location": "3.8km"
  },
  {
    "SR.NO ": 26,
    "HOTEL NAME": "SKY LEAF INN",
    "CONTACT NO ": 8669955022,
    "PRICE ": "2k-3k/ night ",
    "URL": "https://maps.app.goo.gl/GgaLpR23HiVd6Azd9",
    "Hotel Distance Away from Tournament location": "5.7km"
  },
  {
    "SR.NO ": 27,
    "HOTEL NAME": "The Monarq Hotel",
    "CONTACT NO ": 8007986233,
    "PRICE ": "3k/nigbht ",
    "URL": "https://maps.app.goo.gl/pRQCbLNfGvwmArZw8",
    "Hotel Distance Away from Tournament location": "4.4km"
  },
  {
    "SR.NO ": 28,
    "HOTEL NAME": "Hotel Aurtus",
    "CONTACT NO ": 8956554600,
    "PRICE ": "2-3.5k/ night ",
    "URL": "https://maps.app.goo.gl/1JJ7G19k7ZDsaaXd9",
    "Hotel Distance Away from Tournament location": "3.5km  "
  },
  {
    "SR.NO ": 29,
    "HOTEL NAME": "Hotel Grace Inn",
    "CONTACT NO ": 7212564147,
    "PRICE ": "2-2.5k / night ",
    "URL": "https://maps.app.goo.gl/de8mUfHARgiZCUQn9",
    "Hotel Distance Away from Tournament location": "3.4km"
  },
  {
    "SR.NO ": 30,
    "HOTEL NAME": "Hotel Adarsh Desi Vilayti",
    "CONTACT NO ": 8888844418,
    "PRICE ": "3k/night ",
    "URL": "https://maps.app.goo.gl/z8aU4S56SWZTPmD36",
    "Hotel Distance Away from Tournament location": "4.6km"
  },
  {
    "SR.NO ": 31,
    "HOTEL NAME": "Hotel Excel Executive",
    "CONTACT NO ": 9422669495,
    "PRICE ": "1.5-2k / night ",
    "URL": "https://maps.app.goo.gl/x1rRCLxJRJ65ZgL36",
    "Hotel Distance Away from Tournament location": "4.2km"
  },
  {
    "SR.NO ": 32,
    "HOTEL NAME": "Hotel Tourist",
    "CONTACT NO ": 8956777088,
    "PRICE ": "1-2k/ night ",
    "URL": "https://maps.app.goo.gl/hs4Kqd9n23qWvXpM8",
    "Hotel Distance Away from Tournament location": "4.4km"
  },
  {
    "SR.NO ": 33,
    "HOTEL NAME": "Hotel Radhey Inn",
    "CONTACT NO ": 7212671234,
    "PRICE ": "2-3k/ night ",
    "URL": "https://maps.app.goo.gl/S9fa28a2wWdfYsWq6",
    "Hotel Distance Away from Tournament location": "3.5km "
  },
  {
    "SR.NO ": 34,
    "HOTEL NAME": "Hotel Amba",
    "CONTACT NO ": 9423915357,
    "PRICE ": "1-2k/ night ",
    "URL": "https://maps.app.goo.gl/JhBW5TuiDCBHAPz67",
    "Hotel Distance Away from Tournament location": "4.2km"
  },
  {
    "SR.NO ": 35,
    "HOTEL NAME": "Hotel Indrapuri",
    "CONTACT NO ": 7499692079,
    "PRICE ": "1 - 1.5k / night ",
    "URL": "https://maps.app.goo.gl/4KFukU1R4vwJq43AA",
    "Hotel Distance Away from Tournament location": "3.3km "
  },
  {
    "SR.NO ": 36,
    "HOTEL NAME": "Hotel Neelam",
    "CONTACT NO ": 7498482355,
    "PRICE ": "2 - 3.5 k/ night ",
    "URL": "https://maps.app.goo.gl/A7HwrnAB9NtKEZtc6",
    "Hotel Distance Away from Tournament location": "3.9km"
  },
  {
    "SR.NO ": 37,
    "HOTEL NAME": "Hotel Imperia",
    "CONTACT NO ": 7212560242,
    "PRICE ": "1 - 2.5k/ night ",
    "URL": "https://maps.app.goo.gl/RNGrtM3BggEDeKsr5",
    "Hotel Distance Away from Tournament location": "4.3km"
  },
  {
    "SR.NO ": 38,
    "HOTEL NAME": "Hotel Amrapali",
    "CONTACT NO ": 8806669010,
    "PRICE ": "500/night",
    "URL": "https://maps.app.goo.gl/CjrYgKUY2xq4m66y8",
    "Hotel Distance Away from Tournament location": "5km"
  },
  {
    "SR.NO ": 39,
    "HOTEL NAME": "Hotel Rajdhani",
    "CONTACT NO ": 9322367689,
    "PRICE ": "1 - 2k/ night ",
    "URL": "https://maps.app.goo.gl/VoVBqbyYSAw2TbVs8",
    "Hotel Distance Away from Tournament location": "4km"
  },
  {
    "SR.NO ": 40,
    "HOTEL NAME": "Capital O Hotel Devamrit",
    "CONTACT NO ": 1244330578,
    "PRICE ": "2 - 3k/night ",
    "URL": "https://maps.app.goo.gl/Jsyx3Yrf86TEwGBk6",
    "Hotel Distance Away from Tournament location": "4km"
  },
  {
    "SR.NO ": 41,
    "HOTEL NAME": "Hotel VSM International",
    "CONTACT NO ": 7212551726,
    "PRICE ": "1  -  2.5k/night ",
    "URL": "https://maps.app.goo.gl/4nA8fXEA1fSV4UNr7",
    "Hotel Distance Away from Tournament location": "3.7km "
  },
  {
    "SR.NO ": 42,
    "HOTEL NAME": "Hotel Shripad Continental",
    "CONTACT NO ": 9673860000,
    "PRICE ": "2 - 2.5k/night ",
    "URL": "https://maps.app.goo.gl/tehgPWS93RfRprq29",
    "Hotel Distance Away from Tournament location": "5.8km "
  },
  {
    "SR.NO ": 43,
    "HOTEL NAME": "Hotel Girnar",
    "CONTACT NO ": 8446697777,
    "PRICE ": "1 - 1.5k/night ",
    "URL": "https://maps.app.goo.gl/8Q7VGnWJTtK3eqUB8",
    "Hotel Distance Away from Tournament location": "3.7km"
  },
  {
    "SR.NO ": 44,
    "HOTEL NAME": "Tirumala Hotel Amravati",
    "CONTACT NO ": 9359067585,
    "PRICE ": "1.7k/night",
    "URL": "https://maps.app.goo.gl/UaSe5Rgb4SrRSJ8e9",
    "Hotel Distance Away from Tournament location": "3.8 km "
  },
  {
    "SR.NO ": 45,
    "HOTEL NAME": "Hotel Elements",
    "CONTACT NO ": 9028231146,
    "PRICE ": "3 - 3.5k/night ",
    "URL": "https://maps.app.goo.gl/c9ZxoSBPUsNFSgTs6",
    "Hotel Distance Away from Tournament location": "3.3km "
  },
  {
    "SR.NO ": 46,
    "HOTEL NAME": "Hotel Mehfil INN",
    "CONTACT NO ": 7212663092,
    "PRICE ": "3 - 4 k/ night ",
    "URL": "https://maps.app.goo.gl/rFSLX9t8x4ExxYXw9",
    "Hotel Distance Away from Tournament location": "3.8 km "
  },
  {
    "SR.NO ": 47,
    "HOTEL NAME": "Up & Above",
    "CONTACT NO ": 7767945777,
    "PRICE ": "2 - 3.7k/night ",
    "URL": "https://maps.app.goo.gl/Gg9zL7PHjX5GuLZD9",
    "Hotel Distance Away from Tournament location": "3.2km "
  },
  {
    "SR.NO ": 48,
    "HOTEL NAME": "Treebo Baby Pearl",
    "CONTACT NO ": 9322800100,
    "PRICE ": "1 - 1.5k/night ",
    "URL": "https://maps.app.goo.gl/tAveKfrDn4uGdB2ZA",
    "Hotel Distance Away from Tournament location": "8.6 km "
  },
  {
    "SR.NO ": 49,
    "HOTEL NAME": "Hotel Gouri inn",
    "CONTACT NO ": 9561098550,
    "PRICE ": "2 -3k/night ",
    "URL": "https://maps.app.goo.gl/8Qz6XWVnqbAELtvk8",
    "Hotel Distance Away from Tournament location": "6.8km "
  },
  {
    "SR.NO ": 50,
    "HOTEL NAME": "Hotel Rangoli Pearl",
    "CONTACT NO ": 7767807309,
    "PRICE ": "3 - 3.5k/night ",
    "URL": "https://maps.app.goo.gl/88N3QWRG1tV5dPHXA",
    "Hotel Distance Away from Tournament location": "3.5km  "
  },
  {
    "SR.NO ": 51,
    "HOTEL NAME": "Amravati city Inn Dormitory",
    "CONTACT NO ": 7378940641,
    "PRICE ": "150/Bed ",
    "URL": "https://maps.app.goo.gl/N6gL2pX22JmpQhsB7?g_st=aw",
    "Hotel Distance Away from Tournament location": "3.1km "
  },
  {
    "SR.NO ": 52,
    "HOTEL NAME": "Hotel shri Ambika ",
    "CONTACT NO ": 9422955802,
    "PRICE ": "750-1.5 k/night ",
    "URL": "https://maps.app.goo.gl/R9vX87ko8MXJZS1T9",
    "Hotel Distance Away from Tournament location": "3km  "
  },
  {
    "SR.NO ": 53,
    "HOTEL NAME": "Hotel pavailian ",
    "CONTACT NO ": 9511915119,
    "PRICE ": "1.5 - 3k/ night",
    "URL": "https://maps.app.goo.gl/v7uXZHTuq3oDahPw7",
    "Hotel Distance Away from Tournament location": "5km"
  },
  {
    "SR.NO ": 54,
    "HOTEL NAME": "Hotel Kalash  (Dormitory)",
    "CONTACT NO ": 8888657966,
    "PRICE ": "300-450 /- bed",
    "URL": "https://maps.app.goo.gl/f3TZDvj7C2X8SGFu9",
    "Hotel Distance Away from Tournament location": "4.4km"
  }
];

let allHotels = [];

document.addEventListener('DOMContentLoaded', () => {
    // Clean up keys and normalize data
    allHotels = rawData.map(hotel => {
        const name = hotel['HOTEL NAME'] || 'Unknown Hotel';
        const priceRaw = hotel['PRICE '] || 'Price not available';
        const distance = hotel['Hotel Distance Away from Tournament location'] || 'Unknown distance';
        const contact = hotel['CONTACT NO '] || '';
        const url = hotel['URL'] || '#';
        
        return {
            name,
            priceRaw,
            distance,
            contact,
            url,
            priceCategory: categorizePrice(priceRaw)
        };
    });
    
    renderHotels(allHotels);
    
    document.getElementById('priceFilter').addEventListener('change', (e) => {
        const category = e.target.value;
        if (category === 'all') {
            renderHotels(allHotels);
        } else {
            const filtered = allHotels.filter(h => h.priceCategory === category);
            renderHotels(filtered);
        }
    });
});

function categorizePrice(priceStr) {
    if (!priceStr || priceStr === 'Price not available') return 'unknown';
    
    let str = priceStr.toLowerCase();
    
    // Extract all potential numbers
    const matches = str.match(/\d+(\.\d+)?/g);
    if (!matches) return 'unknown';
    
    let maxVal = 0;
    
    // Check if there's a 'k' in the string to help with context
    const hasK = str.includes('k');
    
    for (let numStr of matches) {
        let val = parseFloat(numStr);
        
        // Check if this specific number is followed by 'k'
        const idx = str.indexOf(numStr);
        const nextChars = str.substring(idx + numStr.length, idx + numStr.length + 2).trim();
        const isFollowedByK = nextChars.startsWith('k');
        
        if (isFollowedByK || (val < 20 && hasK) || (val < 20 && !str.includes('bed') && !str.includes('100'))) {
             val = val * 1000;
        }
        
        if (val > maxVal) {
            maxVal = val;
        }
    }
    
    if (maxVal === 0) return 'unknown';
    if (maxVal < 500) return 'budget';
    if (maxVal <= 1500) return 'standard';
    return 'premium';
}

function renderHotels(hotels) {
    const grid = document.getElementById('hotelsGrid');
    const countSpan = document.getElementById('resultsCount');
    
    countSpan.textContent = hotels.length;
    
    if (hotels.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <h3>No hotels found</h3>
                <p>Try adjusting your price filter.</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = hotels.map(hotel => `
        <div class="hotel-card">
            <div class="card-header">
                <h3 class="hotel-name" title="${hotel.name}">${hotel.name}</h3>
                <span class="hotel-distance">${hotel.distance}</span>
            </div>
            <div class="card-body">
                <div class="info-row">
                    <div class="info-icon">💰</div>
                    <div class="info-text">
                        <div class="info-label">Price</div>
                        <div class="info-value price-highlight">${hotel.priceRaw}</div>
                    </div>
                </div>
                
                ${hotel.contact ? `
                <div class="info-row">
                    <div class="info-icon">📞</div>
                    <div class="info-text">
                        <div class="info-label">Contact</div>
                        <div class="info-value">${hotel.contact}</div>
                    </div>
                </div>
                ` : ''}
            </div>
            <div class="card-footer">
                <a href="${hotel.url}" target="_blank" rel="noopener noreferrer" class="btn-map">View on Map</a>
            </div>
        </div>
    `).join('');
}
