// Uygulama başladığında varsayılan seçimleri tanımlıyoruz
let selectedMood = "mutlu"; // Seçili mod
let selectedType = "all";  // Seçili tür (Türkçe, Pop vb.)
let selectedTempo = "all"; // Seçili tempo (Hızlı, Yavaş vb.)

// Veri havuzu: Şarkıların özelliklerini barındıran nesne dizisi
const songs = [
    // MUTLU Şarkılar
    {mood:"mutlu", title:"Şımarık", artist:"Tarkan", type:"turkce", tempo:"hizli", icon:"💃"},
    {mood:"mutlu", title:"Kuzu Kuzu", artist:"Tarkan", type:"turkce", tempo:"hizli", icon:"🎉"},
    {mood:"mutlu", title:"Zalim", artist:"Yalın", type:"turkce", tempo:"orta", icon:"🌞"},
    {mood:"mutlu", title:"Aşkın Olayım", artist:"Simge", type:"turkce", tempo:"orta", icon:"✨"},
    {mood:"mutlu", title:"Bangır Bangır", artist:"Gülşen", type:"turkce", tempo:"hizli", icon:"🔥"},
    {mood:"mutlu", title:"Bi Tek Ben Anlarım", artist:"KÖFN", type:"turkce", tempo:"orta", icon:"💫"},
    {mood:"mutlu", title:"Hepsi Senin Mi?", artist:"Tarkan", type:"turkce", tempo:"hizli", icon:"🕺"},
    {mood:"mutlu", title:"Yakar Geçerim", artist:"Ajda Pekkan", type:"turkce", tempo:"hizli", icon:"🌟"},
    {mood:"mutlu", title:"Pırlanta", artist:"Nil Karaibrahimgil", type:"turkce", tempo:"hizli", icon:"🌈"},
    {mood:"mutlu", title:"Seviyorsun", artist:"Hande Yener", type:"turkce", tempo:"hizli", icon:"💖"},

    {mood:"mutlu", title:"Happy", artist:"Pharrell Williams", type:"pop", tempo:"hizli", icon:"😄"},
    {mood:"mutlu", title:"Levitating", artist:"Dua Lipa", type:"pop", tempo:"hizli", icon:"✨"},
    {mood:"mutlu", title:"Good as Hell", artist:"Lizzo", type:"pop", tempo:"orta", icon:"💪"},
    {mood:"mutlu", title:"CAN'T STOP THE FEELING!", artist:"Justin Timberlake", type:"pop", tempo:"hizli", icon:"🎵"},
    {mood:"mutlu", title:"Dancing Queen", artist:"ABBA", type:"pop", tempo:"hizli", icon:"🪩"},
    {mood:"mutlu", title:"Mr. Blue Sky", artist:"Electric Light Orchestra", type:"rock", tempo:"hizli", icon:"🌤️"},

    // HÜZÜNLÜ Şarkılar
    {mood:"huzunlu", title:"Gidemem", artist:"Sezen Aksu", type:"turkce", tempo:"yavas", icon:"💧"},
    {mood:"huzunlu", title:"Git", artist:"Sezen Aksu", type:"turkce", tempo:"yavas", icon:"🌧️"},
    {mood:"huzunlu", title:"Yalnız Çiçek", artist:"Aleyna Tilki", type:"turkce", tempo:"yavas", icon:"🥀"},
    {mood:"huzunlu", title:"Dünyadan Uzak", artist:"Pinhani", type:"turkce", tempo:"yavas", icon:"🌙"},
    {mood:"huzunlu", title:"Kendime Yalan Söyledim", artist:"Seksendört", type:"turkce", tempo:"orta", icon:"💔"},
    {mood:"huzunlu", title:"Beni Sen İnandır", artist:"Pinhani", type:"turkce", tempo:"yavas", icon:"🌫️"},
    {mood:"huzunlu", title:"Hoşçakal", artist:"Emre Aydın", type:"turkce", tempo:"yavas", icon:"🍂"},
    {mood:"huzunlu", title:"Aşk Bitti", artist:"Leyla The Band", type:"turkce", tempo:"yavas", icon:"🖤"},

    {mood:"huzunlu", title:"Someone Like You", artist:"Adele", type:"pop", tempo:"yavas", icon:"🌧️"},
    {mood:"huzunlu", title:"Lovely", artist:"Billie Eilish & Khalid", type:"pop", tempo:"yavas", icon:"🖤"},
    {mood:"huzunlu", title:"Fix You", artist:"Coldplay", type:"rock", tempo:"yavas", icon:"🕯️"},
    {mood:"huzunlu", title:"Let Her Go", artist:"Passenger", type:"pop", tempo:"yavas", icon:"🍂"},
    {mood:"huzunlu", title:"Before You Go", artist:"Lewis Capaldi", type:"pop", tempo:"yavas", icon:"🥺"},
    {mood:"huzunlu", title:"No Surprises", artist:"Radiohead", type:"rock", tempo:"yavas", icon:"🌫️"},

    // ENERJİK Şarkılar
    {mood:"enerjik", title:"Düm Tek Tek", artist:"Hadise", type:"turkce", tempo:"hizli", icon:"💃"},
    {mood:"enerjik", title:"Yolla", artist:"Tarkan", type:"turkce", tempo:"hizli", icon:"🚀"},
    {mood:"enerjik", title:"Acayipsin", artist:"Tarkan", type:"turkce", tempo:"hizli", icon:"🔥"},
    {mood:"enerjik", title:"Dansöz", artist:"Serdar Ortaç", type:"turkce", tempo:"hizli", icon:"🕺"},
    {mood:"enerjik", title:"Rakkas", artist:"Sezen Aksu", type:"turkce", tempo:"hizli", icon:"🎶"},
    {mood:"enerjik", title:"Salla", artist:"Atiye", type:"turkce", tempo:"hizli", icon:"💥"},
    {mood:"enerjik", title:"Şımarık", artist:"Tarkan", type:"turkce", tempo:"hizli", icon:"💃"},
    {mood:"enerjik", title:"Pırlanta", artist:"Nil Karaibrahimgil", type:"turkce", tempo:"hizli", icon:"🌈"},

    {mood:"enerjik", title:"Titanium", artist:"David Guetta ft. Sia", type:"electronic", tempo:"hizli", icon:"⚡"},
    {mood:"enerjik", title:"Blinding Lights", artist:"The Weeknd", type:"electronic", tempo:"hizli", icon:"🌃"},
    {mood:"enerjik", title:"Lose Yourself", artist:"Eminem", type:"hiphop", tempo:"hizli", icon:"🔥"},
    {mood:"enerjik", title:"Believer", artist:"Imagine Dragons", type:"rock", tempo:"hizli", icon:"🐉"},
    {mood:"enerjik", title:"Levels", artist:"Avicii", type:"electronic", tempo:"hizli", icon:"🎧"},
    {mood:"enerjik", title:"Uptown Funk", artist:"Mark Ronson ft. Bruno Mars", type:"pop", tempo:"hizli", icon:"🪩"},

    // ROMANTİK Şarkılar
    {mood:"romantik", title:"Her Şey Sensin", artist:"Yalın", type:"turkce", tempo:"yavas", icon:"💌"},
    {mood:"romantik", title:"Beni Çok Sev", artist:"Tarkan", type:"turkce", tempo:"yavas", icon:"❤️"},
    {mood:"romantik", title:"Aşk", artist:"Sertab Erener", type:"turkce", tempo:"orta", icon:"🌹"},
    {mood:"romantik", title:"Martılar", artist:"Edis", type:"turkce", tempo:"orta", icon:"🌊"},
    {mood:"romantik", title:"Kalbimin Tek Sahibine", artist:"İrem Derici", type:"turkce", tempo:"orta", icon:"💕"},
    {mood:"romantik", title:"İnci Tanem", artist:"Tarkan", type:"turkce", tempo:"yavas", icon:"✨"},
    {mood:"romantik", title:"Sevdanın Son Vuruşu", artist:"Tarkan", type:"turkce", tempo:"yavas", icon:"🥀"},
    {mood:"romantik", title:"Benim Ol", artist:"Edis", type:"turkce", tempo:"orta", icon:"🖤"},

    {mood:"romantik", title:"Perfect", artist:"Ed Sheeran", type:"pop", tempo:"yavas", icon:"🌹"},
    {mood:"romantik", title:"All of Me", artist:"John Legend", type:"pop", tempo:"yavas", icon:"🎹"},
    {mood:"romantik", title:"Lover", artist:"Taylor Swift", type:"pop", tempo:"yavas", icon:"💕"},
    {mood:"romantik", title:"Say You Won't Let Go", artist:"James Arthur", type:"pop", tempo:"yavas", icon:"❤️"},
    {mood:"romantik", title:"Until I Found You", artist:"Stephen Sanchez", type:"pop", tempo:"yavas", icon:"🌙"},
    {mood:"romantik", title:"Thinking Out Loud", artist:"Ed Sheeran", type:"pop", tempo:"orta", icon:"💫"},

    // SAKİN Şarkılar
    {mood:"sakin", title:"Beni Sen İnandır", artist:"Pinhani", type:"turkce", tempo:"yavas", icon:"🌿"},
    {mood:"sakin", title:"Dünyadan Uzak", artist:"Pinhani", type:"turkce", tempo:"yavas", icon:"🌙"},
    {mood:"sakin", title:"Bir Derdim Var", artist:"Mor ve Ötesi", type:"turkce", tempo:"orta", icon:"🕊️"},
    {mood:"sakin", title:"Hoşçakal", artist:"Emre Aydın", type:"turkce", tempo:"yavas", icon:"🍃"},
    {mood:"sakin", title:"Masum Değiliz", artist:"Sezen Aksu", type:"turkce", tempo:"orta", icon:"☁️"},
    {mood:"sakin", title:"Cevapsız Sorular", artist:"maNga", type:"turkce", tempo:"orta", icon:"🌫️"},
    {mood:"sakin", title:"Bu Akşam", artist:"Duman", type:"turkce", tempo:"yavas", icon:"🌆"},

    {mood:"sakin", title:"Yellow", artist:"Coldplay", type:"rock", tempo:"yavas", icon:"🌙"},
    {mood:"sakin", title:"Weightless", artist:"Marconi Union", type:"electronic", tempo:"yavas", icon:"🫧"},
    {mood:"sakin", title:"Clair de Lune", artist:"Claude Debussy", type:"klasik", tempo:"yavas", icon:"🌌"},
    {mood:"sakin", title:"Nuvole Bianche", artist:"Ludovico Einaudi", type:"klasik", tempo:"yavas", icon:"🎹"},
    {mood:"sakin", title:"Don't Know Why", artist:"Norah Jones", type:"jazz", tempo:"yavas", icon:"☕"},
    {mood:"sakin", title:"River Flows in You", artist:"Yiruma", type:"klasik", tempo:"yavas", icon:"💧"},

    // ODAKLI Şarkılar
    {mood:"odakli", title:"Benimle Oynama", artist:"Bülent Ortaçgil", type:"turkce", tempo:"orta", icon:"🎯"},
    {mood:"odakli", title:"İstanbul'da Sonbahar", artist:"Teoman", type:"turkce", tempo:"orta", icon:"🍂"},
    {mood:"odakli", title:"Bir Sana Bir De Bana", artist:"Mavi Gri", type:"turkce", tempo:"orta", icon:"📚"},
    {mood:"odakli", title:"Rüya", artist:"Madrigal", type:"turkce", tempo:"orta", icon:"🌙"},
    {mood:"odakli", title:"Seni Dert Etmeler", artist:"Madrigal", type:"turkce", tempo:"orta", icon:"💭"},

    {mood:"odakli", title:"Time", artist:"Hans Zimmer", type:"klasik", tempo:"orta", icon:"⏳"},
    {mood:"odakli", title:"Experience", artist:"Ludovico Einaudi", type:"klasik", tempo:"orta", icon:"🎯"},
    {mood:"odakli", title:"Nocturne Op. 9 No. 2", artist:"Frédéric Chopin", type:"klasik", tempo:"yavas", icon:"🕰️"},
    {mood:"odakli", title:"Cornfield Chase", artist:"Hans Zimmer", type:"klasik", tempo:"orta", icon:"🌌"},
    {mood:"odakli", title:"Midnight City", artist:"M83", type:"electronic", tempo:"orta", icon:"🌆"},
    {mood:"odakli", title:"Intro", artist:"The xx", type:"electronic", tempo:"orta", icon:"🖥️"},

    // NOSTALJİ Şarkılar
    {mood:"nostalji", title:"Gülpembe", artist:"Barış Manço", type:"turkce", tempo:"yavas", icon:"📻"},
    {mood:"nostalji", title:"Islak Islak", artist:"Cem Karaca", type:"turkce", tempo:"orta", icon:"🌧️"},
    {mood:"nostalji", title:"Resimdeki Gözyaşları", artist:"Cem Karaca", type:"turkce", tempo:"yavas", icon:"🖼️"},
    {mood:"nostalji", title:"Senden Daha Güzel", artist:"Duman", type:"turkce", tempo:"orta", icon:"🎸"},
    {mood:"nostalji", title:"Paramparça", artist:"Teoman", type:"turkce", tempo:"orta", icon:"💔"},
    {mood:"nostalji", title:"Yaz Yaz Yaz", artist:"Ajda Pekkan", type:"turkce", tempo:"hizli", icon:"✨"},
    {mood:"nostalji", title:"Fesuphanallah", artist:"Erkin Koray", type:"turkce", tempo:"orta", icon:"🎶"},
    {mood:"nostalji", title:"Sevda Çiçeği", artist:"Mor ve Ötesi", type:"turkce", tempo:"orta", icon:"🥀"},

    {mood:"nostalji", title:"Billie Jean", artist:"Michael Jackson", type:"pop", tempo:"hizli", icon:"🕺"},
    {mood:"nostalji", title:"Hotel California", artist:"Eagles", type:"rock", tempo:"orta", icon:"🏜️"},
    {mood:"nostalji", title:"Cheri Cheri Lady", artist:"Modern Talking", type:"pop", tempo:"orta", icon:"💿"},
    {mood:"nostalji", title:"Take On Me", artist:"a-ha", type:"pop", tempo:"hizli", icon:"📺"},
    {mood:"nostalji", title:"Bohemian Rhapsody", artist:"Queen", type:"rock", tempo:"orta", icon:"👑"},
    {mood:"nostalji", title:"Stayin' Alive", artist:"Bee Gees", type:"pop", tempo:"hizli", icon:"🪩"},

    // GÜÇLÜ Şarkılar
    {mood:"guclu", title:"Kendime Yalan Söyledim", artist:"Seksendört", type:"turkce", tempo:"orta", icon:"🔥"},
    {mood:"guclu", title:"Bir Derdim Var", artist:"Mor ve Ötesi", type:"turkce", tempo:"orta", icon:"⚡"},
    {mood:"guclu", title:"Cambaz", artist:"Mor ve Ötesi", type:"turkce", tempo:"hizli", icon:"🎸"},
    {mood:"guclu", title:"Helal Olsun", artist:"Duman", type:"turkce", tempo:"hizli", icon:"💪"},
    {mood:"guclu", title:"Haydi Gel İçelim", artist:"Yüksek Sadakat", type:"turkce", tempo:"hizli", icon:"🚀"},
    {mood:"guclu", title:"Kafama Göre", artist:"Athena", type:"turkce", tempo:"hizli", icon:"👑"},
    {mood:"guclu", title:"Zor Kadın", artist:"Sertab Erener", type:"turkce", tempo:"hizli", icon:"🔥"},

    {mood:"guclu", title:"Eye of the Tiger", artist:"Survivor", type:"rock", tempo:"hizli", icon:"🐯"},
    {mood:"guclu", title:"Unstoppable", artist:"Sia", type:"pop", tempo:"orta", icon:"🚀"},
    {mood:"guclu", title:"Thunder", artist:"Imagine Dragons", type:"rock", tempo:"hizli", icon:"⚡"},
    {mood:"guclu", title:"Till I Collapse", artist:"Eminem", type:"hiphop", tempo:"hizli", icon:"🔥"},
    {mood:"guclu", title:"POWER", artist:"Kanye West", type:"hiphop", tempo:"hizli", icon:"👑"},
    {mood:"guclu", title:"Run This Town", artist:"Jay-Z ft. Rihanna & Kanye West", type:"hiphop", tempo:"hizli", icon:"🏙️"},
    {mood:"guclu", title:"We Will Rock You", artist:"Queen", type:"rock", tempo:"orta", icon:"🥁"},
    {mood:"guclu", title:"Radioactive", artist:"Imagine Dragons", type:"rock", tempo:"hizli", icon:"☢️"}
];

/**
 * Diziyi rastgele karıştıran yardımcı fonksiyon
 */
function shuffleArray(arr){
    return [...arr].sort(() => Math.random() - 0.5);
}

/**
 * Seçilen kriterlere göre şarkıları filtreleyen ana fonksiyon
 */
function getFilteredSongs(){
    // Önce sadece seçilen moda ait olanları getir
    let list = songs.filter(song => song.mood === selectedMood);

    // Sonra bu liste içinde tür ve tempo uyumuna bak
    let filtered = list.filter(song => {
        let typeOk = selectedType === "all" || song.type === selectedType;
        let tempoOk = selectedTempo === "all" || song.tempo === selectedTempo;
        return typeOk && tempoOk;
    });

    // Eğer mükemmel eşleşme (hem tür hem tempo) bulunamazsa şartları esnet
    if(filtered.length === 0){
        filtered = list.filter(song => {
            let typeOk = selectedType === "all" || song.type === selectedType;
            let tempoOk = selectedTempo === "all" || song.tempo === selectedTempo;
            return typeOk || tempoOk; // Veya mantığı ile en az birine uyanları al
        });
    }

    // Hala bir şey bulunamadıysa modun tüm şarkılarını getir
    if(filtered.length === 0){
        filtered = list;
    }

    // Karıştır ve ilk 12 tanesini döndür
    return shuffleArray(filtered).slice(0, 12);
}

/**
 * Şarkıları HTML içine basan görselleştirme fonksiyonu
 */
function showSongs(){
    const list = getFilteredSongs();

    // Listeyi temizle
    $("#songList").html("");

    // Bilgi metnini güncelle (Örn: "😄 Mutlu için 12 şarkı")
    $("#resultInfo").text(`${getMoodEmoji(selectedMood)} ${getMoodName(selectedMood)} için ${list.length} şarkı`);

    // Her şarkı için kart oluştur
    list.forEach(song => {
        // YouTube araması için güvenli URL formatı oluştur
        const ytQuery = encodeURIComponent(`${song.artist} ${song.title} official`);

        $("#songList").append(`
            <div class="col-md-6">
                <div class="song-card">
                    <div class="song-icon">${song.icon}</div>

                    <div class="song-info">
                        <h5>${song.title}</h5>
                        <p>${song.artist}</p>
                        <span class="tag">${song.type.toUpperCase()}</span>
                        <span class="tag">${song.tempo.toUpperCase()}</span>
                    </div>

                    <a class="play-btn" 
                    href="https://www.youtube.com/results?search_query=${ytQuery}" 
                    target="_blank">▶</a>

                    <button class="fav-btn" 
                    data-title="${song.title}" 
                    data-artist="${song.artist}"
                    data-icon="${song.icon}"
                    data-type="${song.type}"
                    data-tempo="${song.tempo}">♥</button>
                </div>
            </div>
        `);
    });
}

/**
 * Teknik anahtarı (key) kullanıcı dostu isme çevirir
 */
function getMoodName(mood){
    const names = {
        mutlu:"Mutlu",
        huzunlu:"Hüzünlü",
        enerjik:"Enerjik",
        romantik:"Romantik",
        sakin:"Sakin",
        odakli:"Odaklı",
        nostalji:"Nostalji",
        guclu:"Güçlü"
    };
    return names[mood];
}

/**
 * Mod anahtarına uygun emojiyi döndürür
 */
function getMoodEmoji(mood){
    const emojis = {
        mutlu:"😄",
        huzunlu:"🥺",
        enerjik:"⚡",
        romantik:"💕",
        sakin:"🌿",
        odakli:"🎯",
        nostalji:"🌙",
        guclu:"🔥"
    };
    return emojis[mood];
}

// ETKİLEŞİM OLAYLARI (EVENTS)

// Mod kartlarına tıklandığında
$(".mood-card").click(function(){
    $(".mood-card").removeClass("active");
    $(this).addClass("active"); // Görsel olarak aktif yap

    selectedMood = $(this).data("mood"); // Veriyi al
    showSongs(); // Listeyi güncelle
});

// Tür filtre butonlarına tıklandığında
$(".filter-btn").click(function(){
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    selectedType = $(this).data("type");
    showSongs();
});

// Tempo butonlarına tıklandığında
$(".tempo-btn").click(function(){
    $(".tempo-btn").removeClass("active");
    $(this).addClass("active");

    selectedTempo = $(this).data("tempo");
    showSongs();
});

// "Öner" butonuna tıklandığında sayfayı sonuçlara kaydır
$("#suggestBtn").click(function(){
    showSongs();
    $("html, body").animate({
        scrollTop:$(".results").offset().top - 30
    }, 600);
});

// "Karıştır" butonu olayı
$("#shuffleBtn").click(function(){
    showSongs();
});

// Favori ekleme butonu (Dinamik oluşturulan elementler için $(document).on kullanılır)
$(document).on("click", ".fav-btn", function(){
    const title = $(this).data("title");
    const artist = $(this).data("artist");
    const icon = $(this).data("icon");
    const type = $(this).data("type");
    const tempo = $(this).data("tempo");

    // Favoriler listesine yeni bir kart ekle
    $("#favoriteList").append(`
        <div class="col-md-6">
            <div class="song-card">
                <div class="song-icon">${icon}</div>

                <div class="song-info">
                    <h5>${title}</h5>
                    <p>${artist}</p>
                    <span class="tag">${type.toUpperCase()}</span>
                    <span class="tag">${tempo.toUpperCase()}</span>
                </div>
            </div>
        </div>
    `);
});

// Sayfa ilk yüklendiğinde varsayılan listeyi göster
showSongs();