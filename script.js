function getZodiac(month, day) {
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries';
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus';
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini';
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer';
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo';
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo';
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio';
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius';
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn';
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius';
    return 'Pisces';
}

const quotesBySign = {
    Aries: ["Your courage is the flame that lights the path — trust yourself and step forward."
        , "The world needs your fire; don’t dim it for anyone."
        , "Boldness opens doors fear will never touch."
        , "You are unstoppable when passion fuels your actions."
        , "Hosla rakho, tum rukne walay nahi ho."
        , "Every challenge is fuel for your fearless energy."
        , "Your determination is the bridge to your dreams."
        , "Great leaders are born from brave beginnings — keep leading."
        , "Har mushkil sirf tumhari himmat ko aur barhati hai."
        , "You were made to start revolutions, not wait for them."
        , "Your energy fuels every challenge you face, and your courage inspires others to follow your lead."
        , "Taking bold steps comes naturally to you, and each risk you embrace shapes a stronger, wiser version of yourself."
        , "Your determination transforms obstacles into opportunities and ignites the spark of possibility in others."
        , "Your boldness lights the path for others to follow."
        , "Passion drives your actions, and when focused, it becomes unstoppable"
        , "Your fire is unmatched — passion drives everything you do."
    ],
    Taurus: ["Steadiness is your superpower — slow and steady truly wins the race."
        , "Your patience is not weakness, it’s strength disguised as calm."
        , "Every small step you take builds an unshakable foundation."
        , "Your persistence makes the impossible inevitable."
        , "Sabr tumhara asal silah hai — us se sab mumkin hai."
        , "You carry the power of consistency — that’s how empires rise."
        , "Trust the process — your steady pace outruns quick bursts."
        , "Your strength lies in showing up every single day."
        , "Resilience is written in your soul — keep going."
        , "Wafa tumhari pehchan hai, log tumhe bhool nahi sakte."
        , "Your patience and persistence are your superpowers, allowing you to build stability where others see chaos."
        , "You find beauty in consistency, and your perseverance often brings rewards beyond measure."
        , "Sabr tumhara asal silah hai — us se sab mumkin hai."
        , "Your strength lies in persistence; nothing can shake your foundation."
    ],
    Gemini: ["Your mind is a universe — never stop exploring it."
        , "Curiosity is your gift; it turns life into an adventure."
        , "Your words carry power — use them to inspire."
        , "You thrive where others hesitate, because change excites you."
        , "Your duality is balance — embrace every side of yourself."
        , "Shakhsiyat tumhari do raaston wali hai — dono tumhare hain."
        , "Flexibility is your weapon; you bend but never break."
        , "Tumhare alfaaz dilon ko jeet lete hain."
        , "Every new idea you chase plants seeds of greatness."
        , "Your imagination is the fuel of tomorrow."
        , "You thrive on ideas, and your mind constantly turns them into innovative solutions."
        , "Your curiosity leads you to endless discoveries and opens doors to knowledge others overlook."
    ],
    Cancer: ["Your kindness is strength — the world heals through your care."
        , "Empathy is your shield and your sword."
        , "The safest place is where your heart leads."
        , "Your sensitivity is not weakness; it’s your radar for truth."
        , "Your nurturing soul makes others bloom — keep shining."
        , "Love is your language; speak it loudly."
        , "The gentlest waves carve the deepest marks — trust your touch."
        , "Your intuition is your compass — follow it without fear."
        , "Dil tumhara samundar hai — gehra aur bepanah."
        , "Your empathy is your strength; you understand without words."
        , "Ghar tumhari jannat hai, tum sab ko sukoon dete ho."
        , "Your intuition is a guiding star, always leading you right."

    ],
    Leo: ["You were born to shine — never apologize for your light."
        , "Courage is your crown; wear it with pride."
        , "Your energy inspires everyone around you."
        , "Leadership flows through you naturally — embrace it."
        , "Tumhari roshni se andhera bhi roshan ho jata hai."
        , "Your confidence inspires the world."
        , "Jahan tum kharay hotay ho, wahan log jazba mehsoos karte hain."
        , "Your bold spirit makes people believe in themselves."
        , "Confidence is your gift to the world."
        , "Your roar awakens strength in others."
        , "Even in darkness, you glow brighter than stars."
        , "You are a beacon — keep guiding others forward."
    ],
    Virgo: ["Details are your canvas — masterpiece lives in your precision."
        , "Perfection isn’t the goal, progress is — and you excel at it."
        , "Your organization creates paths where others see chaos."
        , "You turn discipline into freedom."
        , "Your standards lift everyone higher."
        , "Tumhara nazariya har khudra ko shahkaar banata hai."
        , "Your eye for detail creates beauty where others see chaos."
        , "Mehnat tumhari aadat hai, aur perfection tumhara nateeja."
        , "Kindness flows through you in the smallest acts."
        , "Dedication is your superpower — nothing can stop your growth."
        , "Your focus transforms effort into excellence."
        , "Every detail you perfect is a step to greatness."
    ],
    Libra: ["Balance is your gift; you bring harmony where others bring conflict."
        , "Your kindness creates ripples of peace everywhere you go."
        , "Fairness is your strength; you make the world gentler."
        , "Your presence inspires unity and understanding."
        , "The world needs your calming energy."
        , "You prove that gentleness is power."
        , "Balance is your art; you create harmony in chaos."
        , "Tumhari muskaan se ladai bhi khatam ho jati hai."
        , "Justice is your compass, guiding you to fairness."
        , "Tum har jagah sukoon aur khubsurti phaila dete ho."
        , "Your charm inspires cooperation and love."
        , "Your soul radiates harmony — keep spreading it."
    ],
    Scorpio: ["Your intensity transforms obstacles into victories."
        , "You are proof that pressure creates diamonds."
        , "No truth is hidden from your depth — trust it."
        , "Your resilience is unmatched — nothing breaks you."
        , "You rise stronger every time you fall."
        , "Tumhari khamoshi bhi awaaz ban jati hai."
        , "Your passion makes you unforgettable."
        , "Tum gir kar bhi nayi shuruat karte ho."
        , "Transformation is your gift; you turn endings into new beginnings."
        , "Transformation is your magic — embrace it."
        , "You carry the courage to face shadows and turn them into light."
        , "Your passion shakes the world awake."
    ],
    Sagittarius: ["Your spirit was born to explore — the world is your classroom."
        , "Optimism is your compass — follow it to freedom."
        , "Adventure feeds your soul — never stop seeking."
        , "Your laughter is medicine to those around you."
        , "Your courage inspires others to leap."
        , "Safar tumhara ustad hai, har manzil se tum seekhte ho."
        , "Your optimism lights even the darkest roads."
        , "Azadi tumhari rooh ka geet hai."
        , "Wisdom comes to you through every journey you take."
        , "Every horizon is waiting for your footsteps."
        , "Dream far, live wide, love boldly."
        , "Your fire spreads hope wherever you go."
    ],
    Capricorn: ["Discipline is your silent strength — it builds mountains."
        , "Your consistency outlasts talent and luck."
        , "You rise not by chance, but by choice."
        , "Your ambition builds bridges to impossible dreams."
        , "Work today, glory tomorrow — that is your rhythm."
        , "Mehnat tumhari zubaan hai, aur kamiyabi tumhara jawab."
        , "Your ambition creates a future others only dream about."
        , "Tum woh ho jo har manzil ko chhukar aage barhte ho."
        , "Discipline is your ladder — and you climb higher each day."
        , "Your responsibility doesn’t weigh you down; it lifts you up."
        , "Persistence is your trademark; success cannot resist you."
        , "You are proof that effort beats excuses."
    ],
    Aquarius: ["Your ideas can change the world — don’t hide them."
        , "Rebellion with kindness is your gift."
        , "Your uniqueness is your superpower."
        , "The future listens to your imagination."
        , "You innovate where others imitate."
        , "Tum kal ka sochte ho, jabke duniya abhi mein fasi hai."
        , "Your uniqueness is your power; never hide it."
        , "Soch tumhari misaal hai, jo duniya ko badal sakti hai."
        , "You inspire change by daring to be different."
        , "Your compassion fuels revolutions."
        , "You’re not meant to fit in — you’re meant to stand out."
        , "Your vision is tomorrow’s reality."
    ],
    Pisces: ["Your empathy is a light in dark places."
        , "Dreams are your blueprints — start building them."
        , "Your creativity is your courage speaking."
        , "Compassion flows from you like water — healing all it touches."
        , "Your heart is your greatest strength."
        , "Tumhare khwab duniya ko naye rang dete hain."
        , "Compassion flows through you like an endless river."
        , "Tumhari soch se asal jadoo paida hota hai."
        , "Your imagination makes reality feel magical."
        , "Even small acts of kindness create waves of hope."
        , "Your imagination is limitless — follow where it leads."
        , "You carry the power to heal and inspire others."
    ]
};

const goodbyeMessages = [
    "Goodbye and keep shining!",
    "Farewell, may your day be amazing!",
    "Take care and spread positivity wherever you go!",
    "Muskurate rehna, tumhari muskaan sabko roshan karti hai.",
    "Khuda tumhein har qadam pe kamyabi de.",
    "Take care, your journey ahead will be beautiful.",
    "Farewell, may success walk beside you."

];

function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function firstNameOnly(name) { return name.trim().split(/\s+/)[0] || 'Friend'; }
function formatDateNice(date) { return date.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }); }

document.getElementById('hope-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const nameInput = document.getElementById('name');
    const dobInput = document.getElementById('dob');
    const messageEl = document.getElementById('message');
    const subEl = document.getElementById('subtext');
    const badgeEl = document.getElementById('sign-badge');
    const farewellEl = document.getElementById('farewell');
    const result = document.getElementById('result');

    const name = nameInput.value.trim();
    const dobVal = dobInput.value;

    if (!name || !dobVal) {
        alert('Please enter your name and date of birth.');
        return;
    }

    const dob = new Date(dobVal + 'T00:00:00');
    const month = dob.getMonth() + 1;
    const day = dob.getDate();
    const sign = getZodiac(month, day);

    const today = new Date();
    const isBirthday = today.getMonth() + 1 === month && today.getDate() === day;

    const quote = pickRandom(quotesBySign[sign]);
    const goodbye = pickRandom(goodbyeMessages);
    const you = firstNameOnly(name);

    let line = `Hey ${you}, as a ${sign}, ${quote}`;
    if (isBirthday) {
        line = `🎉 Happy Birthday, ${you}! As a ${sign}, ${quote}`;
    }

    messageEl.textContent = line;
    badgeEl.textContent = sign.toUpperCase();
    const weekday = dob.toLocaleDateString(undefined, { weekday: 'long' });
    subEl.textContent = `You were born on a ${weekday} (${formatDateNice(dob)}).`;
    farewellEl.textContent = goodbye;

    result.classList.add('show');
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
});


let darkModeBtn = document.getElementById('dark-Mode');

document.addEventListener('DOMContentLoaded', function () {
    const darkModeBtn = document.getElementById('dark-Mode');

    darkModeBtn.addEventListener('click', function () {
        // Toggle the class on the body tag
        document.body.classList.toggle('dark-mode');

        // Toggle button text
        if (document.body.classList.contains('dark-mode')) {
            darkModeBtn.innerText = 'Light Mode ☀️';
        } else {
            darkModeBtn.innerText = 'Dark Mode 🌙';
        }
    });
});