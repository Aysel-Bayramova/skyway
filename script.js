
// ===================================
// SKYWAY - FLIGHT BOOKING SYSTEM
// ===================================

// Uçuş məlumatları
const flights = [
    {
        from: "Bakı",
        to: "İstanbul",
        price: 250,
        time: "08:30",
        duration: "2 saat 50 dəqiqə",
        image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600"
    },
    {
        from: "Bakı",
        to: "London",
        price: 520,
        time: "11:45",
        duration: "5 saat 30 dəqiqə",
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600"
    },
    {
        from: "Bakı",
        to: "Paris",
        price: 430,
        time: "14:20",
        duration: "5 saat",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600"
    },
    {
        from: "Bakı",
        to: "Roma",
        price: 390,
        time: "16:00",
        duration: "4 saat 40 dəqiqə",
        image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600"
    }
];

// ===================================
// POPULYAR UÇUŞLAR
// ===================================

const results = document.getElementById("flightResults");

function showFlights(list) {

    results.innerHTML = "";

    if (list.length === 0) {
        results.innerHTML = "<p>Uçuş tapılmadı.</p>";
        return;
    }

    list.forEach(flight => {

        results.innerHTML += `
            <div class="flight-card">

                <img src="${flight.image}" alt="${flight.to}">

                <div class="flight-info">

                    <h3>${flight.from} → ${flight.to}</h3>

                    <p>Uçuş saatı: ${flight.time}</p>

                    <p>Müddət: ${flight.duration}</p>

                    <strong>${flight.price} AZN</strong>

                </div>
            </div>
        `;
    });
}

showFlights(flights);


// ===================================
// UÇUŞ AXTARIŞI
// ===================================

document.getElementById("flightForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;
    const date = document.getElementById("date").value;

    const passengers = Number(
        document.getElementById("passengers").value
    );

    if (from === to) {
        alert("Gediş və təyinat şəhərləri fərqli olmalıdır!");
        return;
    }

    const selectedFlights = flights.filter(flight =>
        flight.from === from && flight.to === to
    );

    if (selectedFlights.length === 0) {
        alert("Bu istiqamət üzrə uçuş tapılmadı.");
        return;
    }

    results.innerHTML = `
        <h2 style="grid-column:1/-1; margin-bottom:15px;">
            Axtarış nəticələri
        </h2>
    `;

    selectedFlights.forEach(flight => {

        const totalPrice = flight.price * passengers;

        results.innerHTML += `
            <div class="flight-card">

                <img src="${flight.image}" alt="${flight.to}">

                <div class="flight-info">

                    <h3>${flight.from} → ${flight.to}</h3>

                    <p>Tarix: ${date}</p>

                    <p>Uçuş saatı: ${flight.time}</p>

                    <p>Sərnişin sayı: ${passengers}</p>

                    <p>Bir nəfər üçün: ${flight.price} AZN</p>

                    <strong>Cəmi: ${totalPrice} AZN</strong>

                    <br><br>

                    <button
                        onclick="bookFlight(
                            '${flight.from}',
                            '${flight.to}',
                            '${date}',
                            ${passengers},
                            ${totalPrice}
                        )"
                        class="search-button">

                        Bilet sifariş et

                    </button>

                </div>
            </div>
        `;
    });

    document.getElementById("flights")
    .scrollIntoView({ behavior: "smooth" });

});


// ===================================
// BİLET SİFARİŞİ
// ===================================

let currentOrder = {};

function bookFlight(from, to, date, passengers, price) {

    currentOrder = {
        from,
        to,
        date,
        passengers,
        price
    };

    document.getElementById("orderDetails").innerHTML = `

        <strong>Sifariş məlumatları</strong><br>

        İstiqamət: ${from} → ${to}<br>

        Tarix: ${date}<br>

        Sərnişin sayı: ${passengers}<br>

        Ümumi məbləğ: ${price} AZN

    `;

    document.getElementById("bookingModal").style.display = "flex";
}


// ===================================
// SİFARİŞ PƏNCƏRƏSİNİ BAĞLAMAQ
// ===================================

function closeModal() {

    document.getElementById("bookingModal").style.display = "none";

}


// ===================================
// SİFARİŞİN TƏSDİQLƏNMƏSİ
// ===================================

document.getElementById("bookingForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();

    const phone = document.getElementById("customerPhone").value.trim();

    const email = document.getElementById("customerEmail").value.trim();

    if (!name || !phone || !email) {
        alert("Bütün xanaları doldurun!");
        return;
    }

    // Sifariş pəncərəsini bağla
    closeModal();

    // Təsdiq mesajı
    const successMessage = document.createElement("div");

    successMessage.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(5,20,40,0.85);
        z-index: 2000;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 20px;
    `;

    successMessage.innerHTML = `

        <div style="
            background:white;
            padding:40px 30px;
            border-radius:18px;
            max-width:450px;
            width:100%;
            text-align:center;
        ">

            <div style="
                font-size:55px;
                color:#0879d9;
                margin-bottom:15px;
            ">✓</div>

            <h2 style="color:#0879d9; margin-bottom:15px;">
                Sifariş uğurla yaradıldı!
            </h2>

            <p style="color:#52647c; line-height:1.8;">
                Hörmətli ${name}, sifarişiniz qeydə alındı.
            </p>

            <div style="
                background:#eaf4ff;
                padding:18px;
                border-radius:10px;
                text-align:left;
                margin:20px 0;
                line-height:2;
            ">

                <strong>Sifariş məlumatları</strong><br>

                İstiqamət: ${currentOrder.from} → ${currentOrder.to}<br>

                Tarix: ${currentOrder.date}<br>

                Sərnişin sayı: ${currentOrder.passengers}<br>

                Telefon: ${phone}<br>

                E-poçt: ${email}<br>

                Ümumi məbləğ: ${currentOrder.price} AZN

            </div>

            <button id="successClose" style="
                background:#0879d9;
                color:white;
                border:none;
                padding:14px 30px;
                border-radius:8px;
                font-size:16px;
                cursor:pointer;
                width:100%;
            ">
                Ana səhifəyə qayıt
            </button>

        </div>
    `;

    document.body.appendChild(successMessage);

    document.getElementById("successClose")
    .addEventListener("click", function() {

        successMessage.remove();

        document.getElementById("bookingForm").reset();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});
