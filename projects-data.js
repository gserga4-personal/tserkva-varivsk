const PROJECTS_DATA = [
  {
    id: "01-sip-cable",
    slug: "projects/01-sip-cable.html",
    category: "house",
    status: "urgent", // urgent | needed | desired | closed
    uah: "2 350 грн",
    usd: "~$52",
    cropImg: "media/crops/01-sip-crop.jpg",
    schemeImg: "media/schemes/01-sip-scheme.jpg",
    updatedAt: "Грудень 2026",
    uk: {
      categoryLabel: "Дім молитви · Електрика",
      title: "Заміна аварійного ввідного проводу СІП від стовпа",
      shortDesc: "Новий ізольований кабель 30 м та арматура від опори до щитка для безпечного підключення фахівцями ДТЕК.",
      problem: "Старий ввідний провід від стовпа до Дому молитви зношений, має пошкодження ізоляції та не відповідає сучасним нормам безпеки. Це створює ризик короткого замикання та перебоїв з електропостачанням під час служінь.",
      solution: "Закупити 30 метрів самонесучого ізольованого проводу СІП-4 2×16 (на проліт 25 м із необхідним запасом для однофазного вводу 220 В), анкерну й проколюючу арматуру та гофротрубу до ввідного щитка. Підключення виконають фахівці ДТЕК.",
      budgetItems: [
        { name: "Провід СІП-4 2×16 (30 м на проліт 25 м із запасом)", cost: "1 350 грн" },
        { name: "Анкерна та проколююча арматура, кронштейн", cost: "650 грн" },
        { name: "Гофротруба УФ-стійка, кріплення до ввідного щитка", cost: "350 грн" }
      ],
      results: [
        "Безпечне та стабільне електропостачання Дому молитви у будь-яку погоду.",
        "Усунення аварійної ділянки на вводі перед зимовим сезоном.",
        "Офіційне підключення вузла обліку згідно з вимогами ДТЕК."
      ]
    },
    en: {
      categoryLabel: "Prayer House · Electrical",
      title: "Replacement of emergency power service drop cable (SIP)",
      shortDesc: "30 m of new insulated SIP-4 cable and mounting hardware from the utility pole to the main panel for DTEK connection.",
      problem: "The existing overhead power cable from the utility pole to the Prayer House is worn out with degraded insulation, creating fire and outage risks during gatherings.",
      solution: "Purchase 30 m of insulated SIP-4 2×16 cable (for a 25 m span with slack for a single-phase 220 V feed), anchoring/piercing clamps, and UV-resistant conduit to the main breaker box for connection by DTEK technicians.",
      budgetItems: [
        { name: "SIP-4 2×16 insulated cable (30 m for 25 m span + slack)", cost: "1,350 UAH" },
        { name: "Anchoring & insulation-piercing clamps, wall bracket", cost: "650 UAH" },
        { name: "UV-resistant conduit & fasteners to main panel", cost: "350 UAH" }
      ],
      results: [
        "Safe, reliable electricity for the Prayer House in all weather conditions.",
        "Elimination of an urgent electrical hazard.",
        "Code-compliant service entrance ready for DTEK connection."
      ]
    }
  },
  {
    id: "02-chimney",
    slug: "projects/02-chimney.html",
    category: "house",
    status: "urgent",
    uah: "10 000 грн",
    usd: "~$222",
    cropImg: "media/crops/02-chimney-crop.jpg",
    schemeImg: "media/schemes/02-chimney-scheme.jpg",
    updatedAt: "Грудень 2026",
    uk: {
      categoryLabel: "Дім молитви · Опалення",
      title: "Заміна зовнішнього димоходу",
      shortDesc: "Утеплений нержавіючий димохід («сендвіч», ~5 м) із ревізією та конденсатовідвідником замість прогорілої труби.",
      problem: "Стара металева труба димоходу проіржавіла, не утеплена, через що всередині утворюється конденсат, погіршується тяга та зростає пожежна небезпека.",
      solution: "Встановити утеплений нержавіючий димохід типу «сендвіч» (~4,5–5 м від виходу зі стіни до висоти ~6,2 м вище коника) із трійником-ревізією, конденсатовідвідником та надійними кронштейнами.",
      budgetItems: [
        { name: "Труби утеплені нержавіючі «сендвіч» (~5 м.п.)", cost: "6 800 грн" },
        { name: "Трійник із ревізією, конденсатовідвідник, грибок", cost: "1 900 грн" },
        { name: "Стінові кронштейни, хомути та термогерметик", cost: "1 300 грн" }
      ],
      results: [
        "Безпечна робота пічного опалення без диму в приміщенні.",
        "Стабільна тяга та захист фасаду від сажі й конденсату.",
        "Довговічний димохід, який легко чистити через ревізію."
      ]
    },
    en: {
      categoryLabel: "Prayer House · Heating",
      title: "Replacement of exterior chimney",
      shortDesc: "Insulated double-wall stainless steel chimney (~5 m) with inspection tee and condensate drain.",
      problem: "The old uninsulated steel flue pipe is rusted through, causing poor draft, heavy condensation, and fire hazards.",
      solution: "Install an insulated double-wall stainless steel chimney (~4.5–5 m from wall exit to ~6.2 m height) with an inspection tee, condensate drain, and heavy-duty wall brackets.",
      budgetItems: [
        { name: "Double-wall insulated stainless steel pipes (~5 m)", cost: "6,800 UAH" },
        { name: "Inspection tee, condensate drain & rain cap", cost: "1,900 UAH" },
        { name: "Wall brackets, clamps & high-temp sealant", cost: "1,300 UAH" }
      ],
      results: [
        "Safe stove heating with zero smoke backdraft indoors.",
        "Clean facade protected from soot and acidic condensate.",
        "Easy seasonal maintenance via the bottom inspection port."
      ]
    }
  },
  {
    id: "03-firewood",
    slug: "projects/03-firewood.html",
    category: "house",
    status: "urgent",
    uah: "14 000 грн",
    usd: "~$311",
    cropImg: "media/crops/03-firewood-crop.jpg",
    schemeImg: "media/schemes/03-firewood-scheme.jpg",
    updatedAt: "Грудень 2026",
    uk: {
      categoryLabel: "Дім молитви · Опалення",
      title: "Закупівля дров для опалення (4 м³)",
      shortDesc: "4 складометри колотих дров твердих порід (дуб, граб, береза) із доставкою на опалювальний сезон.",
      problem: "Дім молитви опалюється дровами. Без заздалегідь заготовленого запасу сухої твердої деревини неможливо прогріти залу перед недільними зібраннями взимку.",
      solution: "Закупити з доставкою 4 складометри колотих дров твердих порід (дуб, граб, береза) та скласти під навісом для провітрювання.",
      budgetItems: [
        { name: "Колоті дрова твердих порід (дуб, граб, береза) — 4 м³", cost: "12 000 грн" },
        { name: "Доставка та розвантаження у с. Варівськ", cost: "2 000 грн" }
      ],
      results: [
        "Тепла зала зібрань упродовж усього холодного сезону.",
        "Комфортні умови для літніх людей та дітей на недільній школі."
      ]
    },
    en: {
      categoryLabel: "Prayer House · Heating",
      title: "Firewood supply for heating (4 m³)",
      shortDesc: "4 stacked cubic meters of split hardwood (oak, hornbeam, birch) with delivery for the winter season.",
      problem: "The Prayer House relies on wood-burning heating. Without a seasoned supply of hardwood, the hall cannot be warmed for Sunday gatherings.",
      solution: "Purchase and deliver 4 stacked cubic meters of split hardwood (oak, hornbeam, birch) and stack it under cover.",
      budgetItems: [
        { name: "Split hardwood (oak, hornbeam, birch) — 4 m³", cost: "12,000 UAH" },
        { name: "Delivery & unloading in Varivsk", cost: "2,000 UAH" }
      ],
      results: [
        "A warm worship hall throughout the entire cold season.",
        "Comfortable environment for elderly attendees and Sunday school children."
      ]
    }
  },
  {
    id: "04-soffits-gutters",
    slug: "projects/04-soffits-gutters.html",
    category: "house",
    status: "needed",
    uah: "17 400 грн",
    usd: "~$387",
    cropImg: "media/crops/04-soffits-crop.jpg",
    schemeImg: "media/schemes/04-soffits-scheme.jpg",
    updatedAt: "Грудень 2026",
    uk: {
      categoryLabel: "Дім молитви · Покрівля та фасад",
      title: "Підшивка звисів даху (софіти), водостоки та водовідведення",
      shortDesc: "ПВХ-софіти по периметру (~42 м.п.), водостічні ринви (24 м, 4 стояки) та лотки відведення води від фундаменту.",
      problem: "Відкриті звиси даху руйнуються від вологи й птахів, а дощова вода з покрівлі стікає просто під фундамент, підмочуючи цоколь.",
      solution: "Підшити звиси перфорованими ПВХ-софітами (~42 м.п.), змонтувати водостічну систему (24 м ринв, 4 водостічні труби) та встановити 4 поверхневі водовідвідні лотки.",
      budgetItems: [
        { name: "Перфоровані ПВХ-софіти, J-профіль та лобова планка (~42 м.п.)", cost: "8 200 грн" },
        { name: "Водостічна система (ринви 24 м, 4 стояки, кронштейни)", cost: "6 800 грн" },
        { name: "Поверхневі водовідвідні лотки від фундаменту (4 шт.) та кріплення", cost: "2 400 грн" }
      ],
      results: [
        "Захист фундаменту та стін від замокання під час злив і танення снігу.",
        "Вентиляція підпокрівельного простору та охайний вигляд будівлі."
      ]
    },
    en: {
      categoryLabel: "Prayer House · Roof & Exterior",
      title: "Roof eaves soffits, gutters & surface drainage",
      shortDesc: "Ventilated PVC soffits (~42 m), rainwater gutters (24 m, 4 downspouts), and 4 foundation drainage channels.",
      problem: "Exposed roof eaves suffer from moisture and birds, while rainwater pours directly onto the foundation.",
      solution: "Install ventilated PVC soffits around the roof perimeter (~42 m), a rainwater gutter system (24 m gutters, 4 downspouts), and 4 surface drainage channels.",
      budgetItems: [
        { name: "Ventilated PVC soffits, J-channels & fascia trim (~42 m)", cost: "8,200 UAH" },
        { name: "Rainwater gutter system (24 m gutters, 4 downspouts, brackets)", cost: "6,800 UAH" },
        { name: "Surface drainage channels away from foundation (4 pcs)", cost: "2,400 UAH" }
      ],
      results: [
        "Foundation and walls protected from rain and snowmelt erosion.",
        "Proper roof ventilation and clean exterior appearance."
      ]
    }
  },
  {
    id: "05-porch-canopy",
    slug: "projects/05-porch-canopy.html",
    category: "house",
    status: "needed",
    uah: "7 000 грн",
    usd: "~$156",
    cropImg: "media/crops/05-canopy-crop.jpg",
    schemeImg: "media/schemes/05-canopy-scheme.jpg",
    updatedAt: "Грудень 2026",
    uk: {
      categoryLabel: "Дім молитви · Вхідна група",
      title: "Подовжений металевий навіс над головним ґанком",
      shortDesc: "Новий навіс (~2,2 × 2,2 м) над усіма 4 сходинками для захисту літніх людей від снігу й ожеледі.",
      problem: "Старий короткий козирок не перекриває сходинки ґанку — взимку та в дощ на них утворюється лід, що небезпечно для літніх прихожан.",
      solution: "Демонтувати старий козирок і змонтувати подовжений металевий каркас із накриттям (~2,2 × 2,2 м), який повністю накриває всі 4 сходинки.",
      budgetItems: [
        { name: "Профільна труба для каркасу та опорних стійок", cost: "3 400 грн" },
        { name: "Покрівельний профнастил/полікарбонат та планки примикання", cost: "2 500 грн" },
        { name: "Ґрунт-емаль по металу, анкери та витратні матеріали", cost: "1 100 грн" }
      ],
      results: [
        "Безпечний, сухий вхід без ожеледі для літніх людей і дітей.",
        "Захист вхідних дверей від дощу та снігу."
      ]
    },
    en: {
      categoryLabel: "Prayer House · Entrance",
      title: "Extended metal canopy over the main porch",
      shortDesc: "New canopy (~2.2 × 2.2 m) covering all 4 steps to protect elderly visitors from snow and ice.",
      problem: "The old short awning leaves the porch steps exposed to rain and ice, creating a slip hazard for elderly members.",
      solution: "Remove the old awning and install an extended metal frame canopy (~2.2 × 2.2 m) covering all 4 steps.",
      budgetItems: [
        { name: "Steel tubing for frame and support posts", cost: "3,400 UAH" },
        { name: "Roofing sheet metal & flashing", cost: "2,500 UAH" },
        { name: "Anti-rust primer/enamel, anchors & hardware", cost: "1,100 UAH" }
      ],
      results: [
        "Safe, ice-free steps for elderly attendees and children.",
        "Weather protection for the main entrance door."
      ]
    }
  },
  {
    id: "06-ladder",
    slug: "projects/06-ladder.html",
    category: "house",
    status: "needed",
    uah: "10 500 грн",
    usd: "~$233",
    cropImg: "media/crops/06-ladder-crop.jpg",
    schemeImg: "media/schemes/06-ladder-scheme.jpg",
    updatedAt: "Грудень 2026",
    uk: {
      categoryLabel: "Дім молитви · Інструмент",
      title: "Складна 3-секційна алюмінієва драбина (~8,5–9 м)",
      shortDesc: "Надійна драбина 3×12 сходинок для монтажу софітів і водостоків, ремонту фронтонів та чищення димоходу.",
      problem: "У громади немає високої драбини, щоб дістатися до коника даху, фронтонів і димоходу (висота 6–8,5 м) для самостійного ремонту волонтерами.",
      solution: "Придбати складну 3-секційну алюмінієву драбину (3×12 сходинок, робоча висота ~8,5–9 м) із широким стабілізатором.",
      budgetItems: [
        { name: "Драбина алюмінієва 3-секційна (3×12 сходинок, ~8,5–9 м)", cost: "9 700 грн" },
        { name: "Доставка до с. Варівськ", cost: "800 грн" }
      ],
      results: [
        "Волонтери зможуть самостійно змонтувати софіти та водостоки без оренди риштувань.",
        "Постійний інструмент для щорічного чищення димоходу й обслуговування даху."
      ]
    },
    en: {
      categoryLabel: "Prayer House · Equipment",
      title: "Folding 3-section aluminum ladder (~8.5–9 m)",
      shortDesc: "Heavy-duty 3×12 rung ladder for installing soffits and gutters, maintaining gables, and cleaning the chimney.",
      problem: "The congregation lacks a tall ladder to reach the roof ridge, gables, and chimney (6–8.5 m high) for volunteer repairs.",
      solution: "Purchase a folding 3-section aluminum ladder (3×12 rungs, working height ~8.5–9 m) with a wide stabilizer bar.",
      budgetItems: [
        { name: "3-section aluminum extension ladder (3×12 rungs, ~8.5–9 m)", cost: "9,700 UAH" },
        { name: "Delivery to Varivsk", cost: "800 UAH" }
      ],
      results: [
        "Volunteers can install soffits and gutters without renting scaffolding.",
        "Permanent tool for annual chimney sweeping and roof upkeep."
      ]
    }
  },
  {
    id: "07-windows",
    slug: "projects/07-windows.html",
    category: "house",
    status: "needed",
    uah: "5 500 грн",
    usd: "~$122",
    cropImg: "media/crops/07-windows-crop.jpg",
    schemeImg: "media/schemes/07-windows-scheme.jpg",
    updatedAt: "Грудень 2026",
    uk: {
      categoryLabel: "Дім молитви · Теплозбереження",
      title: "Зовнішнє оформлення 11 вікон (відливи та укоси)",
      shortDesc: "Металеві відливи (~14 м.п.) та утеплення й герметизація зовнішніх віконних укосів (~44 м.п.).",
      problem: "Після заміни вікон зовнішні укоси залишилися незахищеними — монтажна піна руйнується від сонця й вологи, через що з'являються протяги.",
      solution: "Змонтувати металеві відливи (~14 м.п.), утеплити та загерметизувати зовнішні укоси всіх 11 вікон (~44 м.п.).",
      budgetItems: [
        { name: "Металеві віконні відливи з полімерним покриттям (~14 м.п.)", cost: "2 100 грн" },
        { name: "Екструдований пінополістирол, клей-сітка та фасадна шпаклівка (~44 м.п.)", cost: "2 500 грн" },
        { name: "Фасадна фарба, герметик та кріплення", cost: "900 грн" }
      ],
      results: [
        "Усунення протягів і втрат тепла навколо 11 вікон.",
        "Захист монтажної піни та охайний вигляд фасаду."
      ]
    },
    en: {
      categoryLabel: "Prayer House · Insulation",
      title: "Exterior finishing of 11 windows (sills & reveals)",
      shortDesc: "Metal window sills (~14 m) and insulation plus weather-sealing of exterior window reveals (~44 m).",
      problem: "Unfinished exterior window reveals expose mounting foam to UV rays and moisture, causing drafts and heat loss.",
      solution: "Install coated metal window sills (~14 m) and insulate/seal exterior reveals on all 11 windows (~44 m).",
      budgetItems: [
        { name: "Coated metal exterior window sills (~14 m)", cost: "2,100 UAH" },
        { name: "XPS foam boards, mesh adhesive & exterior plaster (~44 m)", cost: "2,500 UAH" },
        { name: "Exterior paint, weather sealant & fasteners", cost: "900 UAH" }
      ],
      results: [
        "Elimination of drafts around all 11 windows.",
        "Weatherproof protection and clean exterior finish."
      ]
    }
  },
  {
    id: "08-doors",
    slug: "projects/08-doors.html",
    category: "house",
    status: "needed",
    uah: "12 800 грн",
    usd: "~$284",
    cropImg: "media/crops/08-doors-crop.jpg",
    schemeImg: "media/schemes/08-doors-scheme.jpg",
    updatedAt: "Грудень 2026",
    uk: {
      categoryLabel: "Дім молитви · Інтер'єр та тепло",
      title: "Заміна 2 стандартних дверей та 1 складані двері-гармошка",
      shortDesc: "Два нові дверні блоки замість зношених і складані двері-гармошка між залою та кухнею для збереження тепла.",
      problem: "Двоє старих міжкімнатних дверей перекошені й погано зачиняються, а відкритий проріз між залою та кухнею випускає тепло під час богослужіння.",
      solution: "Замінити 2 стандартні дверні блоки в зборі та встановити глухі складані двері-гармошку між залою і кухнею.",
      budgetItems: [
        { name: "Стандартні міжкімнатні дверні блоки в зборі з фурнітурою (2 шт.)", cost: "8 400 грн" },
        { name: "Складані двері-гармошка між залою та кухнею з направляючою", cost: "3 600 грн" },
        { name: "Монтажна піна, анкери та витратні матеріали", cost: "800 грн" }
      ],
      results: [
        "Збереження тепла в залі зібрань у холодну пору року.",
        "Зручне зонування простору для недільної школи та чаювання."
      ]
    },
    en: {
      categoryLabel: "Prayer House · Interior & Warmth",
      title: "Replacement of 2 standard doors & 1 folding door",
      shortDesc: "Two new interior door units plus a folding door between the hall and kitchen to retain heat.",
      problem: "Two old interior doors are warped, and the open doorway between the hall and kitchen lets heat escape during services.",
      solution: "Replace 2 standard interior door sets and install a solid folding accordion door between the hall and kitchen.",
      budgetItems: [
        { name: "Standard interior door units with frames & hardware (2 sets)", cost: "8,400 UAH" },
        { name: "Solid folding door between hall and kitchen with track", cost: "3,600 UAH" },
        { name: "Mounting foam, anchors & installation supplies", cost: "800 UAH" }
      ],
      results: [
        "Better heat retention in the worship hall during winter.",
        "Flexible space zoning for Sunday school and fellowship tea."
      ]
    }
  },
  {
    id: "09-restroom",
    slug: "projects/09-restroom.html",
    category: "house",
    status: "needed",
    uah: "16 000 грн",
    usd: "~$356",
    cropImg: "media/crops/09-restroom-crop.jpg",
    schemeImg: "media/schemes/09-restroom-scheme.jpg",
    updatedAt: "Грудень 2026",
    uk: {
      categoryLabel: "Дім молитви · Санітарія",
      title: "Утеплений вуличний туалет «спина до спини» з обігрівом",
      shortDesc: "Споруда на 2 окремі входи (чоловічий та жіночий) з утепленням, вентиляцією, світлом і безпечним обігрівом.",
      problem: "Старий вуличний туалет холодний, тісний і незручний для літніх людей та дітей, особливо в осінньо-зимовий період.",
      solution: "Збудувати утеплену споруду (~1,3–1,4 × 2,1–2,3 м) над наявною ямою на 2 протилежні входи (чоловіче відділення з настінним пісуаром, жіноче — цегляний поміст із теплим сидінням), вентиляцією Ø110 мм, освітленням, дифавтоматом та обігрівачем.",
      budgetItems: [
        { name: "Пиломатеріали, ОСБ/профнастил, покрівля та утеплювач (пінопласт/мінвата)", cost: "8 500 грн" },
        { name: "Сантехніка (настінний пісуар, тепле сидіння, труба вентиляції Ø110 мм)", cost: "3 200 грн" },
        { name: "Електрика та безпека (кабель, дифавтомат, світильники, керамічний обігрівач)", cost: "2 800 грн" },
        { name: "Цегла, цемент, дверна фурнітура та кріплення", cost: "1 500 грн" }
      ],
      results: [
        "Теплі, чисті та безпечні санітарні умови для літніх прихожан і дітей.",
        "Роздільні чоловіча та жіноча кабіни з повноцінною вентиляцією."
      ]
    },
    en: {
      categoryLabel: "Prayer House · Sanitation",
      title: "Insulated heated back-to-back outdoor restroom",
      shortDesc: "Two-entrance structure (men’s & women’s stalls) with insulation, ventilation, lighting, and safe heating.",
      problem: "The existing outdoor restroom is cold and uncomfortable for elderly visitors and children during autumn and winter.",
      solution: "Build an insulated structure (~1.3–1.4 × 2.1–2.3 m) over the existing pit with 2 opposite entrances (men's stall with wall urinal; women's with insulated seat), Ø110 mm ventilation, lighting, RCBO breaker, and heater.",
      budgetItems: [
        { name: "Lumber, OSB/metal siding, roofing & insulation", cost: "8,500 UAH" },
        { name: "Plumbing fixtures (wall urinal, insulated seat, Ø110 mm vent pipe)", cost: "3,200 UAH" },
        { name: "Electrical & safety (cable, RCBO breaker, lights, ceramic heater)", cost: "2,800 UAH" },
        { name: "Brick, cement, door hardware & fasteners", cost: "1,500 UAH" }
      ],
      results: [
        "Warm, clean, and safe restroom facilities for elderly attendees and children.",
        "Separate men's and women's stalls with proper ventilation."
      ]
    }
  },
  {
    id: "10-washbasin",
    slug: "projects/10-washbasin.html",
    category: "house",
    status: "desired",
    uah: "2 600 грн",
    usd: "~$58",
    cropImg: "media/crops/10-washbasin-crop.jpg",
    schemeImg: "media/schemes/10-washbasin-scheme.jpg",
    updatedAt: "Грудень 2026",
    uk: {
      categoryLabel: "Дім молитви · Кухня та гігієна",
      title: "Наливний дачний рукомийник «Мойдодир»",
      shortDesc: "Автономний умивальник із тумбою, нержавіючою мийкою, бачком із краном та дзеркалом для кухні.",
      problem: "У будинку немає централізованого водогону, тому мити руки й посуд під час приготування частування доводиться з відра та ковша.",
      solution: "Придбати автономний наливний рукомийник «Мойдодир» із тумбою, мийкою з нержавіючої сталі, бачком на 10–15 л та сифоном.",
      budgetItems: [
        { name: "Умивальник «Мойдодир» із тумбою, бачком і нержавіючою мийкою", cost: "2 300 грн" },
        { name: "Сифон, ємність для зливу та доставка", cost: "300 грн" }
      ],
      results: [
        "Гігієнічне миття рук і посуду без підключення до водопроводу.",
        "Зручність для сестер, які готують чай та обіди для громади."
      ]
    },
    en: {
      categoryLabel: "Prayer House · Kitchen & Hygiene",
      title: "Gravity-fed washbasin unit (“Moidodyr”)",
      shortDesc: "Self-contained washbasin cabinet with stainless steel sink, water tank with tap, and mirror.",
      problem: "The building has no running water, making handwashing and dishwashing during fellowship meals cumbersome.",
      solution: "Purchase a self-contained gravity-fed washbasin cabinet with a 10–15 L water tank, stainless steel sink, and drain.",
      budgetItems: [
        { name: "Gravity-fed washbasin cabinet with tank & stainless sink", cost: "2,300 UAH" },
        { name: "Drain siphon, catch bucket & delivery", cost: "300 UAH" }
      ],
      results: [
        "Hygienic handwashing and dishwashing without plumbing.",
        "Convenience for volunteers preparing tea and meals."
      ]
    }
  },
  {
    id: "11-chair-covers",
    slug: "projects/11-chair-covers.html",
    category: "house",
    status: "desired",
    uah: "18 000 грн",
    usd: "~$400",
    cropImg: "media/crops/11-chairs-crop.jpg",
    schemeImg: "media/schemes/11-chairs-scheme.jpg",
    updatedAt: "Грудень 2026",
    uk: {
      categoryLabel: "Дім молитви · Комфорт зали",
      title: "Утеплені чохли на 40 стільців у залу зібрань",
      shortDesc: "40 м’яких знімних чохлів із поролоновою підкладкою (по 450 грн/шт.) на жорсткі фанерні стільці.",
      problem: "У залі зібрань стоять жорсткі фанерні стільці типу ISO — взимку на них холодно й важко сидіти літнім людям під час богослужіння.",
      solution: "Пошити або закупити 40 знімних утеплених чохлів із поролоновою/синтепоновою підкладкою (15–20 мм) на спинку та сидіння.",
      budgetItems: [
        { name: "Утеплені знімні чохли на стільці ISO (40 шт. × 450 грн)", cost: "18 000 грн" }
      ],
      results: [
        "Теплі та м'які місця для літніх прихожан і гостей.",
        "Знімні чохли легко прати, що зберігає охайний вигляд зали."
      ]
    },
    en: {
      categoryLabel: "Prayer House · Hall Comfort",
      title: "Insulated covers for 40 chairs in the assembly hall",
      shortDesc: "40 soft removable padded covers (450 UAH each) for rigid plywood chairs.",
      problem: "The assembly hall uses rigid plywood ISO chairs that become cold and uncomfortable for elderly attendees during winter services.",
      solution: "Sew or purchase 40 removable padded covers (15–20 mm foam/sintepon padding) for seat and backrest.",
      budgetItems: [
        { name: "Padded removable chair covers (40 pcs × 450 UAH)", cost: "18,000 UAH" }
      ],
      results: [
        "Warm, comfortable seating for elderly members and guests.",
        "Machine-washable covers keep the worship hall neat."
      ]
    }
  },
  {
    id: "12-door-painting",
    slug: "projects/12-door-painting.html",
    category: "house",
    status: "desired",
    uah: "3 500 грн",
    usd: "~$78",
    cropImg: "media/crops/12-painting-crop.jpg",
    schemeImg: "media/schemes/12-painting-scheme.jpg",
    updatedAt: "Грудень 2026",
    uk: {
      categoryLabel: "Дім молитви · Інтер'єр",
      title: "Внутрішнє фарбування 6 дверей з укосами",
      shortDesc: "Шліфування, ґрунтування та фарбування безпечною акриловою емаллю без запаху на водній основі.",
      problem: "Старе покриття на 6 внутрішніх дверях і укосах облущилося й потребує оновлення.",
      solution: "Зашліфувати, зашпаклювати та пофарбувати 6 дверних блоків і укосів поліуретан-акриловою емаллю без запаху на водній основі.",
      budgetItems: [
        { name: "Поліуретан-акрилова емаль без запаху на водній основі (2 × 2,5 л)", cost: "2 100 грн" },
        { name: "Ґрунтівка, шпаклівка по дереву, наждачний папір", cost: "800 грн" },
        { name: "Валики, пензлі, малярна стрічка та плівка", cost: "600 грн" }
      ],
      results: [
        "Світлий, оновлений вигляд усіх кімнат Дому молитви.",
        "Безпечне фарбування без токсичного запаху."
      ]
    },
    en: {
      categoryLabel: "Prayer House · Interior",
      title: "Interior painting of 6 doors with reveals",
      shortDesc: "Sanding, priming, and painting with safe, odorless water-based acrylic enamel.",
      problem: "Old paint on 6 interior doors and reveals is peeling and worn.",
      solution: "Sand, patch, prime, and paint 6 doors and frames with odorless water-based polyurethane-acrylic enamel.",
      budgetItems: [
        { name: "Odorless water-based polyurethane-acrylic enamel (2 × 2.5 L)", cost: "2,100 UAH" },
        { name: "Primer, wood filler & sanding supplies", cost: "800 UAH" },
        { name: "Rollers, brushes, painter's tape & drop cloths", cost: "600 UAH" }
      ],
      results: [
        "Bright, refreshed interior across all rooms of the Prayer House.",
        "Safe, odor-free application."
      ]
    }
  },
  {
    id: "15-fence",
    slug: "projects/15-fence.html",
    category: "house",
    status: "desired",
    uah: "23 500 грн",
    usd: "~$522",
    cropImg: "media/crops/15-fence-crop.jpg",
    schemeImg: "media/schemes/15-fence-scheme.jpg",
    updatedAt: "Грудень 2026",
    uk: {
      categoryLabel: "Дім молитви · Територія",
      title: "Додатковий 3D-паркан між ділянками (30 м)",
      shortDesc: "30 м зварної огорожі RAL 6005 в одному стилі з наявним зеленим парканом: 12 секцій на 13 металевих стовпах.",
      problem: "Для розмежування та облаштування межі між ділянками потрібно добудувати 30 м огорожі в одному стилі з наявним зеленим секційним 3D-парканом (RAL 6005).",
      solution: "Змонтувати 30 м.п. зварної 3D-огорожі (12 секцій 1,5 × 2,5 м, RAL 6005, пруток 4×4 мм) на 13 металевих профільних стовпах 60×40 мм (2,0 м, RAL 6005 із заглушками) за допомогою 39 кріплень (скоба + болт М6, по 3 шт. на стовп) із бетонуванням основ.",
      budgetItems: [
        { name: "Секція зварна 3D-панель Стандарт (1,5 × 2,5 м, пруток 4×4 мм, RAL 6005) — 12 шт. × 1 313 грн", cost: "15 756 грн" },
        { name: "Стовп профільний 60×40 мм (2,0 м, оцинкований, RAL 6005, із заглушкою) — 13 шт. × 393 грн", cost: "5 109 грн" },
        { name: "Кріплення Стандарт (скоба + болт М6, RAL 6005; по 3 шт. на стовп) — 39 шт. × 20 грн", cost: "780 грн" },
        { name: "Матеріали для бетонування основ (цемент 25 кг × 7 мішків, пісок, щебінь)", cost: "1 855 грн" }
      ],
      results: [
        "Чітко окреслена межа між ділянками в одному стилі з наявною огорожею.",
        "Охайніший вигляд території Дому молитви."
      ]
    },
    en: {
      categoryLabel: "Prayer House · Grounds",
      title: "Additional 3D fence between the plots (30 m)",
      shortDesc: "30 m of welded RAL 6005 fencing matching the existing green fence: 12 sections on 13 metal posts.",
      problem: "To mark and arrange the boundary between the plots, 30 m of fencing is needed in the same style as the existing green sectional 3D fence (RAL 6005).",
      solution: "Install 30 linear meters of welded 3D fencing (12 sections of 1.5 × 2.5 m, RAL 6005, 4×4 mm wire) on 13 metal profile posts of 60×40 mm (2.0 m, RAL 6005, with caps), using 39 fasteners (bracket + M6 bolt, 3 per post) and concrete footings.",
      budgetItems: [
        { name: "Welded 3D panel, Standard (1.5 × 2.5 m, 4×4 mm wire, RAL 6005) — 12 pcs × 1,313 UAH", cost: "15,756 UAH" },
        { name: "Profile post 60×40 mm (2.0 m, galvanized, RAL 6005, with cap) — 13 pcs × 393 UAH", cost: "5,109 UAH" },
        { name: "Fasteners, Standard (bracket + M6 bolt, RAL 6005; 3 per post) — 39 pcs × 20 UAH", cost: "780 UAH" },
        { name: "Concrete footing materials (cement 25 kg × 7 bags, sand, gravel)", cost: "1,855 UAH" }
      ],
      results: [
        "A clearly marked boundary between the plots, in the same style as the existing fence.",
        "A neater look for the Prayer House grounds."
      ]
    }
  },
  {
    id: "13-fuel-transport",
    slug: "projects/13-fuel-transport.html",
    category: "ministry",
    status: "needed",
    uah: "33 600 грн",
    usd: "~$747",
    cropImg: "media/crops/13-fuel-crop.jpg",
    schemeImg: "media/schemes/13-fuel-scheme.jpg",
    updatedAt: "Грудень 2026",
    uk: {
      categoryLabel: "Служіння людям · II півріччя 2027",
      title: "Пальне та транспорт для служіння (12 виїздів)",
      shortDesc: "Регулярні поїздки команди з Києва та підвіз літніх людей із сусідніх сіл Олізарівка та Кропивня.",
      problem: "Наявного фінансування пального вистачає орієнтовно на перше півріччя 2027 року. Без покриття витрат на пальне команда не зможе приїжджати з Києва (105 км в один бік), а мешканці сусідніх сіл без транспорту залишаться без недільних зібрань.",
      solution: "Забезпечити 12 регулярних виїздів місіонерської команди у II півріччі 2027 року та місцеві рейси для підвозу літніх людей і сімей із дітьми з Олізарівки, Рахваловки та Кропивні.",
      budgetItems: [
        { name: "Пальне на 12 виїздів команди Київ — Варівськ — сусідні села (12 × 2 800 грн)", cost: "33 600 грн" }
      ],
      results: [
        "Безперервні живі богослужіння та недільна школа протягом усього 2027 року.",
        "Можливість підвозити людей із інвалідністю та літніх мешканців із сусідніх сіл.",
        "Доставка ліків, дров і гуманітарної допомоги по селах."
      ]
    },
    en: {
      categoryLabel: "Outreach & Ministry · H2 2027",
      title: "Fuel & transport for ministry (12 trips)",
      shortDesc: "Regular missionary team trips from Kyiv and rides for elderly villagers from Olizarivka and Kropyvnia.",
      problem: "Current fuel funding covers only the first half of 2027. Without fuel support, the Kyiv team cannot travel 105 km each way, and villagers without cars cannot attend Sunday gatherings.",
      solution: "Fund 12 regular ministry trips in H2 2027, including local shuttle runs for elderly residents and families from Olizarivka, Rakhvalivka, and Kropyvnia.",
      budgetItems: [
        { name: "Fuel for 12 round trips Kyiv – Varivsk – neighboring villages (12 × 2,800 UAH)", cost: "33,600 UAH" }
      ],
      results: [
        "Uninterrupted in-person Sunday services and Sunday school throughout 2027.",
        "Reliable rides for elderly and disabled villagers from nearby villages.",
        "Delivery of medicine and humanitarian aid."
      ]
    }
  },
  {
    id: "14-food-packages",
    slug: "projects/14-food-packages.html",
    category: "ministry",
    status: "needed",
    uah: "82 800 грн",
    usd: "~$1 840",
    cropImg: "media/crops/14-food-crop.jpg",
    schemeImg: "media/schemes/14-food-scheme.jpg",
    updatedAt: "Грудень 2026",
    uk: {
      categoryLabel: "Служіння людям · II півріччя 2027",
      title: "Продуктові набори та євангелізаційні заходи",
      shortDesc: "6 щомісячних роздач наборів для 24 родин громади та 3 святкові заходи для нових гостей із частуванням.",
      problem: "Більшість постійних відвідувачів церкви у Варівську та навколишніх селах — самотні пенсіонери та вразливі родини, для яких базова продуктова підтримка і теплий обід після зібрання є суттєвою допомогою.",
      solution: "Організувати у II півріччі 2027 року 6 щомісячних роздач продуктових наборів (по 24 набори) для постійної громади та провести 3 великі євангелізаційні/святкові зустрічі для нових односельців.",
      budgetItems: [
        { name: "Щомісячні базові продуктові набори (6 міс. × 24 набори × 450 грн)", cost: "64 800 грн" },
        { name: "3 святкові/євангелізаційні заходи (додаткові набори та частування)", cost: "18 000 грн" }
      ],
      results: [
        "Регулярна підтримка 24 вразливих родин та самотніх літніх людей у селах.",
        "Тепла гостинність та знайомство нових жителів із Євангелієм на святкових зустрічах."
      ]
    },
    en: {
      categoryLabel: "Outreach & Ministry · H2 2027",
      title: "Food packages & evangelistic outreach events",
      shortDesc: "6 monthly food distributions for 24 congregation families plus 3 holiday outreach events for new guests.",
      problem: "Most regular church attendees in Varivsk and neighboring villages are lonely pensioners and vulnerable families who rely on basic food assistance.",
      solution: "Provide 6 monthly food package distributions (24 packages/month) in H2 2027 alongside 3 major holiday/evangelistic gatherings for new local guests.",
      budgetItems: [
        { name: "Monthly basic food packages (6 mos × 24 packages × 450 UAH)", cost: "64,800 UAH" },
        { name: "3 holiday/evangelistic outreach events (extra packages & meals)", cost: "18,000 UAH" }
      ],
      results: [
        "Consistent food support for 24 vulnerable families and elderly villagers.",
        "Warm hospitality welcoming new neighbors to the Gospel community."
      ]
    }
  }
];

const STATUS_META = {
  urgent: {
    uk: "Терміново",
    en: "Urgent",
    badgeClass: "bg-rose-100 text-rose-800 border border-rose-200",
    dotClass: "bg-rose-600"
  },
  needed: {
    uk: "Потрібно",
    en: "Needed",
    badgeClass: "bg-amber-100 text-amber-900 border border-amber-200",
    dotClass: "bg-amber-600"
  },
  desired: {
    uk: "Бажано",
    en: "Desired",
    badgeClass: "bg-sky-100 text-sky-800 border border-sky-200",
    dotClass: "bg-sky-600"
  },
  closed: {
    uk: "Закрито",
    en: "Funded",
    badgeClass: "bg-emerald-100 text-emerald-800 border border-emerald-200",
    dotClass: "bg-emerald-600"
  }
};
