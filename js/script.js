// Slideshow
let slideIndex = 0;
const slides = document.querySelectorAll('.mySlides');
function showSlides() {
    slides.forEach(s => s.style.display = 'none');
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].style.display = 'block';
}
setInterval(showSlides, 4500);
showSlides();

let cart = []; // Fixed: Defined cart array to prevent undefined error

// Custom smooth scroll function
function smoothScrollTo(element, duration = 800) {
    const start = window.scrollY;
    const target = element.getBoundingClientRect().top + start - 50; // Offset by 50px to account for nav/header if needed
    const startTime = performance.now();

    function animate(time) {
        const elapsed = time - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = progress * (2 - progress); // Quadratic ease-out for smoothness

        window.scrollTo(0, start + (target - start) * eased);

        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }

    requestAnimationFrame(animate);
}

const readMoreButton = document.querySelector('.read-more-button');
readMoreButton.addEventListener('click', function () {
    const servicesContainer = document.querySelector('.services-container');
    let moreServicesDiv = document.querySelector('#more-services');
    if (!moreServicesDiv) {
        // Insert only if not already added
        const moreServices = `
            <div id="more-services">
                <div class="service-category"><h2 data-en="skin_care_treatments">SKIN CARE TREATMENTS</h2>
                    <div class="service-item"><p data-en="carbon_peel">Carbon peel</p><button class="add-to-cart">+</button></div>
                    <div class="service-item"><p data-en="tattoo_laser">Tattoo laser</p><button class="add-to-cart">+</button></div>
                    <div class="service-item"><p data-en="bb_glow">BB glow treatment</p><button class="add-to-cart">+</button></div>
                    <div class="service-item"><p data-en="israel_peel">Israel peel</p><button class="add-to-cart">+</button></div>
                    <div class="service-item"><p data-en="plasma_treatment">Plasma treatment</p><button class="add-to-cart">+</button></div>
                    <div class="service-item"><p data-en="microneedling_vitamins">Microneedling with vitamins</p><button class="add-to-cart">+</button></div>
                    <div class="service-item"><p data-en="moisturising_lip_brush">Moisturising lip brush</p><button class="add-to-cart">+</button></div>
                    <div class="service-item"><p data-en="dermaplaning_skin">Dermaplaning skin treatment</p><button class="add-to-cart">+</button></div>
                    <div class="service-item"><p data-en="skin_repair_laser">Skin repair after laser tattoo removal</p><button class="add-to-cart">+</button></div>
                    <div class="service-item"><p data-en="plasma_wart_removal">Plasma for wart removal</p><button class="add-to-cart">+</button></div>
                    <div class="service-item"><p data-en="rejuvenation_treatment">Rejuvenation treatment</p><button class="add-to-cart">+</button></div>
                </div>
                <div class="service-category"><h2 data-en="waxing">WAXING</h2>
                    <div class="service-item"><p data-en="brazilian_waxing">Brazilian waxing</p><button class="add-to-cart">+</button></div>
                    <div class="service-item"><p data-en="underarms">Underarms</p><button class="add-to-cart">+</button></div>
                    <div class="service-item"><p data-en="lip_lift">Lip lift</p><button class="add-to-cart">+</button></div>
                    <div class="service-item"><p data-en="facials">Facials</p><button class="add-to-cart">+</button></div>
                </div>
                <div class="service-category"><h2 data-en="man_eyebrow_treatment">MAN EYEBROW AND TREATMENT</h2>
                    <div class="service-item"><p data-en="skin_care_clean">Skin care clean and treatment</p><button class="add-to-cart">+</button></div>
                    <div class="service-item"><p data-en="scalp_micro">Scalp micropigmentation</p><button class="add-to-cart">+</button></div>
                    <div class="service-item"><p data-en="eyebrows_threading">Eyebrows threading</p><button class="add-to-cart">+</button></div>
                    <div class="service-item"><p data-en="blush_lips">Blush lips effect</p><button class="add-to-cart">+</button></div>
                    <div class="service-item"><p data-en="laser_tattoo_rem">Laser tattoo removal</p><button class="add-to-cart">+</button></div>
                    <div class="service-item"><p data-en="melasma_treat">Melasma treatment</p><button class="add-to-cart">+</button></div>
                </div>
                <button class="show-less-button" data-en="show_less">SHOW LESS</button>
            </div>
        `;
        servicesContainer.insertAdjacentHTML('beforeend', moreServices);
        moreServicesDiv = document.querySelector('#more-services');
        // Re-attach add-to-cart buttons for the new content (only needs to be done once)
        document.querySelectorAll('#more-services .add-to-cart').forEach(btn => {
            btn.onclick = () => {
                const service = btn.parentElement.querySelector('p').textContent;
                cart.push(service);
                alert('Added to cart: ' + service);
            };
        });
        // Attach show less button handler
        const showLessButton = document.querySelector('.show-less-button');
        if (showLessButton) {
            showLessButton.addEventListener('click', function () {
                if (moreServicesDiv) {
                    moreServicesDiv.style.display = 'none';
                }
                readMoreButton.style.display = 'inline-block';
                // Use custom smooth scroll to the All Services section
                const allServicesSection = document.getElementById('all-services');
                if (allServicesSection) {
                    smoothScrollTo(allServicesSection, 800); // 800ms for smoother, slower transition
                }
            });
        }
    }
    // Show the more services and hide the read more button
    if (moreServicesDiv) {
        moreServicesDiv.style.display = 'block';
    }
    this.style.display = 'none';
});
// FULL SITE TRANSLATION SYSTEM
const translations = {
    en: {
        services: "SERVICES", men: "FOR MEN", about: "ABOUT ME", contact: "CONTACT",
        book: "BOOK NOW", courses: "COURSES",
        before_after: "Before & After",
        about_title: "ABOUT ME",
        about_text: "Ten years ago, when I took my first steps into the profession of permanent makeup...",
        footer_copyright: "© 2025 Regiane Carvalho — Crafted with love in Amsterdam",
        eyebrows: "EYEBROWS",
        permanent_makeup: "PERMANENT MAKEUP",
        skincare: "SKINCARE",
        brazilian_waxing: "BRAZILIAN WAXING",
        eyelashes: "EYELASHES",
        women_title: "EYEBROW TREATMENT SPECIALIST",
        shadow_eyebrows: "SHADOW EYEBROWS",
        full_face_waxing: "FULL FACE WAXING",
        eyebrows_threading: "EYEBROWS THREADING",
        threading_henna: "THREADING DESIGNER WITH HENNA",
        microneedling_vitamin: "MICRONEEDLING WITH VITAMIN",
        brows_laminate: "BROWS LAMINATE",
        brows_laminate_color: "BROWS LAMINATE WITH COLOR",
        threading_lips: "THREADING FOR LIPS",
        microneedling_nano: "MICRONEEDLING NANO HAIR STROKES",
        mix_microneedling_shadow: "MIX MICRONEEDLING AND SHADOW",
        man_title: "SPECIALIST FOR MAN TREATMENTS",
        skin_care_clean: "SKIN CARE CLEAN AND TREATMENT",
        scalp_micro: "SCALP MICROPIGMENTATION",
        hollywood_peel: "HOLLYWOOD LASER PEEL",
        melasma_treat: "MELASMA TREATMENT",
        laser_tattoo_rem: "LASER TATTOO REMOVAL",
        blush_lips: "BLUSH LIPS EFFECT",
        eyebrows_waxing: "EYEBROWS WAXING",
        all_services_title: "ALL SERVICES",
        eyebrow_designer: "EYEBROW DESIGNER",
        permanent_make_up: "PERMANENT MAKE UP",
        henna_hair_removal: "HENNA HAIR REMOVAL",
        microneedling_eyebrow_growth: "MICRONEEDLING FOR EYEBROW HAIR GROWTH",
        microneedles_eyebrows_hairlines: "MICRONEEDLES FOR EYEBROWS WITH HAIRLINES",
        eyebrows_shading: "EYEBROWS SHADING TECHNIQUE",
        permanent_makeup_lips: "PERMANENT MAKE UP FOR LIPS",
        lips_neutralisation: "LIPS NEUTRALISATION FOR DARK COLOURS",
        permanent_eyeliner_3: "PERMANENT MAKE UP WITH THE EYELINER 3 TECHNIQUES",
        areola_recon: "AREOLA RECONSTRUCTION",
        scar_camouflage: "SCAR CAMOUFLAGE",
        read_more: "READ MORE",
        about_p1: "Ten years ago, when I took my first steps into the profession of permanent makeup, I dove headfirst into a world of colors and techniques that transform lives. From the beginning, I knew this would be a challenging journey, but also full of gratification.",
        about_p2: "In the early years, I faced obstacles and learned valuable lessons that shaped my technique and approach. Each client was more than a face to me; they were stories waiting to be told through each stroke, each carefully applied pigment.",
        about_p3: "I've built lasting relationships with clients who are delighted with their results. Each procedure was not just about improving physical traits, but about empowering and raising the self-esteem of each person I had the privilege of serving.",
        about_p4: "Now, looking back, I see how far I've come since that first day. It is important to ensure that you are professional in working with your clients and building them for the long term. This has also been a journey of self-discovery and growth, and I look forward to what the next chapters will bring as I continue to better myself and serve with passion and dedication.",
        book_appointment: "BOOK AN APPOINTMENT",
        skin_care_treatments: "SKIN CARE TREATMENTS",
        carbon_peel: "Carbon peel",
        tattoo_laser: "Tattoo laser",
        bb_glow: "BB glow treatment",
        israel_peel: "Israel peel",
        plasma_treatment: "Plasma treatment",
        microneedling_vitamins: "Microneedling with vitamins",
        moisturising_lip_brush: "Moisturising lip brush",
        dermaplaning_skin: "Dermaplaning skin treatment",
        skin_repair_laser: "Skin repair after laser tattoo removal",
        plasma_wart_removal: "Plasma for wart removal",
        rejuvenation_treatment: "Rejuvenation treatment",
        waxing: "WAXING",
        underarms: "Underarms",
        lip_lift: "Lip lift",
        facials: "Facials",
        man_eyebrow_treatment: "MAN EYEBROW AND TREATMENT",
        show_less: "SHOW LESS",
        follow_me: "FOLLOW ME",
        location: "LOCATION",
        open: "OPEN",
        blog: "BLOG"
    },
    nl: {
        services: "DIENSTEN", men: "VOOR MANNEN", about: "OVER MIJ", contact: "CONTACT",
        book: "BOEK NU", courses: "CURSUSSEN",
        before_after: "Voor & Na",
        about_title: "OVER MIJ",
        about_text: "Tien jaar geleden zette ik mijn eerste stappen in het vak van permanente make-up...",
        footer_copyright: "© 2025 Regiane Carvalho — Met liefde gemaakt in Amsterdam",
        eyebrows: "Wenkbrauwen",
        permanent_makeup: "Permanente make-up",
        skincare: "Huidverzorging",
        brazilian_waxing: "Braziliaanse waxing",
        eyelashes: "Wimperbehandelingen",
        women_title: "SPECIALIST IN WENKBRAUWBEHANDELINGEN",
        shadow_eyebrows: "Schaduwwenkbrauwen",
        full_face_waxing: "Volledige gezichtswaxing",
        eyebrows_threading: "Wenkbrauwthreading",
        threading_henna: "Threadingontwerper met henna",
        microneedling_vitamin: "Microneedling met vitamine",
        brows_laminate: "Wenkbrauwlamineren",
        brows_laminate_color: "Wenkbrauwlamineren met kleur",
        threading_lips: "Threading voor lippen",
        microneedling_nano: "Microneedling nano haartjes",
        mix_microneedling_shadow: "Mix microneedling en schaduw",
        man_title: "Specialist voor mannenbehandelingen",
        skin_care_clean: "Huidverzorging reinigen en behandeling",
        scalp_micro: "Scalp micropigmentatie",
        hollywood_peel: "Hollywood laserpeel",
        melasma_treat: "Melasmabehandeling",
        laser_tattoo_rem: "Laser tatoeageverwijdering",
        blush_lips: "Blush lippen effect",
        eyebrows_waxing: "Wenkbrauwwaxing",
        henna_hair_removal: "Henna haarverwijdering",
        microneedling_eyebrow_growth: "Microneedling voor wenkbrauwhaar groei",
        microneedles_eyebrows_hairlines: "Microneedles voor wenkbrauwen met haartjes",
        eyebrows_shading: "Wenkbrauwshading techniek",
        permanent_makeup_lips: "Permanente make-up voor lippen",
        lips_neutralisation: "Lippenneutralisatie voor donkere kleuren",
        permanent_eyeliner_3: "Permanente make-up met eyeliner 3 technieken",
        areola_recon: "Areola reconstructie",
        scar_camouflage: "Litteken camoufleren",
        read_more: "Lees meer",
        about_p1: "Tien jaar geleden, toen ik mijn eerste stappen zette in het beroep van permanente make-up, dook ik kop-first in een wereld van kleuren en technieken die levens transformeren. Van het begin af aan wist ik dat dit een uitdagende reis zou worden, maar ook vol met voldoening. In de vroege jaren stond ik voor obstakels en leerde ik waardevolle lessen die mijn techniek en benadering vormden. Elke cliënt was voor mij meer dan een gezicht; ze waren verhalen die wachtten om verteld te worden door elke streek, elke zorgvuldig aangebrachte pigment.",
        about_p2: "Ik heb duurzame relaties opgebouwd met cliënten die dol zijn op hun resultaten. Elke procedure ging niet alleen over het verbeteren van fysieke kenmerken, maar over het empoweren en verhogen van het zelfvertrouwen van elke persoon die ik het voorrecht had te dienen.",
        about_p3: "Nu, terugkijkend, zie ik hoe ver ik ben gekomen sinds die eerste dag.",
        about_p4: "Het is belangrijk om ervoor te zorgen dat je professioneel bent in het werken met je cliënten en hen opbouwt voor de lange termijn. Dit is ook een reis van zelfontdekking en groei geweest, en ik kijk uit naar wat de volgende hoofdstukken zullen brengen terwijl ik mezelf blijf verbeteren en met passie en toewijding dien.",
        book_appointment: "Maak een afspraak",
        skin_care_treatments: "Huidverzorging behandelingen",
        carbon_peel: "Carbon peel",
        tattoo_laser: "Tatoeage laser",
        bb_glow: "BB glow behandeling",
        israel_peel: "Israël peel",
        plasma_treatment: "Plasma behandeling",
        microneedling_vitamins: "Microneedling met vitamines",
        moisturising_lip_brush: "Hydraterende lippenborstel",
        dermaplaning_skin: "Dermaplaning huidbehandeling",
        skin_repair_laser: "Huidreparatie na laser tatoeageverwijdering",
        plasma_wart_removal: "Plasma voor wratverwijdering",
        rejuvenation_treatment: "Verjongingsbehandeling",
        waxing: "Waxing",
        underarms: "Oksels",
        lip_lift: "Lip lift",
        facials: "Gezichtsbehandelingen",
        man_eyebrow_treatment: "Man wenkbrauw en behandeling",
        show_less: "Toon minder",
        follow_me: "Volg mij",
        location: "Locatie",
        open: "Open",
        blog: "BLOG"
    },
    es: {
        services: "SERVICIOS", men: "PARA HOMBRES", about: "SOBRE MÍ", contact: "CONTACTO",
        book: "RESERVAR AHORA", courses: "CURSOS",
        before_after: "Antes y Después",
        about_title: "SOBRE MÍ",
        about_text: "Hace diez años, cuando di mis primeros pasos en la profesión del maquillaje permanente...",
        footer_copyright: "© 2025 Regiane Carvalho — Hecho con amor en Ámsterdam",
        eyebrows: "Cejas",
        permanent_makeup: "Maquillaje permanente",
        skincare: "Cuidado de la piel",
        brazilian_waxing: "Depilación brasileña",
        eyelashes: "Pestañas",
        women_title: "ESPECIALISTA EN TRATAMIENTOS DE CEJAS",
        shadow_eyebrows: "Sombras para cejas",
        full_face_waxing: "Depilación facial completa",
        eyebrows_threading: "Depilación de cejas con hilo",
        threading_henna: "Depilación con hilo y henna",
        microneedling_vitamin: "Microneedling con vitamina",
        brows_laminate: "Laminado de cejas",
        brows_laminate_color: "Laminado de cejas con color",
        threading_lips: "Depilación con hilo para labios",
        microneedling_nano: "Microneedling nano para trazos de cabello",
        mix_microneedling_shadow: "Combinación de microneedling y sombra",
        man_title: "Especialista en tratamientos para hombres",
        skin_care_clean: "Cuidado de la piel: limpieza y tratamiento",
        scalp_micro: "Micropigmentación del cuero cabelludo",
        hollywood_peel: "Peel láser Hollywood",
        melasma_treat: "Tratamiento para melasma",
        laser_tattoo_rem: "Eliminación de tatuajes con láser",
        blush_lips: "Efecto de rubor en labios",
        eyebrows_waxing: "Depilación de cejas con cera",
        henna_hair_removal: "Eliminación de vello con henna",
        microneedling_eyebrow_growth: "Microneedling para el crecimiento de cejas",
        microneedles_eyebrows_hairlines: "Microneedles para cejas con líneas de cabello",
        eyebrows_shading: "Técnica de sombreado para cejas",
        permanent_makeup_lips: "Maquillaje permanente para labios",
        lips_neutralisation: "Neutralización de labios para colores oscuros",
        permanent_eyeliner_3: "Maquillaje permanente con delineador de ojos en 3 técnicas",
        areola_recon: "Reconstrucción de areola",
        scar_camouflage: "Camuflaje de cicatrices",
        read_more: "Leer más",
        about_p1: "Hace diez años, cuando di mis primeros pasos en la profesión de maquillaje permanente, me sumergí de cabeza en un mundo de colores y técnicas que transforman vidas. Desde el principio, supe que sería un viaje desafiante, pero también lleno de gratificación. En los primeros años, enfrenté obstáculos y aprendí lecciones valiosas que moldearon mi técnica y enfoque. Cada cliente era más que un rostro para mí; eran historias esperando ser contadas a través de cada trazo, cada pigmento aplicado con cuidado.",
        about_p2: "He construido relaciones duraderas con clientes que están encantados con sus resultados. Cada procedimiento no se trataba solo de mejorar rasgos físicos, sino de empoderar y elevar la autoestima de cada persona a la que tuve el privilegio de servir.",
        about_p3: "Ahora, mirando hacia atrás, veo cuánto he avanzado desde ese primer día. Es importante asegurar que seas profesional al trabajar con tus clientes y construir relaciones a largo plazo.",
        about_p4: "Esto también ha sido un viaje de autodescubrimiento y crecimiento, y espero con ansias lo que traigan los próximos capítulos mientras continúo mejorándome y sirviendo con pasión y dedicación.",
        book_appointment: "Reservar una cita",
        skin_care_treatments: "Tratamientos de cuidado de la piel",
        carbon_peel: "Peel de carbono",
        tattoo_laser: "Láser para tatuajes",
        bb_glow: "Tratamiento BB glow",
        israel_peel: "Peel de Israel",
        plasma_treatment: "Tratamiento con plasma",
        microneedling_vitamins: "Microneedling con vitaminas",
        moisturising_lip_brush: "Brocha hidratante para labios",
        dermaplaning_skin: "Tratamiento de dermaplaning para la piel",
        skin_repair_laser: "Reparación de la piel después de la eliminación de tatuajes con láser",
        plasma_wart_removal: "Plasma para la eliminación de verrugas",
        rejuvenation_treatment: "Tratamiento de rejuvenecimiento",
        waxing: "Depilación",
        underarms: "Axilas",
        lip_lift: "Levantamiento de labios",
        facials: "Tratamientos faciales",
        man_eyebrow_treatment: "Tratamiento de cejas y cuidado para hombres",
        show_less: "Mostrar menos",
        follow_me: "Sígueme",
        location: "Ubicación",
        open: "Abierto",
        blog: "BLOG"
    },
    pt: {
        services: "SERVIÇOS", men: "PARA HOMENS", about: "SOBRE MIM", contact: "CONTATO",
        book: "AGENDAR AGORA", courses: "CURSOS",
        before_after: "Antes & Depois",
        about_title: "SOBRE MIM",
        about_text: "Há dez anos, quando dei meus primeiros passos na profissão de maquiagem permanente...",
        footer_copyright: "© 2025 Regiane Carvalho — Criado com amor em Amsterdã",
        eyebrows: "SOBRANCELHAS",
        permanent_makeup: "MAQUIAGEM PERMANENTE",
        skincare: "CUIDADOS COM A PELE",
        brazilian_waxing: "DEPILAÇÃO BRASILEIRA",
        eyelashes: "CÍLIOS",
        women_title: "ESPECIALISTA EM TRATAMENTOS DE SOBRANCELHAS",
        shadow_eyebrows: "SOBRANCELHAS SOMBREADAS",
        full_face_waxing: "DEPILAÇÃO INTEGRAL DO ROSTO",
        eyebrows_threading: "LINHA PARA SOBRANCELHAS",
        threading_henna: "DESIGN DE LINHA COM HENNA",
        microneedling_vitamin: "MICRONEEDLING COM VITAMINAS",
        brows_laminate: "LAMINAR SOBRANCELHAS",
        brows_laminate_color: "LAMINAR SOBRANCELHAS COM COR",
        threading_lips: "LINHA PARA LÁBIOS",
        microneedling_nano: "MICRONEEDLING NANO PINCELADAS",
        mix_microneedling_shadow: "MISTO MICRONEEDLING E SOMBRA",
        man_title: "ESPECIALISTA EM TRATAMENTOS PARA HOMENS",
        skin_care_clean: "LIMPEZA E TRATAMENTO DE PELE",
        scalp_micro: "MICROPIGMENTAÇÃO DO COURO CABELUDO",
        hollywood_peel: "PEELING A LASER HOLLYWOOD",
        melasma_treat: "TRATAMENTO PARA MELASMA",
        laser_tattoo_rem: "REMOÇÃO DE TATUAGEM A LASER",
        blush_lips: "EFEITO BLUSH NOS LÁBIOS",
        eyebrows_waxing: "DEPILAÇÃO DE SOBRANCELHAS",
        henna_hair_removal: "REMOÇÃO DE PELOS COM HENNA",
        microneedling_eyebrow_growth: "MICRONEEDLING PARA CRESCIMENTO DE PELOS NAS SOBRANCELHAS",
        microneedles_eyebrows_hairlines: "MICRONEEDLES PARA SOBRANCELHAS COM LINHAS",
        eyebrows_shading: "TÉCNICA DE SOMBREAMENTO DE SOBRANCELHAS",
        permanent_makeup_lips: "MAQUIAGEM PERMANENTE PARA LÁBIOS",
        lips_neutralisation: "NEUTRALIZAÇÃO DE LÁBIOS PARA CORES ESCURAS",
        permanent_eyeliner_3: "MAQUIAGEM PERMANENTE COM AS 3 TÉCNICAS DE DELINEADOR",
        areola_recon: "RECONSTRUÇÃO DA ARÉOLA",
        scar_camouflage: "CAMUFLAGEM DE CICATRIZES",
        read_more: "LEIA MAIS",
        about_p1: "Há dez anos, quando dei meus primeiros passos na profissão de maquiagem permanente, mergulhei de cabeça em um mundo de cores e técnicas que transformam vidas. Desde o início, soube que seria uma jornada desafiadora, mas também cheia de gratificação.",
        about_p2: "Nos primeiros anos, enfrentei obstáculos e aprendi lições valiosas que moldaram minha técnica e abordagem. Cada cliente era mais do que um rosto para mim; eram histórias esperando para serem contadas através de cada pincelada, cada pigmento aplicado com cuidado.",
        about_p3: "Construí relacionamentos duradouros com clientes que estão encantados com seus resultados. Cada procedimento não era apenas sobre melhorar características físicas, mas sobre empoderar e elevar a autoestima de cada pessoa que tive o privilégio de atender.",
        about_p4: "Agora, olhando para trás, vejo o quanto cheguei desde aquele primeiro dia. É importante garantir que você seja profissional ao trabalhar com seus clientes e construí-los a longo prazo. Essa também foi uma jornada de autodescoberta e crescimento, e estou ansiosa pelo que os próximos capítulos trarão enquanto continuo a me aprimorar e servir com paixão e dedicação.",
        book_appointment: "AGENDAR UMA CONSULTA",
        skin_care_treatments: "TRATAMENTOS DE CUIDADOS COM A PELE",
        carbon_peel: "Peeling de carbono",
        tattoo_laser: "Laser para tatuagem",
        bb_glow: "Tratamento BB glow",
        israel_peel: "Peeling Israel",
        plasma_treatment: "Tratamento com plasma",
        microneedling_vitamins: "Microneedling com vitaminas",
        moisturising_lip_brush: "Pincel umedecedor para lábios",
        dermaplaning_skin: "Tratamento de dermaplaning na pele",
        skin_repair_laser: "Reparação da pele após remoção de tatuagem a laser",
        plasma_wart_removal: "Plasma para remoção de verrugas",
        rejuvenation_treatment: "Tratamento de rejuvenescimento",
        waxing: "DEPILAÇÃO",
        underarms: "Axilas",
        lip_lift: "Levantamento de lábios",
        facials: "Faciais",
        man_eyebrow_treatment: "SOBRANCELHAS E TRATAMENTO PARA HOMENS",
        show_less: "MOSTRAR MENOS",
        follow_me: "SIGA-ME",
        location: "LOCALIZAÇÃO",
        open: "ABERTO",
        blog: "BLOG"
    }
};

function setLang(lang) {
    document.querySelectorAll('[data-en]').forEach(el => {
        const key = el.getAttribute('data-en');
        el.textContent = translations[lang][key] || el.textContent;
    });
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    localStorage.setItem('siteLang', lang);
}

// Load saved or browser language
const saved = localStorage.getItem('siteLang') || navigator.language.split('-')[0];
if (['en', 'nl', 'es', 'pt'].includes(saved)) setLang(saved);
else setLang('en');