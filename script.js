// ================================
// MARRAKECH INSIDER
// ================================


// ================================
// PLANNER OPTIONS
// ================================

const selected = {
    time: "",
    budget: "",
    interests: [],
    company: "",
    transport: "",
    area: ""
};


// ================================
// SELECT OPTIONS
// ================================

const optionButtons = document.querySelectorAll(".options button");

optionButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const question = button.closest(".planner-question");
        const title = question.querySelector("h3").textContent.toLowerCase();

        // Time
        if (title.includes("time")) {

            selected.time = button.textContent.trim();

        }

        // Budget
        else if (title.includes("budget")) {

            selected.budget = button.textContent.trim();

        }

        // Interests
        else if (title.includes("enjoy")) {

            const value = button.textContent.trim();

            if (selected.interests.includes(value)) {

                selected.interests =
                    selected.interests.filter(function(item) {
                        return item !== value;
                    });

                button.classList.remove("selected");

            } else {

                selected.interests.push(value);

                button.classList.add("selected");

            }

        }

        // Company
        else if (title.includes("travelling")) {

            selected.company = button.textContent.trim();

        }

        // Transport
        else if (title.includes("move")) {

            selected.transport = button.textContent.trim();

        }

        // Location
        else if (title.includes("staying")) {

            selected.area = button.textContent.trim();

        }

        // Visual selection
        if (!title.includes("enjoy")) {

            question.querySelectorAll("button").forEach(function(btn) {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");

        }

    });

});


// ================================
// CREATE MY DAY
// ================================

const createDayButton =
    document.querySelector(".create-day");


createDayButton.addEventListener("click", function() {

    const interests =
        selected.interests.length > 0
            ? selected.interests.join(", ")
            : "Culture & discovery";

    let morning =
        "☀️ Morning: Start with the Medina and explore the historic streets.";

    let afternoon =
        "🌿 Afternoon: Visit a beautiful garden or another cultural place.";

    let evening =
        "🌇 Evening: Enjoy sunset and discover Marrakech at night.";

    let budgetText =
        "💰 Keep checking the current prices before visiting.";


    // Budget suggestions

    if (selected.budget.includes("0 DH")) {

        morning =
            "☀️ Morning: Walk through the Medina and explore Jemaa el-Fna.";

        afternoon =
            "🌿 Afternoon: Enjoy free outdoor areas and public places.";

        evening =
            "🌇 Evening: Watch the sunset and enjoy the atmosphere of the city.";

        budgetText =
            "🆓 Your plan focuses mainly on free activities.";

    }

    else if (selected.budget.includes("Under 100")) {

        morning =
            "☀️ Morning: Explore the Medina and Jemaa el-Fna.";

        afternoon =
            "🌿 Afternoon: Choose an affordable café or outdoor spot.";

        evening =
            "🌇 Evening: Enjoy the city atmosphere with a small food budget.";

        budgetText =
            "💵 Your plan is designed for a small budget.";

    }

    else if (selected.budget.includes("100–300")) {

        morning =
            "☀️ Morning: Discover a historic place in the Medina.";

        afternoon =
            "🍽️ Afternoon: Have lunch and visit another attraction.";

        evening =
            "🌇 Evening: Enjoy a café, rooftop or relaxing walk.";

        budgetText =
            "💰 Your budget gives you several options.";

    }

    else if (selected.budget.includes("300+")) {

        morning =
            "☀️ Morning: Start with a premium Marrakech experience.";

        afternoon =
            "🍽️ Afternoon: Enjoy a quality lunch and another activity.";

        evening =
            "✨ Evening: Finish with a premium restaurant or experience.";

        budgetText =
            "💎 Your plan can include premium experiences.";

    }


    // Add interest suggestions

    if (selected.interests.some(item => item.includes("Shopping"))) {

        afternoon +=
            " 🛍️ You can also stop at a shopping destination such as Ménara Mall.";

    }

    if (selected.interests.some(item => item.includes("Food"))) {

        evening +=
            " 🍽️ Try Moroccan food or a local café.";

    }

    if (selected.interests.some(item => item.includes("Photos"))) {

        morning +=
            " 📸 Keep your camera ready for Marrakech architecture and streets.";

    }

    if (selected.interests.some(item => item.includes("Nature"))) {

        afternoon +=
            " 🌿 Consider adding a garden or outdoor spot.";

    }

    if (selected.interests.some(item => item.includes("Culture"))) {

        morning +=
            " 🕌 Focus on historic places and Moroccan architecture.";

    }

    if (selected.interests.some(item => item.includes("Activities"))) {

        evening +=
            " 🎯 Add an activity according to your budget and available time.";

    }


    const result =
        document.createElement("div");


    result.className = "day-result";


    result.innerHTML = `
        <h2>✨ Your Marrakech Day</h2>

        <p>
            <strong>⏰ Time:</strong>
            ${selected.time || "Full day"}
        </p>

        <p>
            <strong>💰 Budget:</strong>
            ${selected.budget || "Flexible"}
        </p>

        <p>
            <strong>❤️ Interests:</strong>
            ${interests}
        </p>

        <p>
            <strong>👥 Travelling with:</strong>
            ${selected.company || "Anyone"}
        </p>

        <p>
            <strong>🚶 Transport:</strong>
            ${selected.transport || "Flexible"}
        </p>

        <p>
            <strong>📍 Staying in:</strong>
            ${selected.area || "Marrakech"}
        </p>

        <div class="day-plan">

            <div>
                ${morning}
            </div>

            <div>
                ${afternoon}
            </div>

            <div>
                ${evening}
            </div>

        </div>

        <p class="budget-note">
            ${budgetText}
        </p>

        <p class="important-note">
            ⚠️ Prices and opening hours can change.
            Check the official source before visiting.
        </p>
    `;


    const existingResult =
        document.querySelector(".day-result");

    if (existingResult) {
        existingResult.remove();
    }

    document
        .querySelector(".planner-box")
        .appendChild(result);


    result.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// ================================
// CATEGORY BUTTONS
// ================================

const categoryButtons =
    document.querySelectorAll(".category-card");

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const text =
            button.textContent.toLowerCase();

        const placesSection =
            document.querySelector(".places-section");

        placesSection.scrollIntoView({
            behavior: "smooth"
        });

        // Simple visual feedback

        if (text.includes("free")) {

            alert(
                "🆓 Check the Free Places section to discover low-budget ideas."
            );

        }

        else if (text.includes("shopping")) {

            alert(
                "🛍️ Ménara Mall is included in our shopping section."
            );

        }

        else if (text.includes("food")) {

            alert(
                "🍽️ Food and cafés will be added with verified information."
            );

        }

        else if (text.includes("activities")) {

            alert(
                "🎯 Activities are planned according to your budget and interests."
            );

        }

    });

});


// ================================
// DISCOVER BUTTONS
// ================================

const detailButtons =
    document.querySelectorAll(".details-button");

detailButtons.forEach(function(button) {

    button.addEventListener("click", function(event) {

        event.preventDefault();

        const card =
            button.closest(".place-card");

        const placeName =
            card.querySelector("h3").textContent;

        alert(
            "📍 " +
            placeName +
            "\n\nMore details and map information will be added soon."
        );

    });

});


// ================================
// LANGUAGE BUTTONS
// ================================

const languageButtons =
    document.querySelectorAll(".languages button");


languageButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const language =
            button.textContent.trim();

        if (language === "FR") {

            alert(
                "🇫🇷 Version française — bientôt disponible."
            );

        }

        else if (language === "AR") {

            alert(
                "🇲🇦 النسخة العربية — قريباً."
            );

        }

        else {

            alert(
                "🇬🇧 English version is active."
            );

        }

    });

});


// ================================
// ADD SELECTED STYLE
// ================================

const style =
    document.createElement("style");

style.textContent = `

    .options button.selected {
        background: #b86135 !important;
        color: white !important;
        border-color: #b86135 !important;
    }

    .day-result {
        margin-top: 35px;
        padding: 30px;
        background: white;
        border-radius: 24px;
        box-shadow: 0 10px 30px rgba(60, 35, 20, 0.10);
    }

    .day-result h2 {
        margin-bottom: 20px;
        color: #b86135;
    }

    .day-result p {
        margin: 8px 0;
        color: #655b54;
    }

    .day-plan {
        margin-top: 25px;
        display: grid;
        gap: 12px;
    }

    .day-plan div {
        padding: 16px;
        background: #f7eee7;
        border-radius: 14px;
    }

    .budget-note {
        margin-top: 20px !important;
        font-weight: bold;
        color: #b86135 !important;
    }

    .important-note {
        margin-top: 20px !important;
        font-size: 13px;
        color: #8b5f3c !important;
    }

`;

document.head.appendChild(style);
