export const CHATBOT_DATA = [
    {
        intent: "availability_general",
        phrases: [
            { text: "Is any room available?", lang: 'en' },
            { text: "Room available hai?", lang: 'hi' },
            { text: "Kya koi room khali hai?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, rooms are available. Please share your preferred location or [Browse All Rooms](/tenant/search).",
            hi: "Haan, rooms available hain. Kripya location batayein ya [Sabhi Rooms Dekhein](/tenant/search)."
        }
    },
    {
        intent: "availability_single",
        phrases: [
            { text: "Do you have a single room?", lang: 'en' },
            { text: "Single room hai?", lang: 'hi' },
            { text: "Single occupancy milega?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, single rooms are available, subject to availability.",
            hi: "Ji haan, single rooms available hain, availability par nirbhar karta hai."
        }
    },
    {
        intent: "availability_double",
        phrases: [
            { text: "Is a double sharing room available?", lang: 'en' },
            { text: "Double sharing room hai?", lang: 'hi' },
            { text: "Do log ek room me reh sakte hain?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, double sharing rooms are also available.",
            hi: "Ji haan, double sharing rooms bhi available hain."
        }
    },
    {
        intent: "availability_immediate",
        phrases: [
            { text: "Is the room available immediately?", lang: 'en' },
            { text: "Abhi shift ho sakte hain?", lang: 'hi' },
            { text: "Turant room milega?", lang: 'hi' }
        ],
        responses: {
            en: "Some rooms are available for immediate move-in.",
            hi: "Kuch rooms turant move-in ke liye available hain."
        }
    },
    {
        intent: "availability_when",
        phrases: [
            { text: "From when is the room available?", lang: 'en' },
            { text: "Room kab se khali hai?", lang: 'hi' },
            { text: "Kab shift kar sakte hain?", lang: 'hi' }
        ],
        responses: {
            en: "Availability depends on the room. Please tell your move-in date.",
            hi: "Availability room par depend karti hai. Kripya apni move-in date batayein."
        }
    },
    {
        intent: "rent_monthly",
        phrases: [
            { text: "What is the monthly rent?", lang: 'en' },
            { text: "Mahine ka kiraya kitna hai?", lang: 'hi' },
            { text: "Rent kitna hai?", lang: 'hi' }
        ],
        responses: {
            en: "Rent depends on the location, room type, and facilities.",
            hi: "Rent location, room type, aur facilities par depend karta hai."
        }
    },
    {
        intent: "rent_budget_5000",
        phrases: [
            { text: "Is there a room under 5000?", lang: 'en' },
            { text: "Is there a room under five thousand?", lang: 'en' },
            { text: "5000 ke andar room hai?", lang: 'hi' },
            { text: "Sasta room milega?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, rooms under ₹5,000 may be available in selected areas.",
            hi: "Ji haan, ₹5,000 ke andar rooms kuch selected areas mein available ho sakte hain."
        }
    },
    {
        intent: "rent_negotiable",
        phrases: [
            { text: "Is the rent negotiable?", lang: 'en' },
            { text: "Rent kam ho sakta hai?", lang: 'hi' },
            { text: "Thoda discount milega?", lang: 'hi' }
        ],
        responses: {
            en: "In some cases, rent is negotiable.",
            hi: "Kuch mamlon mein rent negotiable ho sakta hai."
        }
    },
    {
        intent: "rent_increase",
        phrases: [
            { text: "Will the rent increase later?", lang: 'en' },
            { text: "Kya baad mein rent badhega?", lang: 'hi' }
        ],
        responses: {
            en: "Rent revision depends on the agreement terms.",
            hi: "Rent badhna agreement ki sharton par depend karta hai."
        }
    },
    {
        intent: "deposit_amount",
        phrases: [
            { text: "How much is the security deposit?", lang: 'en' },
            { text: "Security deposit kitna hai?", lang: 'hi' },
            { text: "Advance kitna dena hoga?", lang: 'hi' }
        ],
        responses: {
            en: "Usually, one month’s rent is taken as a security deposit.",
            hi: "Aamtaur par ek mahine ka rent security deposit ke taur par liya jata hai."
        }
    },
    {
        intent: "deposit_refund",
        phrases: [
            { text: "Is the deposit refundable?", lang: 'en' },
            { text: "Kya deposit wapas milega?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, the deposit is refundable at the time of vacating, as per terms.",
            hi: "Ji haan, room khali karte waqt sharton ke hisab se deposit wapas mil jata hai."
        }
    },
    {
        intent: "charges_electricity",
        phrases: [
            { text: "Are electricity charges included?", lang: 'en' },
            { text: "Bijli ka bill included hai?", lang: 'hi' }
        ],
        responses: {
            en: "It depends on the room. Some rooms include electricity charges.",
            hi: "Ye room par depend karta hai. Kuch rooms mein electricity charges included hote hain."
        }
    },
    {
        intent: "charges_extra",
        phrases: [
            { text: "Are there any extra charges?", lang: 'en' },
            { text: "Koi aur extra charge hai?", lang: 'hi' }
        ],
        responses: {
            en: "Extra charges, if any, will be clearly informed in advance.",
            hi: "Agar koi extra charge hoga, toh pehle hi bata diya jayega."
        }
    },
    {
        intent: "location_general",
        phrases: [
            { text: "Where is the room located?", lang: 'en' },
            { text: "Room kahan par hai?", lang: 'hi' },
            { text: "Location kya hai?", lang: 'hi' },
            { text: "Kaun kaun se area mein hai?", lang: 'hi' },
            { text: "Kis jagah par hai?", lang: 'hi' }
        ],
        responses: {
            en: "The room is located in a residential area. [View Available Rooms](/tenant/search)",
            hi: "Room ek residential area mein hai. [Yahan Rooms Dekhein](/tenant/search)"
        }
    },
    {
        intent: "location_nearby",
        phrases: [
            { text: "Is the room near a college or office?", lang: 'en' },
            { text: "College ya office ke paas hai?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, rooms are available near colleges and offices.",
            hi: "Ji haan, colleges aur offices ke paas rooms available hain."
        }
    },
    {
        intent: "location_transport",
        phrases: [
            { text: "Is it close to public transport?", lang: 'en' },
            { text: "Bus stand ya metro ke paas hai?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, many rooms are near bus stops or metro stations.",
            hi: "Ji haan, kaafi rooms bus stand ya metro station ke paas hain."
        }
    },
    {
        intent: "room_furnished",
        phrases: [
            { text: "Is the room furnished?", lang: 'en' },
            { text: "Kya room furnished hai?", lang: 'hi' }
        ],
        responses: {
            en: "Both furnished and unfurnished rooms are available.",
            hi: "Furnished aur unfurnished dono tarah ke rooms available hain."
        }
    },
    {
        intent: "room_spacious",
        phrases: [
            { text: "Is the room spacious?", lang: 'en' },
            { text: "Kya room bada hai?", lang: 'hi' }
        ],
        responses: {
            en: "Room size varies. Details will be shared during booking or visit.",
            hi: "Room ka size alag-alag hota hai. Details booking ya visit ke time batayi jayengi."
        }
    },
    {
        intent: "room_balcony",
        phrases: [
            { text: "Does the room have a balcony?", lang: 'en' },
            { text: "Kya room mein balcony hai?", lang: 'hi' }
        ],
        responses: {
            en: "Some rooms come with a balcony.",
            hi: "Kuch rooms ke saath balcony available hai."
        }
    },
    {
        intent: "facility_ac",
        phrases: [
            { text: "Is AC available in the room?", lang: 'en' },
            { text: "Kya room mein AC hai?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, AC rooms are available.",
            hi: "Ji haan, AC rooms available hain."
        }
    },
    {
        intent: "facility_wifi",
        phrases: [
            { text: "Is Wi-Fi available?", lang: 'en' },
            { text: "Kya Wi-Fi laga hai?", lang: 'hi' }
        ],
        responses: {
            en: "Wi-Fi is available in selected rooms.",
            hi: "Kuch selected rooms mein Wi-Fi available hai."
        }
    },
    {
        intent: "facility_hotwater",
        phrases: [
            { text: "Is hot water available?", lang: 'en' },
            { text: "Garam paani milega?", lang: 'hi' },
            { text: "Geyser hai?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, hot water facility is available in most rooms.",
            hi: "Ji haan, zyada tar rooms mein garam paani ki suvidha available hai."
        }
    },
    {
        intent: "facility_parking",
        phrases: [
            { text: "Is parking available?", lang: 'en' },
            { text: "Parking milegi?", lang: 'hi' }
        ],
        responses: {
            en: "Parking is available in selected properties.",
            hi: "Kuch properties mein parking available hai."
        }
    },
    {
        intent: "facility_power",
        phrases: [
            { text: "Is power backup available?", lang: 'en' },
            { text: "Power backup hai?", lang: 'hi' },
            { text: "Inverter hai?", lang: 'hi' }
        ],
        responses: {
            en: "Some buildings provide power backup.",
            hi: "Kuch buildings mein power backup suvidha hai."
        }
    },
    {
        intent: "bath_attached",
        phrases: [
            { text: "Is there an attached bathroom?", lang: 'en' },
            { text: "Attached bathroom hai?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, many rooms have attached bathrooms.",
            hi: "Ji haan, kaafi rooms mein attached bathroom hai."
        }
    },
    {
        intent: "bath_private",
        phrases: [
            { text: "Is the bathroom private?", lang: 'en' },
            { text: "Bathroom private hai?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, attached bathrooms are private.",
            hi: "Ji haan, attached bathrooms private hote hain."
        }
    },
    {
        intent: "kitchen_use",
        phrases: [
            { text: "Can I use the kitchen?", lang: 'en' },
            { text: "Kitchen use kar sakte hain?", lang: 'hi' },
            { text: "Khana bana sakte hain?", lang: 'hi' }
        ],
        responses: {
            en: "Kitchen usage depends on the property rules.",
            hi: "Kitchen ka use property ke rules par depend karta hai."
        }
    },
    {
        intent: "rules_gender",
        phrases: [
            { text: "Is the room for boys or girls?", lang: 'en' },
            { text: "Room ladkon ke liye hai ya ladkiyon ke liye?", lang: 'hi' }
        ],
        responses: {
            en: "This depends on the owner’s preference.",
            hi: "Ye owner ki pasand par depend karta hai."
        }
    },
    {
        intent: "rules_family",
        phrases: [
            { text: "Is the room suitable for families?", lang: 'en' },
            { text: "Family ke liye room hai?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, family rooms are available.",
            hi: "Ji haan, families ke liye rooms available hain."
        }
    },
    {
        intent: "rules_students",
        phrases: [
            { text: "Are students allowed?", lang: 'en' },
            { text: "Students reh sakte hain?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, students are allowed in selected rooms.",
            hi: "Ji haan, kuch rooms mein students allowed hain."
        }
    },
    {
        intent: "rules_visitors",
        phrases: [
            { text: "Are visitors allowed?", lang: 'en' },
            { text: "Dost aa sakte hain?", lang: 'hi' },
            { text: "Visitors allowed hain?", lang: 'hi' }
        ],
        responses: {
            en: "Visitor rules depend on the property.",
            hi: "Visitors ke rules property ke hisab se hote hain."
        }
    },
    {
        intent: "rules_night",
        phrases: [
            { text: "Is night entry allowed?", lang: 'en' },
            { text: "Raat ko entry mil jayegi?", lang: 'hi' }
        ],
        responses: {
            en: "Night entry rules vary by property.",
            hi: "Raat ki entry ke rules har property ke alag hote hain."
        }
    },
    {
        intent: "safety_area",
        phrases: [
            { text: "Is the area safe?", lang: 'en' },
            { text: "Area safe hai?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, the area is safe and residential.",
            hi: "Ji haan, ye area safe aur residential hai."
        }
    },
    {
        intent: "safety_cctv",
        phrases: [
            { text: "Are CCTV cameras installed?", lang: 'en' },
            { text: "CCTV laga hai?", lang: 'hi' }
        ],
        responses: {
            en: "CCTV cameras are installed in selected properties.",
            hi: "Kuch properties mein CCTV cameras lage hue hain."
        }
    },
    {
        intent: "safety_police",
        phrases: [
            { text: "Is police verification required?", lang: 'en' },
            { text: "Police verification zaroori hai?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, police verification may be required.",
            hi: "Ji haan, police verification ki zaroorat pad sakti hai."
        }
    },
    {
        intent: "booking_visit",
        phrases: [
            { text: "How can I schedule a room visit?", lang: 'en' },
            { text: "Room visit kaise karein?", lang: 'hi' },
            { text: "Room dekhne aa sakte hain?", lang: 'hi' }
        ],
        responses: {
            en: "You can request a visit through the chatbot.",
            hi: "Aap chatbot ke zariye visit request kar sakte hain."
        }
    },
    {
        intent: "booking_online",
        phrases: [
            { text: "Can I book the room online?", lang: 'en' },
            { text: "Online booking ho jayegi?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, online booking is available for selected rooms.",
            hi: "Ji haan, kuch rooms ke liye online booking available hai."
        }
    },
    {
        intent: "booking_hold",
        phrases: [
            { text: "Can I hold the room?", lang: 'en' },
            { text: "Room hold kar sakte hain?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, rooms can be held for a limited time.",
            hi: "Ji haan, rooms ko kuch samay ke liye hold kiya ja sakta hai."
        }
    },
    {
        intent: "booking_owner",
        phrases: [
            { text: "Can I get the owner’s contact details?", lang: 'en' },
            { text: "Owner ka number milega?", lang: 'hi' }
        ],
        responses: {
            en: "Owner details are shared after confirmation.",
            hi: "Confirmation ke baad owner ki details share ki jati hain."
        }
    },
    {
        intent: "docs_req",
        phrases: [
            { text: "What documents are required?", lang: 'en' },
            { text: "Kaunse documents chahiye?", lang: 'hi' }
        ],
        responses: {
            en: "A valid ID proof like Aadhaar card is required.",
            hi: "Ek valid ID proof jaise Aadhaar card ki zaroorat hoti hai."
        }
    },
    {
        intent: "docs_agreement",
        phrases: [
            { text: "Will I get a rent agreement?", lang: 'en' },
            { text: "Rent agreement milega?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, a rent agreement will be provided.",
            hi: "Ji haan, rent agreement diya jayega."
        }
    },
    {
        intent: "docs_address",
        phrases: [
            { text: "Will I get address proof?", lang: 'en' },
            { text: "Address proof milega?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, address proof can be provided after agreement.",
            hi: "Ji haan, agreement ke baad address proof diya ja sakta hai."
        }
    },
    {
        intent: "movein_when",
        phrases: [
            { text: "When can I move in?", lang: 'en' },
            { text: "Kab shift ho sakte hain?", lang: 'hi' }
        ],
        responses: {
            en: "You can move in as per the room’s availability date.",
            hi: "Aap room ki availability date ke hisab se move-in kar sakte hain."
        }
    },
    {
        intent: "stay_min",
        phrases: [
            { text: "What is the minimum stay period?", lang: 'en' },
            { text: "Kam se kam kitne din rehna padega?", lang: 'hi' }
        ],
        responses: {
            en: "Minimum stay is usually one month.",
            hi: "Kam se kam ek mahine rehna zaroori hota hai."
        }
    },
    {
        intent: "exit_notice",
        phrases: [
            { text: "What is the notice period?", lang: 'en' },
            { text: "Notice period kitna hai?", lang: 'hi' },
            { text: "Room chodne se pehle kab batana hoga?", lang: 'hi' }
        ],
        responses: {
            en: "Notice period is usually one month.",
            hi: "Notice period aamtaur par ek mahine ka hota hai."
        }
    },
    {
        intent: "exit_refund",
        phrases: [
            { text: "When will I get my deposit back?", lang: 'en' },
            { text: "Deposit kab wapas milega?", lang: 'hi' }
        ],
        responses: {
            en: "The deposit is refunded after vacating the room.",
            hi: "Room khali karne ke baad deposit refund kiya jata hai."
        }
    },
    {
        intent: "maint_issue",
        phrases: [
            { text: "What if there is a maintenance issue?", lang: 'en' },
            { text: "Maintenance ki problem ho toh?", lang: 'hi' },
            { text: "Light ya paani kharab ho toh?", lang: 'hi' }
        ],
        responses: {
            en: "You can report the issue, and it will be resolved.",
            hi: "Aap issue report kar sakte hain, usse theek kar diya jayega."
        }
    },
    {
        intent: "maint_who",
        phrases: [
            { text: "Who handles maintenance problems?", lang: 'en' },
            { text: "Maintenance kaun dekhta hai?", lang: 'hi' }
        ],
        responses: {
            en: "Maintenance is handled by the owner or support team.",
            hi: "Maintenance owner ya support team sambhalti hai."
        }
    },
    {
        intent: "premium_avail",
        phrases: [
            { text: "Do you have premium rooms?", lang: 'en' },
            { text: "Premium room hai?", lang: 'hi' },
            { text: "Luxury room milega?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, premium and fully furnished rooms are available.",
            hi: "Ji haan, premium aur fully furnished rooms available hain."
        }
    },
    {
        intent: "premium_housekeeping",
        phrases: [
            { text: "Is housekeeping service available?", lang: 'en' },
            { text: "Safai karne wala aata hai?", lang: 'hi' }
        ],
        responses: {
            en: "Housekeeping is available in selected premium rooms.",
            hi: "Kuch premium rooms mein housekeeping available hoti hai."
        }
    },
    {
        intent: "premium_noise",
        phrases: [
            { text: "Is the environment noise-free?", lang: 'en' },
            { text: "Shor toh nahi hota?", lang: 'hi' },
            { text: "Shanti hai wahan?", lang: 'hi' }
        ],
        responses: {
            en: "Yes, premium rooms are located in quiet areas.",
            hi: "Ji haan, premium rooms shaanth areas mein located hain."
        }
    },
    {
        intent: "greeting",
        phrases: [
            { text: "Namaste", lang: 'hi' },
            { text: "Kaise ho", lang: 'hi' },
            { text: "Hi", lang: 'en' },
            { text: "Hello", lang: 'en' },
            { text: "Hey", lang: 'en' },
            { text: "Start", lang: 'en' }
        ],
        responses: {
            hi: "Namaste! 🙏 PropertyHub mein aapka swagat hai. Kripya apna sawal puchein.",
            en: "Hello! Welcome to PropertyHub. Please ask your question."
        }
    }
];
