// Данные для инструкций по различным чрезвычайным ситуациям
const instructionsData = {
    fire: {
        title: "Действия при пожаре",
        steps: [
            "Немедленно вызовите пожарную службу по телефону 101 или 112 с мобильного.",
            "Сообщите точный адрес, что горит и есть ли угроза людям.",
            "Если пожар небольшой, попробуйте потушить его самостоятельно с помощью огнетушителя, воды, песка или плотной ткани.",
            "При сильном задымлении двигайтесь к выходу, пригнувшись к полу (там меньше дыма).",
            "Закройте за собой двери, чтобы ограничить распространение огня.",
            "Не пользуйтесь лифтом при пожаре - спускайтесь по лестнице.",
            "Если выход отрезан огнем, закройтесь в комнате, заткните щели в двери мокрыми тряпками и ждите помощи у окна.",
            "Если загорелась одежда, не бегите - лягте на пол и перекатывайтесь, чтобы сбить пламя."
        ]
    },
    flood: {
        title: "Действия при наводнении",
        steps: [
            "Внимательно слушайте информацию по радио, телевизору или от экстренных служб.",
            "При угрозе наводнения отключите газ, электричество и водоснабжение.",
            "Ценные вещи перенесите на верхние этажи или чердак.",
            "Подготовьте документы, медикаменты, теплую одежду и продукты на 3 дня.",
            "При эвакуации следуйте указанным маршрутам. Не пытайтесь сократить путь.",
            "Если наводнение застало вас в помещении, поднимитесь на верхние этажи или крышу.",
            "Подавайте сигналы спасателям: днем - яркой тканью, ночью - фонариком.",
            "Не пейте воду из открытых источников - она может быть загрязнена.",
            "После наводнения не возвращайтесь в здание, пока его не проверят специалисты."
        ]
    },
    earthquake: {
        title: "Действия при землетрясении",
        steps: [
            "Если вы находитесь в здании, немедленно покиньте его, если это возможно за 15-20 секунд.",
            "Если выйти не успеваете, встаньте в дверном проеме или в углу несущей стены.",
            "Спрячьтесь под крепким столом или кроватью, защитите голову от падающих предметов.",
            "Держитесь подальше от окон, зеркал, тяжелой мебели и техники.",
            "Не пользуйтесь лифтом во время и после землетрясения.",
            "На улице отойдите на открытое место подальше от зданий, линий электропередач и деревьев.",
            "Если вы в транспорте, оставайтесь в нем до окончания толчков.",
            "После землетрясения проверьте, нет ли раненых, окажите первую помощь.",
            "Будьте готовы к повторным толчкам (афтершокам).",
            "Не включайте электроприборы и газ до проверки специалистами."
        ]
    },
    storm: {
        title: "Действия при урагане или буре",
        steps: [
            "Закройте плотно все окна, двери, чердачные и вентиляционные отверстия.",
            "Уберите с балконов и подоконников предметы, которые может унести ветер.",
            "Выключите газ и электричество.",
            "Подготовьте запас воды, пищи и медикаментов на несколько дней.",
            "Найдите укрытие в подвале, погребе или прочном здании.",
            "Если ураган застал вас на улице, укройтесь в кювете, яме или другом углублении.",
            "Держитесь подальше от рекламных щитов, деревьев, линий электропередач.",
            "Не заходите в поврежденные здания - они могут обрушиться.",
            "После урагана будьте осторожны с оборванными проводами и поврежденными конструкциями."
        ]
    },
    chemical: {
        title: "Действия при химической аварии",
        steps: [
            "Немедленно наденьте средства индивидуальной защиты (респиратор, противогаз).",
            "Если нет специальных средств, используйте ватно-марлевую повязку, смоченную водой.",
            "Закройте окна, двери, вентиляционные отверстия, проведите герметизацию помещения.",
            "Отключите вентиляцию, кондиционеры и отопительные приборы.",
            "Слушайте информацию по радио или телевизору о дальнейших действиях.",
            "При эвакуации двигайтесь перпендикулярно направлению ветра, чтобы быстрее выйти из зоны заражения.",
            "Избегайте низких мест, подвалов, где могут скапливаться опасные вещества.",
            "После выхода из зоны заражения снимите верхнюю одежду, примите душ с мылом.",
            "При признаках отравления (головокружение, тошнота, резь в глазах) обратитесь к врачу."
        ]
    },
    thunderstorm: {
        title: "Действия во время грозы",
        steps: [
            "Если вы находитесь в помещении, закройте окна, двери, дымоходы.",
            "Отключите электроприборы от сети, не пользуйтесь проводным телефоном.",
            "Не находитесь рядом с окнами, печами, батареями, электрическими приборами.",
            "Если вы на открытой местности, укройтесь в низменности, канаве, овраге.",
            "Не прячьтесь под высокими деревьями, особенно отдельно стоящими.",
            "Избавьтесь от металлических предметов (зонтик, инструменты, украшения).",
            "Если вы в автомобиле, оставайтесь в нем, закройте окна и опустите антенну.",
            "Если вы в водоеме, немедленно выйдите из воды и отойдите от берега.",
            "При поражении молнией немедленно вызовите скорую помощь и окажите первую помощь."
        ]
    }
};

// Данные для интерактивных сценариев с дополнительными вопросами
const scenariosData = {
    fire: {
        title: "Пожар в квартире",
        description: "Вы дома одни. Вдруг вы чувствуете запах дыма из кухни. Что вы будете делать?",
        steps: [
            {
                question: "Вы чувствуете запах дыма из кухни. Ваши первые действия?",
                choices: [
                    { text: "Бегу на кухню посмотреть, что горит", correct: false, feedback: "Это опасно! Сначала нужно оценить ситуацию и подготовиться." },
                    { text: "Немедленно вызываю пожарных по телефону 101", correct: true, feedback: "Правильно! Первое действие - вызов пожарных." },
                    { text: "Начинаю искать огнетушитель", correct: false, feedback: "Сначала нужно вызвать пожарных, а потом уже искать средства тушения." }
                ]
            },
            {
                question: "Пожарные вызваны. Вы видите, что на кухне загорелось полотенце на столе. Что делаете?",
                choices: [
                    { text: "Заливаю огонь водой из чайника", correct: true, feedback: "Правильно! Небольшое возгорание можно попробовать потушить самостоятельно." },
                    { text: "Жду пожарных, не предпринимая ничего", correct: false, feedback: "Если огонь небольшой, можно попробовать потушить его, не подвергая себя опасности." },
                    { text: "Открываю окно, чтобы выветрить дым", correct: false, feedback: "Нельзя открывать окна - приток кислорода усилит горение!" }
                ]
            },
            {
                question: "Огонь не удалось потушить, и он начинает распространяться. Дым заполняет квартиру. Что делаете?",
                choices: [
                    { text: "Пытаюсь собрать ценные вещи", correct: false, feedback: "Не тратьте время на вещи! Самое ценное - ваша жизнь." },
                    { text: "Накрываюсь мокрым одеялом и двигаюсь к выходу", correct: true, feedback: "Правильно! Мокрое одеяло защитит от жара, а к выходу нужно двигаться пригнувшись." },
                    { text: "Прячусь в ванной и включаю воду", correct: false, feedback: "Ванная небезопасна при пожаре. Нужно эвакуироваться из квартиры." }
                ]
            },
            {
                question: "Вы вышли из квартиры. В подъезде тоже дым. Как будете спускаться?",
                choices: [
                    { text: "Вызываю лифт", correct: false, feedback: "Лифтом при пожаре пользоваться нельзя - он может отключиться." },
                    { text: "Спускаюсь по лестнице, пригнувшись к полу", correct: true, feedback: "Правильно! Внизу меньше дыма, а лестница - самый безопасный путь." },
                    { text: "Возвращаюсь в квартире и жду пожарных", correct: false, feedback: "Если есть возможность безопасно эвакуироваться, нужно это сделать." }
                ]
            },
            {
                question: "Вы благополучно вышли из здания. Что делаете дальше?",
                choices: [
                    { text: "Возвращаюсь за кошкой, оставшейся в квартире", correct: false, feedback: "Никогда не возвращайтесь в горящее здание! Сообщите пожарным о животном." },
                    { text: "Сообщаю пожарным, что все жильцы эвакуировались", correct: true, feedback: "Правильно! Нужно сообщить пожарным информацию о людях и животных в здании." },
                    { text: "Иду в магазин за углем для шашлыка", correct: false, feedback: "После эвакуации оставайтесь на безопасном расстоянии и ждите пожарных." }
                ],
                // НОВЫЕ ВОПРОСЫ:
            },
            {
                question: "К вам подбегает соседка и говорит, что забыла в квартире лекарства для сердца. Что посоветуете?",
                choices: [
                    { text: "Разрешить ей вернуться за лекарствами", correct: false, feedback: "Ни в коем случае! Возвращаться в горящее здание смертельно опасно." },
                    { text: "Сказать, чтобы сообщила о лекарствах пожарным", correct: true, feedback: "Правильно! Пожарные, обладающие защитным снаряжением, смогут найти и достать лекарства." },
                    { text: "Пойти с ней, чтобы помочь найти лекарства", correct: false, feedback: "Это крайне опасно для вашей жизни! Не рискуйте." }
                ]
            },
            {
                question: "Пожарные прибыли и начали тушить пожар. Вдруг вы слышите взрыв на одном из верхних этажей. Что делать?",
                choices: [
                    { text: "Подойти поближе, чтобы посмотреть, что произошло", correct: false, feedback: "Нельзя приближаться к месту пожара - возможны дополнительные взрывы и обрушения." },
                    { text: "Отойти еще дальше от здания", correct: true, feedback: "Правильно! Взрыв может привести к разлету обломков и расширению зоны опасности." },
                    { text: "Снять видео для социальных сетей", correct: false, feedback: "В чрезвычайной ситуации нужно думать о безопасности, а не о съемке контента." }
                ]
            },
            {
                question: "Пожар потушен, но здание задымлено. Когда можно вернуться в свою квартиру?",
                choices: [
                    { text: "Сразу после того, как пожарные уедут", correct: false, feedback: "Сразу после пожара в здании могут быть опасные газы и поврежденные конструкции." },
                    { text: "Когда разрешат сотрудники МЧС после проверки здания", correct: true, feedback: "Правильно! Только специалисты могут оценить безопасность здания после пожара." },
                    { text: "Через 2 часа после окончания тушения", correct: false, feedback: "Нет фиксированного времени. Нужно дождаться официального разрешения." }
                ]
            }
        ]
    },
    flood: {
        title: "Внезапное наводнение",
        description: "Вы дома, поступило экстренное сообщение о резком подъеме уровня воды в реке. Ваши действия?",
        steps: [
            {
                question: "Вы получили сообщение о возможном наводнении. Что делаете в первую очередь?",
                choices: [
                    { text: "Начинаю собирать ценные вещи в сумку", correct: false, feedback: "Сначала нужно отключить коммуникации, чтобы избежать аварий." },
                    { text: "Отключаю газ, электричество и водоснабжение", correct: true, feedback: "Правильно! Это предотвратит возможные аварии и короткие замыкания." },
                    { text: "Выхожу на улицу посмотреть на уровень воды", correct: false, feedback: "Это опасно! Лучше оставаться в помещении и готовиться к эвакуации." }
                ]
            },
            {
                question: "Вода начала подниматься и заливать первый этаж. Вы живете на втором этаже. Что делаете?",
                choices: [
                    { text: "Спускаюсь на первый этаж, чтобы спасти мебель", correct: false, feedback: "Не подвергайте себя опасности! Веси можно заменить, жизнь - нет." },
                    { text: "Поднимаюсь на крышу или верхний этаж", correct: true, feedback: "Правильно! Нужно подняться как можно выше и ждать спасателей." },
                    { text: "Пытаюсь уплыть на надувном матрасе", correct: false, feedback: "Это очень опасно! Течение может быть сильным, а вода - загрязненной." }
                ]
            },
            {
                question: "Вода продолжает подниматься. У вас есть небольшой запас еды и воды. Как будете его использовать?",
                choices: [
                    { text: "Съем все сразу, чтобы не пропало", correct: false, feedback: "Нужно растянуть запасы на максимально возможное время." },
                    { text: "Буду экономить и употреблять минимально необходимое", correct: true, feedback: "Правильно! Неизвестно, как долго придется ждать спасателей." },
                    { text: "Выброшу, так как вода может попасть в еду", correct: false, feedback: "Не выбрасывайте еду! Держите ее в герметичной упаковке." }
                ]
            },
            {
                question: "Вы видите спасателей на лодке. Как привлечь их внимание?",
                choices: [
                    { text: "Кричать как можно громче", correct: false, feedback: "Крики могут быть не услышаны из-за шума воды." },
                    { text: "Подавать сигналы яркой тканью или фонариком", correct: true, feedback: "Правильно! Визуальные сигналы лучше заметны на расстоянии." },
                    { text: "Спуститься в воду и плыть к ним", correct: false, feedback: "Это опасно! Сильное течение может унести вас." }
                ]
            },
            // НОВЫЕ ВОПРОСЫ:
            {
                question: "Вы видите в воде человека, который зовет на помощь. У вас есть спасательный круг. Что делаете?",
                choices: [
                    { text: "Бросить ему спасательный круг и держать за веревку", correct: true, feedback: "Правильно! Так вы поможете тонущему, не подвергая себя опасности." },
                    { text: "Прыгнуть в воду и поплыть к нему", correct: false, feedback: "Опасно! Тонущий может утащить вас под воду в панике." },
                    { text: "Позвать других, чтобы вместе спасать человека", correct: false, feedback: "В первую очередь нужно бросить спасательное средство, потом звать помощь." }
                ]
            },
            {
                question: "Вода начала спадать. Что нужно делать в первую очередь?",
                choices: [
                    { text: "Сразу вернуться в свою квартиру", correct: false, feedback: "Опасно! Здание может быть повреждено и нестабильно." },
                    { text: "Дождаться, когда спасатели объявят о возможности возвращения", correct: true, feedback: "Правильно! Нужна оценка специалистов о безопасности зданий." },
                    { text: "Начать собирать плавающие вещи", correct: false, feedback: "Сначала нужно убедиться в личной безопасности." }
                ]
            },
            {
                question: "После наводнения вы вернулись в квартиру. Какая опасность может вас ожидать?",
                choices: [
                    { text: "Только мокрые вещи и мебель", correct: false, feedback: "Опасностей больше - электричество, газ, структурные повреждения." },
                    { text: "Поражение электрическим током и утечка газа", correct: true, feedback: "Правильно! Перед входом нужно отключить электричество и газ снаружи." },
                    { text: "Дикие животные, заплывшие в дом", correct: false, feedback: "Маловероятно. Основные опасности - технические." }
                ]
            }
        ]
    },
    earthquake: {
        title: "Землетрясение",
        description: "Вы находитесь дома, когда начинаются сильные подземные толчки. Как будете действовать?",
        steps: [
            {
                question: "Началось землетрясение. Вы в квартире на 5 этаже. Что делаете?",
                choices: [
                    { text: "Бегу к лифту, чтобы быстро спуститься", correct: false, feedback: "Лифтом при землетрясении пользоваться категорически нельзя!" },
                    { text: "Встаю в дверном проеме или под крепким столом", correct: true, feedback: "Правильно! Дверной проем и прочная мебель защитят от падающих предметов." },
                    { text: "Выбегаю на балкон", correct: false, feedback: "Балкон - одно из самых опасных мест при землетрясении!" }
                ]
            },
            {
                question: "Толчки прекратились. Что делаете дальше?",
                choices: [
                    { text: "Немедленно выхожу из здания", correct: true, feedback: "Правильно! После землетрясения нужно эвакуироваться из здания на случай повторных толчков." },
                    { text: "Включаю телевизор, чтобы узнать новости", correct: false, feedback: "Сначала нужно убедиться в безопасности - могут быть повреждены электросети." },
                    { text: "Начинаю уборку разбитой посуды", correct: false, feedback: "Сначала нужно эвакуироваться, уборку можно сделать позже." }
                ]
            },
            {
                question: "Вы вышли на улицу. Куда лучше отойти от здания?",
                choices: [
                    { text: "Остаться у входа в подъезд", correct: false, feedback: "Опасно! Могут упасть обломки с крыши или верхних этажей." },
                    { text: "Отойти на открытую площадку подальше от зданий", correct: true, feedback: "Правильно! Нужно держаться подальше от зданий, столбов и линий электропередач." },
                    { text: "Встать под козырьком магазина", correct: false, feedback: "Козырьки и навесы могут обрушиться." }
                ]
            },
            {
                question: "После землетрясения объявили, что можно вернуться в здание. Что нужно сделать в первую очередь?",
                choices: [
                    { text: "Войти и сразу начать пользоваться электричеством и газом", correct: false, feedback: "Опасно! Сначала нужно проверить, нет ли повреждений коммуникаций." },
                    { text: "Проверить, нет ли трещин в стенах и повреждений коммуникаций", correct: true, feedback: "Правильно! Нужно убедиться в безопасности помещения." },
                    { text: "Сразу начать уборку", correct: false, feedback: "Сначала убедитесь, что здание безопасно и нет угрозы обрушения." }
                ]
            },
            // НОВЫЕ ВОПРОСЫ:
            {
                question: "Вы вернулись в квартиру и обнаружили сильный запах газа. Ваши действия?",
                choices: [
                    { text: "Открыть окна для проветривания", correct: false, feedback: "Опасно! Искра от выключателя света может вызвать взрыв." },
                    { text: "Немедленно покинуть помещение и вызвать газовую службу", correct: true, feedback: "Правильно! Не включайте свет, не зажигайте спички - сразу эвакуируйтесь." },
                    { text: "Позвонить соседям, чтобы предупредить их", correct: false, feedback: "Сначала нужно эвакуироваться из опасной зоны." }
                ]
            },
            {
                question: "После землетрясения нет электричества и воды. Какой запас питьевой воды необходим на человека в сутки?",
                choices: [
                    { text: "0,5 литра", correct: false, feedback: "Недостаточно для поддержания жизнедеятельности." },
                    { text: "2 литра", correct: true, feedback: "Правильно! Минимальная норма - 2 литра чистой воды на человека в сутки." },
                    { text: "5 литров", correct: false, feedback: "Это слишком много для минимальных потребностей." }
                ]
            },
            {
                question: "Вы услышали по радио, что возможны повторные толчки. Как подготовиться к ним?",
                choices: [
                    { text: "Закрепить тяжелую мебель и убрать опасные предметы с высоты", correct: true, feedback: "Правильно! Это предотвратит травмы при повторных толчках." },
                    { text: "Собрать все ценные вещи в одном месте", correct: false, feedback: "Безопасность важнее вещей. Закрепите мебель." },
                    { text: "Выйти из здания и ждать на улице", correct: false, feedback: "Если здание признано безопасным, можно оставаться внутри, приняв меры." }
                ]
            }
        ]
    }
};

// Основной код приложения
document.addEventListener('DOMContentLoaded', function() {
    // Получаем все необходимые элементы DOM
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navList = document.querySelector('.nav-list');
    const threatDetailsBtns = document.querySelectorAll('.threat-details-btn');
    const modalOverlay = document.getElementById('instructionModal');
    const modalClose = document.getElementById('modalClose');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    // Элементы для управления сценариями
    const scenarioTitle = document.getElementById('scenarioTitle');
    const scenarioDescription = document.getElementById('scenarioDescription');
    const scenarioChoices = document.getElementById('scenarioChoices');
    const scenarioFeedback = document.getElementById('scenarioFeedback');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const restartBtn = document.getElementById('restartBtn');
    const currentStepEl = document.getElementById('currentStep');
    const totalStepsEl = document.getElementById('totalSteps');
    const progressFill = document.getElementById('progressFill');
    const scenarioProgress = document.querySelector('.scenario-progress');
    
    // Переменные для управления состоянием сценария
    let currentScenario = null;    // Текущий выбранный сценарий
    let currentStep = 0;           // Текущий шаг сценария
    let userAnswers = [];          // Массив для хранения ответов пользователя
    let selectedChoiceIndex = null; // Индекс выбранного варианта ответа
    
    // ====================== ОБРАБОТКА МОБИЛЬНОГО МЕНЮ ======================
    mobileMenuBtn.addEventListener('click', function() {
        // Переключаем класс 'active' для показа/скрытия меню
        navList.classList.toggle('active');
        // Меняем иконку гамбургера на крестик и обратно
        mobileMenuBtn.innerHTML = navList.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // ====================== ПЛАВНАЯ ПРОКРУТКА ======================
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Отменяем стандартное поведение ссылки
            
            const targetId = this.getAttribute('href'); // Получаем ID цели
            const targetSection = document.querySelector(targetId); // Находим секцию
            
            // Закрываем мобильное меню если оно открыто
            navList.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            
            // Плавная прокрутка к целевой секции
            window.scrollTo({
                top: targetSection.offsetTop - 80, // Отступ сверху для шапки
                behavior: 'smooth' // Плавная анимация
            });
            
            // Обновляем активную ссылку в навигации
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // ====================== МОДАЛЬНОЕ ОКНО С ИНСТРУКЦИЯМИ ======================
    threatDetailsBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const threatType = this.getAttribute('data-threat'); // Получаем тип угрозы
            const instruction = instructionsData[threatType]; // Находим инструкцию
            
            if (instruction) {
                modalTitle.textContent = instruction.title; // Устанавливаем заголовок
                
                // Создаем HTML для отображения шагов инструкции
                let stepsHTML = '<div class="instruction-steps">';
                instruction.steps.forEach((step, index) => {
                    stepsHTML += `
                        <div class="step">
                            <div class="step-number">${index + 1}</div>
                            <div class="step-content">
                                <p>${step}</p>
                            </div>
                        </div>
                    `;
                });
                stepsHTML += '</div>';
                
                modalBody.innerHTML = stepsHTML; // Вставляем шаги в модальное окно
                modalOverlay.style.display = 'flex'; // Показываем модальное окно
                document.body.style.overflow = 'hidden'; // Блокируем прокрутку страницы
            }
        });
    });
    
    // Функция закрытия модального окна
    function closeModal() {
        modalOverlay.style.display = 'none'; // Скрываем модальное окно
        document.body.style.overflow = 'auto'; // Восстанавливаем прокрутку страницы
    }
    
    // Закрытие модального окна при клике на крестик
    modalClose.addEventListener('click', closeModal);
    
    // Закрытие модального окна при клике на фон
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
    
    // ====================== УПРАВЛЕНИЕ СЦЕНАРИЯМИ ======================
    
    // Обработчик кликов для выбора сценария и ответов
    document.addEventListener('click', function(e) {
        // Если кликнули на кнопку выбора сценария
        if (e.target.classList.contains('scenario-select-btn')) {
            const scenarioType = e.target.getAttribute('data-scenario');
            startScenario(scenarioType);
        }
        
        // Если кликнули на кнопку выбора ответа
        if (e.target.classList.contains('step-choice-btn')) {
            const choiceIndex = parseInt(e.target.getAttribute('data-index'));
            handleChoice(choiceIndex);
        }
    });
    
    // Функция начала сценария
    function startScenario(scenarioType) {
        currentScenario = scenariosData[scenarioType]; // Устанавливаем текущий сценарий
        currentStep = 0; // Начинаем с первого шага
        userAnswers = []; // Очищаем предыдущие ответы
        selectedChoiceIndex = null; // Сбрасываем выбранный ответ
        
        updateScenarioDisplay(); // Обновляем отображение сценария
        updateControls(); // Обновляем кнопки управления
        
        // Прокручиваем к секции сценариев
        document.getElementById('scenarios').scrollIntoView({ behavior: 'smooth' });
    }
    
    // Функция обновления отображения сценария
    function updateScenarioDisplay() {
        if (!currentScenario) {
            // Если сценарий не выбран, показываем экран выбора
            showScenarioSelection();
            return;
        }
        
        scenarioTitle.textContent = currentScenario.title; // Устанавливаем заголовок
        
        // Проверяем, не завершился ли сценарий
        if (currentStep < currentScenario.steps.length) {
            // Сценарий активен - показываем текущий вопрос
            const step = currentScenario.steps[currentStep];
            
            // Отображаем вопрос
            scenarioDescription.innerHTML = `<p>${step.question}</p>`;
            
            // Создаем кнопки с вариантами ответов
            let choicesHTML = '<div class="choice-buttons">';
            step.choices.forEach((choice, index) => {
                // Определяем классы для подсветки ответов
                let buttonClass = 'choice-btn step-choice-btn';
                
                // Если ответ уже выбран, добавляем классы для подсветки
                if (selectedChoiceIndex !== null) {
                    if (index === selectedChoiceIndex) {
                        // Подсвечиваем выбранный пользователем ответ
                        buttonClass += choice.correct ? ' correct-choice' : ' wrong-choice';
                    } else if (choice.correct) {
                        // Подсвечиваем правильный ответ (если пользователь выбрал неправильный)
                        buttonClass += ' correct-choice';
                    }
                }
                
                // Создаем HTML для кнопки ответа
                choicesHTML += `
                    <button class="${buttonClass}" data-index="${index}" 
                            ${selectedChoiceIndex !== null ? 'disabled' : ''}>
                        ${choice.text}
                    </button>
                `;
            });
            choicesHTML += '</div>';
            
            // Вставляем кнопки в контейнер
            scenarioChoices.innerHTML = choicesHTML;
            
            // Если ответ выбран, показываем обратную связь
            if (selectedChoiceIndex !== null) {
                const choice = step.choices[selectedChoiceIndex];
                scenarioFeedback.innerHTML = `
                    <p><strong>${choice.correct ? 'Правильно!' : 'Неправильно.'}</strong> ${choice.feedback}</p>
                `;
                scenarioFeedback.style.display = 'block';
            } else {
                scenarioFeedback.style.display = 'none';
            }
            
            // Обновляем индикатор прогресса
            currentStepEl.textContent = currentStep + 1; // Текущий шаг (1-индексация)
            totalStepsEl.textContent = currentScenario.steps.length; // Всего шагов
            
            // Рассчитываем процент выполнения
            const progressPercent = ((currentStep + (selectedChoiceIndex !== null ? 1 : 0)) / currentScenario.steps.length) * 100;
            progressFill.style.width = `${progressPercent}%`;
            
        } else {
            // Сценария завершен - показываем результаты
            showScenarioResult();
        }
    }
    
    // Функция отображения экрана выбора сценария
    function showScenarioSelection() {
        scenarioTitle.textContent = "Выберите сценарий для начала";
        scenarioDescription.innerHTML = `
            <p>Выберите один из сценариев ниже, чтобы начать интерактивное обучение. 
            В каждом сценарии вам будет предложено принять решение в симуляции чрезвычайной ситуации.</p>`;
        
        // Кнопки для выбора сценария
        scenarioChoices.innerHTML = `
            <div class="choice-buttons">
                <button class="choice-btn scenario-select-btn" data-scenario="fire">Сценарий: Пожар в квартире</button>
                <button class="choice-btn scenario-select-btn" data-scenario="flood">Сценарий: Внезапное наводнение</button>
                <button class="choice-btn scenario-select-btn" data-scenario="earthquake">Сценарий: Землетрясение</button>
            </div>
        `;
        
        scenarioFeedback.style.display = 'none'; // Скрываем обратную связь
        currentStepEl.textContent = '0'; // Сбрасываем счетчик шагов
        totalStepsEl.textContent = '0'; // Сбрасываем общее количество
        progressFill.style.width = '0%'; // Сбрасываем прогресс-бар
    }
    
    // Функция отображения результатов сценария
    function showScenarioResult() {
        // Подсчитываем правильные ответы
        const correctCount = userAnswers.filter(a => a.correct).length;
        const total = currentScenario.steps.length;
        const percentage = Math.round((correctCount / total) * 100);
        
        // Формируем текст результата
        let resultText;
        if (percentage === 100) {
            resultText = "Отличный результат! Вы отлично знаете правила поведения в этой чрезвычайной ситуации.";
        } else if (percentage >= 70) {
            resultText = `Хороший результат! Вы ответили правильно на ${correctCount} из ${total} вопросов (${percentage}%). Есть моменты, которые нужно повторить.`;
        } else if (percentage >= 50) {
            resultText = `Средний результат: ${correctCount} из ${total} правильных ответов (${percentage}%). Вам стоит изучить материалы внимательнее.`;
        } else {
            resultText = `Плохой результат: только ${correctCount} из ${total} правильных ответов (${percentage}%). Вам необходимо серьезно изучить правила поведения при этой чрезвычайной ситуации.`;
        }
        
        // Отображаем результаты
        scenarioDescription.innerHTML = `
            <p>Сценарий завершен!</p>
            <p>${resultText}</p>
        `;
        
        // Показываем кнопки для выбора нового сценария
        scenarioChoices.innerHTML = `
            <div class="choice-buttons">
                <button class="choice-btn scenario-select-btn" data-scenario="fire">Сценарий: Пожар в квартире</button>
                <button class="choice-btn scenario-select-btn" data-scenario="flood">Сценарий: Внезапное наводнение</button>
                <button class="choice-btn scenario-select-btn" data-scenario="earthquake">Сценарий: Землетрясение</button>
            </div>
        `;
        
        scenarioFeedback.style.display = 'none'; // Скрываем обратную связь
        
        // Устанавливаем прогресс на 100%
        currentStepEl.textContent = total;
        totalStepsEl.textContent = total;
        progressFill.style.width = '100%';
    }
    
    // Функция обработки выбора ответа
    function handleChoice(choiceIndex) {
        // Проверяем, есть ли активный сценарий
        if (!currentScenario || currentStep >= currentScenario.steps.length) return;
        
        const step = currentScenario.steps[currentStep];
        const choice = step.choices[choiceIndex];
        
        // Сохраняем выбранный индекс
        selectedChoiceIndex = choiceIndex;
        
        // Сохраняем ответ в массив
        if (userAnswers.length <= currentStep) {
            userAnswers.push({
                step: currentStep,
                choiceIndex: choiceIndex,
                correct: choice.correct
            });
        } else {
            userAnswers[currentStep] = {
                step: currentStep,
                choiceIndex: choiceIndex,
                correct: choice.correct
            };
        }
        
        // Обновляем отображение и элементы управления
        updateScenarioDisplay();
        updateControls();
    }
    
    // Функция обновления состояния кнопок управления
    function updateControls() {
        if (!currentScenario) {
            // На начальном экране
            prevBtn.disabled = true; // Кнопка "Назад" неактивна
            nextBtn.disabled = true; // Кнопка "Далее" неактивна
            restartBtn.disabled = false; // Кнопка "Начать заново" активна
            return;
        }
        
        // Кнопка "Назад" активна, если это не первый шаг
        prevBtn.disabled = currentStep === 0;
        
        // Кнопка "Далее" активна только если выбран ответ
        const hasAnswer = selectedChoiceIndex !== null;
        nextBtn.disabled = !hasAnswer;
        
        // Меняем текст кнопки "Далее" на последнем шаге
        if (currentStep < currentScenario.steps.length) {
            nextBtn.textContent = currentStep === currentScenario.steps.length - 1 ? 'Завершить' : 'Далее';
        } else {
            nextBtn.textContent = 'Далее';
            nextBtn.disabled = true;
        }
        
        // Кнопка "Начать заново" всегда активна при активном сценарии
        restartBtn.disabled = false;
    }
    
    // ====================== ОБРАБОТЧИКИ КНОПОК УПРАВЛЕНИЯ ======================
    
    // Обработчик кнопки "Назад"
    prevBtn.addEventListener('click', function() {
        if (!currentScenario) return;
        
        if (currentStep > 0) {
            // Возвращаемся к предыдущему вопросу
            currentStep--;
            selectedChoiceIndex = userAnswers[currentStep] ? userAnswers[currentStep].choiceIndex : null;
            updateScenarioDisplay();
            updateControls();
        } else {
            // На первом вопросе - возвращаем к выбору сценария
            currentScenario = null;
            currentStep = 0;
            userAnswers = [];
            selectedChoiceIndex = null;
            showScenarioSelection();
            updateControls();
        }
    });
    
    // Обработчик кнопки "Далее"/"Завершить"
    nextBtn.addEventListener('click', function() {
        if (!currentScenario) return;
        
        if (currentStep < currentScenario.steps.length - 1) {
            // Переходим к следующему вопросу
            currentStep++;
            selectedChoiceIndex = userAnswers[currentStep] ? userAnswers[currentStep].choiceIndex : null;
            updateScenarioDisplay();
            updateControls();
        } else {
            // Завершаем сценарий (последний вопрос)
            currentStep++;
            showScenarioResult();
            updateControls();
        }
    });
    
    // Обработчик кнопки "Начать заново"
    restartBtn.addEventListener('click', function() {
        // Всегда возвращаем к выбору сценария
        currentScenario = null;
        currentStep = 0;
        userAnswers = [];
        selectedChoiceIndex = null;
        showScenarioSelection();
        updateControls();
    });
    
    // ====================== АНИМАЦИИ ПРИ ПРОКРУТКЕ ======================
    const observerOptions = {
        threshold: 0.1, // Срабатывает когда 10% элемента видно
        rootMargin: '0px 0px -50px 0px' // Смещение
    };
    
    // Создаем наблюдатель для анимации элементов при прокрутке
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated'); // Добавляем класс для анимации
            }
        });
    }, observerOptions);
    
    // Наблюдаем за карточками угроз, шагами инструкций и карточками ссылок
    document.querySelectorAll('.threat-card, .step, .link-card').forEach(el => {
        observer.observe(el);
    });
    
    // ====================== ИНИЦИАЛИЗАЦИЯ ======================
    // Инициализируем начальное состояние
    showScenarioSelection(); // Показываем выбор сценария
    updateControls(); // Обновляем кнопки управления
});