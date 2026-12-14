/*
 * 抽个灵感 · AI 项目卡牌数据（中文 / English / Français / Русский / Español）
 * ------------------------------------------------------------------
 * 每张卡都有稳定 id；新增或修改时请同时填写 zh / en / fr / ru / es，
 * 并保持 id 唯一且不再改动。
 *   form / spark / constraint：{ id, zh, en, fr, ru, es }
 *   time：{ id, minutes, zh: { text, note }, en, fr, ru, es }
 *   minutes 为数字表示限时分钟数；为 null 表示不限时。
 * 卡牌文案以 CC0 1.0 发布，欢迎自由使用和改编。
 * 想加新语言？请阅读 CONTRIBUTING.md，并同步更新 i18n.js 与 app.js。
 */
window.CREATIVE_DECK = {
  version: 4,

  categories: {
    form: { zh: "做成什么", en: "Build", fr: "Créer", ru: "Сделай", es: "Haz" },
    spark: { zh: "解决什么", en: "Problem", fr: "Problème", ru: "Проблема", es: "Problema" },
    constraint: { zh: "加个限制", en: "One rule", fr: "Règle", ru: "Правило", es: "Regla" },
    time: { zh: "限时多久", en: "Time limit", fr: "Durée", ru: "Время", es: "Tiempo" }
  },

  cards: {
    form: [
      { id: "single-html-tool", zh: "做一个只有一个 HTML 文件的小工具", en: "Build a tiny tool that fits in one HTML file", fr: "Crée un petit outil qui tient dans un seul fichier HTML", ru: "Сделай небольшой инструмент в одном HTML-файле", es: "Haz una herramienta pequeña que quepa en un solo archivo HTML" },
      { id: "browser-page", zh: "做一个打开浏览器就能用的小网页", en: "Build a small web page that opens straight in the browser", fr: "Crée une petite page web qui s'ouvre directement dans le navigateur", ru: "Сделай небольшую веб-страницу, которая открывается прямо в браузере", es: "Haz una página web pequeña que se abra directamente en el navegador" },
      { id: "mobile-page", zh: "做一个在手机上也很顺手的小页面", en: "Build a small page that feels good on a phone", fr: "Crée une petite page agréable à utiliser sur téléphone", ru: "Сделай небольшую страницу, удобную на телефоне", es: "Haz una página pequeña que se maneje bien en el móvil" },
      { id: "browser-game", zh: "做一个浏览器小游戏", en: "Build a tiny browser game", fr: "Crée un petit jeu pour le navigateur", ru: "Сделай небольшую браузерную игру", es: "Haz un pequeño juego para el navegador" },
      { id: "random-picker", zh: "做一个随机选择器", en: "Build a random picker", fr: "Crée un sélecteur aléatoire", ru: "Сделай генератор случайного выбора", es: "Haz un selector aleatorio" },
      { id: "habit-tracker", zh: "做一个打卡或习惯追踪页面", en: "Build a habit tracker", fr: "Crée un suivi d'habitudes", ru: "Сделай трекер привычек", es: "Haz un registro de hábitos" },
      { id: "timer-page", zh: "做一个计时器或倒计时页面", en: "Build a timer or countdown page", fr: "Crée un minuteur ou un compte à rebours", ru: "Сделай страницу с таймером или обратным отсчётом", es: "Haz un temporizador o una cuenta atrás" },
      { id: "budget-tool", zh: "做一个记账或预算小工具", en: "Build a spending or budget tracker", fr: "Crée un petit outil de dépenses ou de budget", ru: "Сделай небольшой инструмент для расходов или бюджета", es: "Haz una pequeña herramienta de gastos o presupuesto" },
      { id: "todo-page", zh: "做一个待办清单页面", en: "Build a to-do list page", fr: "Crée une page de liste de tâches", ru: "Сделай страницу со списком дел", es: "Haz una página de lista de tareas" },
      { id: "flashcards", zh: "做一个学习卡片或抽认卡网页", en: "Build a flashcard page", fr: "Crée une page de cartes mémoire", ru: "Сделай страницу с учебными карточками", es: "Haz una página de tarjetas de estudio" },
      { id: "quiz-game", zh: "做一个问答或测验小游戏", en: "Build a quiz game", fr: "Crée un jeu de quiz", ru: "Сделай викторину", es: "Haz un juego de preguntas" },
      { id: "group-picker", zh: "做一个随机分组、抽签或点名工具", en: "Build a random grouper, picker, or roll-call tool", fr: "Crée un outil de groupes aléatoires, de tirage ou d'appel", ru: "Сделай инструмент для случайных групп, жеребьёвки или переклички", es: "Haz una herramienta para grupos aleatorios, sorteos o lista de asistencia" },
      { id: "portfolio-page", zh: "做一个能切换展示作品的个人作品页", en: "Build a personal portfolio page you can click through", fr: "Crée une page de portfolio personnelle que l'on peut parcourir", ru: "Сделай личную страницу-портфолио, по которой можно переключаться", es: "Haz una página personal de portafolio que se pueda recorrer" },
      { id: "card-generator", zh: "做一个卡片生成器", en: "Build a card generator", fr: "Crée un générateur de cartes", ru: "Сделай генератор карточек", es: "Haz un generador de tarjetas" },
      { id: "text-tool", zh: "做一个文本统计或格式化工具", en: "Build a text stats or formatting tool", fr: "Crée un outil de statistiques ou de mise en forme de texte", ru: "Сделай инструмент для статистики или форматирования текста", es: "Haz una herramienta de estadísticas o formato de texto" },
      { id: "chart-page", zh: "做一个数据图表或进度看板", en: "Build a chart or progress dashboard", fr: "Crée un graphique ou un tableau de progression", ru: "Сделай страницу с графиком или панелью прогресса", es: "Haz un gráfico o un panel de progreso" },
      { id: "searchable-list", zh: "做一个带搜索和筛选的清单页面", en: "Build a list page with search and filters", fr: "Crée une page de liste avec recherche et filtres", ru: "Сделай страницу со списком, поиском и фильтрами", es: "Haz una página de lista con búsqueda y filtros" },
      { id: "template-generator", zh: "做一个模板生成器", en: "Build a template generator", fr: "Crée un générateur de modèles", ru: "Сделай генератор шаблонов", es: "Haz un generador de plantillas" },
      { id: "local-notebook", zh: "做一个极简的本地记录本", en: "Build a minimalist local notebook", fr: "Crée un carnet local minimaliste", ru: "Сделай минималистичный локальный блокнот", es: "Haz un cuaderno local minimalista" },
      { id: "offline-tool", zh: "做一个能离线使用的网页小工具", en: "Build a small web tool that works offline", fr: "Crée un petit outil web qui fonctionne hors ligne", ru: "Сделай небольшой веб-инструмент, работающий офлайн", es: "Haz una pequeña herramienta web que funcione sin conexión" },
      { id: "calculator", zh: "做一个简单计算器或单位换算器", en: "Build a simple calculator or unit converter", fr: "Crée une calculatrice simple ou un convertisseur d'unités", ru: "Сделай простой калькулятор или конвертер единиц", es: "Haz una calculadora sencilla o un conversor de unidades" },
      { id: "study-planner", zh: "做一个学习计划或课程表页面", en: "Build a study planner or timetable page", fr: "Crée un planning d'études ou un emploi du temps", ru: "Сделай план учёбы или расписание занятий", es: "Haz un plan de estudio o un horario de clases" },
      { id: "decision-helper", zh: "做一个帮人做决定的页面", en: "Build a decision helper page", fr: "Crée une page qui aide à prendre une décision", ru: "Сделай страницу, которая помогает принять решение", es: "Haz una página que ayude a tomar decisiones" },
      { id: "mood-calendar", zh: "做一个心情日历页面", en: "Build a mood calendar page", fr: "Crée un calendrier d'humeur", ru: "Сделай календарь настроения", es: "Haz un calendario de ánimo" },
      { id: "doodle-board", zh: "做一个在线涂鸦或白板页面", en: "Build a doodle or whiteboard page", fr: "Crée une page de dessin ou de tableau blanc", ru: "Сделай страницу для рисования или белую доску", es: "Haz una página de dibujo o pizarra en blanco" },
      { id: "soundboard", zh: "做一个声音按钮或简易音效页面", en: "Build a soundboard page", fr: "Crée une page de boutons sonores", ru: "Сделай страницу со звуковыми кнопками", es: "Haz una página de botones con sonidos" },
      { id: "markdown-preview", zh: "做一个 Markdown 预览页面", en: "Build a Markdown preview page", fr: "Crée une page d'aperçu Markdown", ru: "Сделай страницу предпросмотра Markdown", es: "Haz una página de vista previa de Markdown" },
      { id: "interactive-story", zh: "做一个互动故事或文字冒险页面", en: "Build an interactive story or text-adventure page", fr: "Crée une histoire interactive ou une aventure textuelle", ru: "Сделай интерактивную историю или текстовый квест", es: "Haz una historia interactiva o aventura de texto" },
      { id: "step-explainer", zh: "做一个能一步一步演示小知识的互动页面", en: "Build an interactive page that walks through a small idea step by step", fr: "Crée une page interactive qui explique une petite idée étape par étape", ru: "Сделай интерактивную страницу, которая по шагам объясняет небольшую идею", es: "Haz una página interactiva que explique una idea pequeña paso a paso" },
      { id: "scoreboard", zh: "做一个小组计分板页面", en: "Build a group scoreboard page", fr: "Crée un tableau de score pour un groupe", ru: "Сделай таблицу счёта для группы", es: "Haz un marcador de puntos para un grupo" },
      { id: "drag-list", zh: "做一个能拖拽排序的清单页面", en: "Build a drag-and-drop list page", fr: "Crée une liste que l'on peut réorganiser par glisser-déposer", ru: "Сделай список с перетаскиванием для сортировки", es: "Haz una lista que se pueda reordenar arrastrando" },
      { id: "share-link", zh: "做一个能把结果生成分享链接的小页面", en: "Build a page that can share its result with a link", fr: "Crée une page qui peut partager son résultat avec un lien", ru: "Сделай страницу, которая умеет делиться результатом по ссылке", es: "Haz una página que pueda compartir su resultado con un enlace" }
    ],

    spark: [
      { id: "messy-desktop", zh: "我总找不到桌面上的文件", en: "I can never find files on my desktop", fr: "je ne retrouve jamais mes fichiers sur le bureau", ru: "я вечно не могу найти файлы на рабочем столе", es: "nunca encuentro los archivos de mi escritorio" },
      { id: "club-signup", zh: "社团报名表总是统计错", en: "our club sign-up sheet is always a mess", fr: "notre tableau d'inscription du club est toujours faux", ru: "я вечно путаюсь в заявках нашего клуба", es: "siempre me lío con las inscripciones del club" },
      { id: "vocabulary-habit", zh: "我背单词总是坚持不下来", en: "I can't stick with vocabulary practice", fr: "je n'arrive jamais à tenir mon apprentissage du vocabulaire", ru: "у меня не получается учить слова каждый день", es: "nunca consigo mantener el hábito de estudiar vocabulario" },
      { id: "what-to-eat", zh: "我每天都不知道吃什么", en: "I never know what to eat", fr: "je ne sais jamais quoi manger", ru: "я не знаю, что приготовить поесть", es: "nunca sé qué comer" },
      { id: "notes-never-reviewed", zh: "课堂笔记记完就再也没看过", en: "I never look at my class notes again", fr: "je ne relis jamais mes notes de cours", ru: "мои конспекты после пар никто не открывает", es: "mis apuntes de clase nunca los vuelvo a mirar" },
      { id: "homework-last-night", zh: "作业总是拖到最后一晚才写", en: "I always leave homework until the last night", fr: "je fais toujours mes devoirs la veille au soir", ru: "я всегда оставляю домашку на последний вечер", es: "siempre dejo los deberes para la última noche" },
      { id: "class-schedule", zh: "课表总是记不住，也找不到", en: "I can never remember where my classes are", fr: "je ne retiens jamais où sont mes cours", ru: "я вечно не помню, где у меня занятия", es: "nunca me acuerdo de dónde son mis clases" },
      { id: "group-project-time", zh: "小组作业总是约不齐时间", en: "our group project never finds a time that works", fr: "notre projet de groupe n'arrive jamais à trouver un créneau", ru: "мы никак не можем собрать группу для проекта", es: "nuestro grupo nunca encuentra un buen momento para quedar" },
      { id: "pocket-money", zh: "零花钱不知不觉就花完了", en: "my pocket money is gone before I notice", fr: "mon argent de poche disparaît sans que je m'en rende compte", ru: "карманные деньги заканчиваются, пока я не заметил", es: "mi paga desaparece sin que me dé cuenta" },
      { id: "forget-books", zh: "读完的书过两天就忘光了", en: "I forget books a couple of days after finishing them", fr: "j'oublie les livres deux jours après les avoir finis", ru: "я забываю книги через пару дней после прочтения", es: "se me olvidan los libros a los dos días de terminarlos" },
      { id: "forget-water", zh: "经常一整天都忘了喝水", en: "I go whole days without remembering to drink water", fr: "je passe des journées entières sans penser à boire de l'eau", ru: "я целыми днями забываю пить воду", es: "paso días enteros sin acordarme de beber agua" },
      { id: "presentation-blank", zh: "做展示的时候不知道第一页写什么", en: "I freeze on the first slide of a presentation", fr: "je bloque sur la première diapo d'un exposé", ru: "я застреваю на первом слайде презентации", es: "me quedo en blanco con la primera diapositiva de una presentación" },
      { id: "always-forget-things", zh: "出门总是忘带东西", en: "I always leave the house without something I need", fr: "j'oublie toujours quelque chose en sortant", ru: "я вечно выхожу из дома без нужной вещи", es: "siempre salgo de casa sin algo que necesito" },
      { id: "weekly-review", zh: "每周复盘不知道写什么", en: "I never know what to write in a weekly review", fr: "je ne sais jamais quoi écrire dans mon bilan de la semaine", ru: "я не знаю, что написать в еженедельном отчёте", es: "nunca sé qué escribir en mi repaso semanal" },
      { id: "weekend-plans", zh: "周末和朋友出去玩总是定不下来去哪", en: "my friends and I can never decide where to go at the weekend", fr: "avec mes amis, on n'arrive jamais à décider où aller le week-end", ru: "мы с друзьями никак не решим, куда пойти на выходных", es: "mis amigos y yo nunca decidimos adónde ir el fin de semana" },
      { id: "phone-scrolling", zh: "一有空就不自觉刷手机", en: "I reach for my phone the moment I have free time", fr: "je sors mon téléphone dès que j'ai un moment libre", ru: "я хватаюсь за телефон, как только появляется свободная минута", es: "cojo el móvil en cuanto tengo un rato libre" },
      { id: "skill-start", zh: "想学一项新技能，但不知道先学什么", en: "I want to learn a new skill but don't know where to begin", fr: "je veux apprendre une nouvelle compétence mais je ne sais pas par où commencer", ru: "хочу освоить новый навык, но не знаю, с чего начать", es: "quiero aprender una habilidad nueva pero no sé por dónde empezar" },
      { id: "gift-idea", zh: "想送朋友礼物，但完全没有主意", en: "I want to buy a friend a gift but have no idea what", fr: "je veux offrir un cadeau à un ami mais je n'ai aucune idée", ru: "хочу подарить другу подарок, но идей совсем нет", es: "quiero hacer un regalo a un amigo pero no tengo ni idea" },
      { id: "room-tidy", zh: "想整理房间，但不知道从哪里开始", en: "I want to tidy my room but don't know where to start", fr: "je veux ranger ma chambre mais je ne sais pas par où commencer", ru: "хочу разобрать комнату, но не знаю, с чего начать", es: "quiero ordenar mi habitación pero no sé por dónde empezar" },
      { id: "group-notes", zh: "小组讨论的结论总是没人记下来", en: "nobody ever writes down what our group decides", fr: "personne n'écrit jamais ce qu'on décide en groupe", ru: "никто не записывает, что мы решили на групповой встрече", es: "nadie apunta nunca lo que decidimos en grupo" },
      { id: "wake-up-early", zh: "想早起，但总是按掉闹钟继续睡", en: "I want to wake up early but always hit snooze", fr: "je veux me lever tôt mais j'éteins toujours mon réveil", ru: "хочу вставать рано, но вечно выключаю будильник", es: "quiero madrugar pero siempre apago la alarma y sigo durmiendo" },
      { id: "personal-homepage", zh: "想做个个人主页，但不会写代码", en: "I want a personal homepage but can't write code", fr: "je veux une page perso mais je ne sais pas coder", ru: "хочу личную страницу, но не умею писать код", es: "quiero una página personal pero no sé programar" },
      { id: "photo-overload", zh: "手机里的照片越存越多，根本找不到", en: "my phone is packed with photos I can never find", fr: "mon téléphone déborde de photos que je ne retrouve jamais", ru: "в телефоне всё больше фото, которые я не могу найти", es: "mi móvil está lleno de fotos que nunca encuentro" },
      { id: "exam-focus", zh: "复习时不知道哪些才是重点", en: "I never know what actually matters when I revise", fr: "je ne sais jamais ce qui est vraiment important pour réviser", ru: "при подготовке не понимаю, что здесь главное", es: "no sé qué es lo importante cuando repaso" },
      { id: "writing-start", zh: "写作文时总是挤不出开头", en: "I can never get the first sentence of an essay out", fr: "je n'arrive pas à écrire la première phrase d'une rédaction", ru: "не могу выдавить из себя первое предложение сочинения", es: "no consigo arrancar la primera frase de una redacción" },
      { id: "explain-tech-to-family", zh: "教家里人用手机功能总是说不清", en: "I can't explain phone features to my family clearly", fr: "je n'arrive pas à expliquer les fonctions du téléphone à ma famille", ru: "не получается понятно объяснить родным функции телефона", es: "no consigo explicar a mi familia las funciones del móvil" },
      { id: "duty-roster", zh: "班里的值日表总是没人看", en: "nobody in class checks the duty roster", fr: "personne en classe ne regarde le planning de ménage", ru: "в классе никто не смотрит график дежурств", es: "nadie en clase mira el calendario de tareas" },
      { id: "mood-tracking", zh: "情绪不好的时候，我说不清是为什么", en: "when I feel low I can't tell what caused it", fr: "quand je me sens mal, je n'arrive pas à dire pourquoi", ru: "когда мне плохо, я не могу понять почему", es: "cuando me siento mal no sé decir por qué" },
      { id: "too-many-plans", zh: "计划列了一堆，最后一项也没完成", en: "I make lots of plans and finish none of them", fr: "je fais plein de plans et je n'en termine aucun", ru: "составляю кучу планов и не выполняю ни одного", es: "hago mil planes y no termino ninguno" },
      { id: "places-visited", zh: "想记住自己去过哪些地方，总是忘", en: "I want to remember the places I've been but keep forgetting", fr: "je veux me souvenir des endroits où je suis allé mais j'oublie", ru: "хочу помнить места, где побывал, но всё забываю", es: "quiero recordar los sitios donde he estado pero se me olvidan" },
      { id: "anonymous-questions", zh: "班里有人不好意思当面提问题", en: "people in my class are too shy to ask questions out loud", fr: "dans ma classe, certains n'osent pas poser leurs questions à voix haute", ru: "в классе стесняются задавать вопросы вслух", es: "en clase hay gente que no se atreve a preguntar en voz alta" },
      { id: "exercise-motivation", zh: "想运动，但总是给自己找借口", en: "I want to exercise but keep making excuses", fr: "je veux faire du sport mais je trouve toujours une excuse", ru: "хочу заниматься спортом, но вечно нахожу отговорки", es: "quiero hacer ejercicio pero siempre encuentro una excusa" },
      { id: "countdown-pressure", zh: "考试快到了，但我总觉得时间还有很多", en: "exams are close but I keep thinking there's plenty of time", fr: "les examens approchent mais je crois toujours avoir le temps", ru: "экзамены близко, а мне всё кажется, что времени полно", es: "los exámenes se acercan pero yo sigo pensando que hay tiempo de sobra" },
      { id: "study-materials", zh: "网课资料越存越多，找重点像大海捞针", en: "my online course materials pile up and I can't find the key parts", fr: "mes cours en ligne s'accumulent et je ne trouve plus l'essentiel", ru: "материалов с онлайн-курсов всё больше, а главное не найти", es: "acumulo apuntes de cursos online y no encuentro lo importante" },
      { id: "stage-fright", zh: "上台展示的时候总是紧张到忘词", en: "I get so nervous on stage that I forget my lines", fr: "je stresse tellement à l'oral que j'oublie mon texte", ru: "на выступлении так волнуюсь, что забываю слова", es: "los nervios me hacen olvidar el texto al exponer" },
      { id: "saved-quotes", zh: "喜欢的句子收藏了到处都有，但从来不看", en: "I save quotes everywhere and never read them again", fr: "je sauvegarde des citations partout et je ne les relis jamais", ru: "сохраняю понравившиеся цитаты везде, а потом не открываю", es: "guardo frases que me gustan por todas partes y nunca las vuelvo a leer" },
      { id: "no-study-flow", zh: "每次开始学习前都要磨蹭半天", en: "I waste ages every time I try to start studying", fr: "je perds un temps fou chaque fois que je m'y mets", ru: "каждый раз подолгу раскачиваюсь перед учёбой", es: "tardo un montón en ponerme a estudiar cada vez" },
      { id: "birthday-surprise", zh: "想给家人准备生日惊喜，但没头绪", en: "I want to plan a birthday surprise for my family but have no clue", fr: "je veux préparer une surprise d'anniversaire pour ma famille mais je bloque", ru: "хочу устроить сюрприз на день рождения родным, но не знаю как", es: "quiero preparar una sorpresa de cumpleaños para mi familia pero no sé cómo" },
      { id: "takeout-spending", zh: "外卖花销不知不觉越来越多", en: "my takeout spending keeps creeping up", fr: "mes dépenses de livraison grimpent sans que je m'en rende compte", ru: "расходы на доставку еды растут незаметно", es: "mis gastos en comida a domicilio no dejan de subir" },
      { id: "revision-plan", zh: "复习计划做了一堆，但从来没执行过", en: "I make revision plans and never follow them", fr: "je fais des plannings de révision que je ne suis jamais", ru: "составляю планы повторения, но никогда их не выполняю", es: "hago planes de repaso que nunca sigo" }
    ],

    constraint: [
      { id: "one-html-file", zh: "只能用一个 HTML 文件完成，双击就能打开", en: "Use only one HTML file that opens with a double-click", fr: "Utilise un seul fichier HTML qui s'ouvre d'un double-clic", ru: "Используй только один HTML-файл, который открывается двойным кликом", es: "Usa un solo archivo HTML que se abra con doble clic" },
      { id: "no-libraries", zh: "不能安装任何第三方库或框架", en: "Don't install any third-party libraries or frameworks", fr: "N'installe aucune bibliothèque ni aucun framework externe", ru: "Не устанавливай сторонние библиотеки и фреймворки", es: "No instales ninguna biblioteca ni framework externo" },
      { id: "local-storage-only", zh: "只能把数据存在浏览器本地，不能连数据库", en: "Store data only in the browser — no database", fr: "Stocke les données uniquement dans le navigateur, sans base de données", ru: "Храни данные только в браузере — без базы данных", es: "Guarda los datos solo en el navegador, sin base de datos" },
      { id: "data-stays-local", zh: "数据不能上传，只能保存在本机", en: "Keep all data on the local device — no uploads", fr: "Garde toutes les données en local, sans aucun envoi", ru: "Все данные должны оставаться на устройстве — без отправки", es: "Todos los datos se quedan en el dispositivo, sin subirlos" },
      { id: "three-sections-max", zh: "界面最多只有三个页面或三个区域", en: "Use at most three screens or sections", fr: "Utilise au maximum trois écrans ou trois sections", ru: "Сделай не больше трёх экранов или разделов", es: "Usa como máximo tres pantallas o secciones" },
      { id: "one-core-feature", zh: "只做一个核心功能，其他想法全部砍掉", en: "Build just one core feature — cut every other idea", fr: "Ne fais qu'une seule fonction principale et coupe toutes les autres idées", ru: "Сделай только одну главную функцию, остальные идеи отложи", es: "Haz solo una función principal y descarta las demás ideas" },
      { id: "works-on-phone", zh: "必须能在手机上正常使用", en: "It has to work properly on a phone", fr: "Ça doit marcher correctement sur téléphone", ru: "Это должно нормально работать на телефоне", es: "Tiene que funcionar bien en el móvil" },
      { id: "one-main-button", zh: "必须有一个按钮能一键完成核心操作", en: "Include one button that completes the whole core action", fr: "Prévois un bouton qui fait toute l'action principale", ru: "Сделай одну кнопку, которая выполняет главное действие", es: "Incluye un botón que complete toda la acción principal" },
      { id: "one-click-reset", zh: "必须支持一键清空或重置", en: "Include a one-click clear or reset control", fr: "Ajoute un bouton pour tout effacer ou réinitialiser", ru: "Добавь кнопку для полного сброса в один клик", es: "Incluye un botón para borrar o reiniciar todo con un clic" },
      { id: "offline-first", zh: "断网后也要能打开使用", en: "It must still open and work with no internet", fr: "Ça doit s'ouvrir et fonctionner sans connexion internet", ru: "Оно должно открываться и работать без интернета", es: "Debe abrirse y funcionar sin conexión a internet" },
      { id: "under-200-lines", zh: "代码总量控制在 200 行以内", en: "Keep the whole project under 200 lines of code", fr: "Garde tout le projet sous 200 lignes de code", ru: "Уложись в 200 строк кода", es: "Mantén todo el proyecto en menos de 200 líneas de código" },
      { id: "no-image-assets", zh: "不能使用图片素材，只能用文字、颜色和 emoji", en: "Use no image files — only text, color, and emoji", fr: "N'utilise aucune image : seulement du texte, des couleurs et des emoji", ru: "Не используй картинки — только текст, цвет и эмодзи", es: "No uses archivos de imagen: solo texto, color y emoji" },
      { id: "sample-data", zh: "第一次打开就要有示例数据，让人一看就懂", en: "Show sample data on first open so it makes sense right away", fr: "Affiche des données d'exemple dès l'ouverture pour que ce soit clair tout de suite", ru: "Сразу при открытии покажи пример данных, чтобы всё было понятно", es: "Muestra datos de ejemplo al abrir para que se entienda al instante" },
      { id: "empty-state", zh: "没有数据时，要告诉用户下一步该做什么", en: "When there's no data, show users what to do next", fr: "Quand il n'y a pas de données, indique clairement quoi faire", ru: "Когда данных нет, подскажи пользователю, что делать дальше", es: "Cuando no haya datos, di claramente qué hacer después" },
      { id: "enter-shortcut", zh: "必须支持按 Enter 完成主要操作", en: "The main action must work by pressing Enter", fr: "L'action principale doit marcher avec la touche Entrée", ru: "Главное действие должно работать по нажатию Enter", es: "La acción principal debe funcionar al pulsar Enter" },
      { id: "copy-or-download", zh: "必须有一个复制或下载结果的方式", en: "Include a way to copy or download the result", fr: "Prévois un moyen de copier ou télécharger le résultat", ru: "Добавь способ скопировать или скачать результат", es: "Incluye una forma de copiar o descargar el resultado" },
      { id: "no-login", zh: "不能有登录或注册", en: "No login, no sign-up", fr: "Pas de connexion, pas d'inscription", ru: "Никакого входа и регистрации", es: "Sin inicio de sesión ni registro" },
      { id: "first-use-fast", zh: "新用户 30 秒内要能完成第一次操作", en: "A new user should finish their first action within 30 seconds", fr: "Un nouvel utilisateur doit pouvoir faire sa première action en moins de 30 secondes", ru: "Новый пользователь должен успеть сделать первое действие за 30 секунд", es: "Una persona nueva debe completar su primera acción en menos de 30 segundos" },
      { id: "delightful-detail", zh: "必须有一个让人会心一笑的小细节", en: "Add one small detail that makes people smile", fr: "Ajoute un petit détail qui fait sourire", ru: "Добавь маленькую деталь, которая заставит улыбнуться", es: "Añade un pequeño detalle que haga sonreír" },
      { id: "projector-friendly", zh: "必须适合在教室或会议室的投影上展示", en: "Make it readable on a classroom or meeting-room projector", fr: "Ça doit rester lisible sur un vidéoprojecteur en classe ou en réunion", ru: "Сделай так, чтобы это читалось на проекторе в классе или переговорной", es: "Debe verse bien en un proyector de clase o de reunión" },
      { id: "one-sentence-pitch", zh: "必须能用一句话向朋友介绍清楚", en: "Be able to explain it to a friend in one sentence", fr: "On doit pouvoir l'expliquer à un ami en une phrase", ru: "Об этом должно получаться рассказать другу в одном предложении", es: "Debe poder explicarse a un amigo en una sola frase" },
      { id: "bilingual-interface", zh: "必须同时支持中文和英文界面", en: "It must support both English and Chinese interfaces", fr: "L'interface doit proposer le français et l'anglais", ru: "Интерфейс должен быть на русском и английском", es: "La interfaz debe estar en español y en inglés" },
      { id: "one-screen-controls", zh: "所有按钮必须放在同一个屏幕上，不许跳页", en: "Keep every button on one screen — no page switching", fr: "Tous les boutons sur un seul écran, sans changer de page", ru: "Все кнопки на одном экране — без переходов на другие страницы", es: "Todos los botones en una sola pantalla, sin cambiar de página" },
      { id: "progress-indicator", zh: "必须显示进度条、完成度或剩余数量", en: "Show a progress bar, completion rate, or remaining count", fr: "Affiche une barre de progression, un pourcentage ou un compteur restant", ru: "Показывай прогресс-бар, процент готовности или оставшееся количество", es: "Muestra una barra de progreso, porcentaje o cantidad restante" },
      { id: "undo", zh: "必须支持撤销上一步操作", en: "Include an undo action for the last step", fr: "Prévois une annulation de la dernière action", ru: "Добавь отмену последнего действия", es: "Incluye la opción de deshacer la última acción" },
      { id: "remember-input", zh: "必须记住用户上次输入的内容", en: "Remember what the user entered last time", fr: "Mémorise la dernière saisie de l'utilisateur", ru: "Запоминай последний ввод пользователя", es: "Recuerda lo último que escribió la persona usuaria" },
      { id: "max-three-inputs", zh: "用户输入项最多三个", en: "Ask for no more than three inputs", fr: "Ne demande pas plus de trois champs de saisie", ru: "Ограничься максимум тремя полями ввода", es: "Pide como máximo tres campos de entrada" },
      { id: "no-api-key", zh: "不需要任何 API Key 就能体验核心功能", en: "The core feature must work without any API key", fr: "La fonction principale doit marcher sans aucune clé API", ru: "Главная функция должна работать без API-ключа", es: "La función principal debe funcionar sin ninguna clave API" },
      { id: "free-tools-only", zh: "只能使用免费工具和服务", en: "Use only free tools and services", fr: "Utilise uniquement des outils et services gratuits", ru: "Используй только бесплатные инструменты и сервисы", es: "Usa solo herramientas y servicios gratuitos" },
      { id: "three-different-approaches", zh: "必须先想出三个不同的做法，再选一个最喜欢的", en: "Come up with three different approaches before picking your favorite", fr: "Trouve trois approches différentes avant de choisir ta préférée", ru: "Придумай три разных подхода, а потом выбери любимый", es: "Piensa en tres enfoques distintos antes de elegir tu favorito" },
      { id: "three-word-name", zh: "项目名称最多三个词", en: "Give the project a name of at most three words", fr: "Trouve un nom de trois mots maximum pour le projet", ru: "Придумай проекту название не длиннее трёх слов", es: "Ponle al proyecto un nombre de tres palabras como máximo" },
      { id: "one-accent-color", zh: "主色只能选一种，其他颜色都做配角", en: "Pick one main color and let every other color play a supporting role", fr: "Choisis une seule couleur principale, les autres restent en second rôle", ru: "Выбери один главный цвет, остальные — только вспомогательные", es: "Elige un solo color principal y deja que los demás sean secundarios" },
      { id: "no-popups", zh: "不能出现任何弹窗或弹窗广告", en: "No pop-ups or modal interruptions", fr: "Aucune fenêtre surgissante ni interruption modale", ru: "Никаких всплывающих окон и модальных помех", es: "Sin ventanas emergentes ni interrupciones modales" },
      { id: "live-preview", zh: "输入内容变化时，结果要立刻更新", en: "Update the result instantly as the input changes", fr: "Mets le résultat à jour instantanément quand la saisie change", ru: "Обновляй результат сразу при изменении ввода", es: "Actualiza el resultado al instante cuando cambie la entrada" },
      { id: "random-button", zh: "必须有一个随机按钮，能给出意想不到的结果", en: "Include a random button that can surprise the user", fr: "Ajoute un bouton aléatoire qui peut surprendre l'utilisateur", ru: "Добавь кнопку случайного выбора, которая может удивить", es: "Incluye un botón aleatorio que pueda sorprender" },
      { id: "keyboard-only", zh: "只靠键盘也能完成主要操作", en: "The main task must be doable with the keyboard alone", fr: "L'action principale doit être faisable uniquement au clavier", ru: "Главное действие должно выполняться только с клавиатуры", es: "La acción principal debe poder hacerse solo con el teclado" },
      { id: "big-buttons", zh: "按钮和文字必须够大，手机上不用放大就能点", en: "Buttons and text must be big enough to tap on a phone without zooming", fr: "Les boutons et le texte doivent être assez grands pour être utilisés sur téléphone sans zoomer", ru: "Кнопки и текст должны быть достаточно крупными для телефона, без масштабирования", es: "Los botones y el texto deben ser lo bastante grandes para usarlos en el móvil sin ampliar" },
      { id: "fun-first-open", zh: "第一次打开时，必须有一个让人想点一下的主按钮", en: "On first open, show one obvious button people will want to press", fr: "À la première ouverture, affiche un bouton principal bien visible qui donne envie de cliquer", ru: "При первом открытии покажи одну заметную кнопку, которую хочется нажать", es: "Al abrir por primera vez, muestra un botón principal evidente que dé ganas de pulsar" },
      { id: "name-tagline-input", zh: "必须让用户输入一个名字或标题，并立刻看到它出现在结果里", en: "Let the user type a name or title and see it appear in the result right away", fr: "Laisse l'utilisateur saisir un nom ou un titre et le voir apparaître immédiatement dans le résultat", ru: "Дай пользователю ввести имя или заголовок и сразу увидеть его в результате", es: "Deja que la persona escriba un nombre o título y lo vea aparecer al instante en el resultado" },
      { id: "no-scroll-blank", zh: "首屏不能有大片空白，打开就能看到核心功能", en: "Keep the first screen free of big empty areas — show the core feature right away", fr: "Évite les grands vides sur le premier écran : montre la fonction principale tout de suite", ru: "Не оставляй больших пустых зон на первом экране — сразу показывай главную функцию", es: "Sin grandes huecos en la primera pantalla: muestra la función principal de inmediato" }
    ],

    time: [
      {
        id: "15-min",
        minutes: 15,
        zh: { text: "15 分钟", note: "先试一个小实验" },
        en: { text: "15 min", note: "Try a tiny experiment first" },
        fr: { text: "15 min", note: "D'abord une petite expérience" },
        ru: { text: "15 мин", note: "Сначала небольшой эксперимент" },
        es: { text: "15 min", note: "Primero un pequeño experimento" }
      },
      {
        id: "30-min",
        minutes: 30,
        zh: { text: "30 分钟", note: "搭出一个小雏形" },
        en: { text: "30 min", note: "Get a tiny prototype" },
        fr: { text: "30 min", note: "Un petit prototype" },
        ru: { text: "30 мин", note: "Маленький прототип" },
        es: { text: "30 min", note: "Un pequeño prototipo" }
      },
      {
        id: "45-min",
        minutes: 45,
        zh: { text: "45 分钟", note: "一次专注冲刺" },
        en: { text: "45 min", note: "One focus sprint" },
        fr: { text: "45 min", note: "Un sprint de concentration" },
        ru: { text: "45 мин", note: "Один рывок концентрации" },
        es: { text: "45 min", note: "Un sprint de concentración" }
      },
      {
        id: "60-min",
        minutes: 60,
        zh: { text: "60 分钟", note: "做出第一版" },
        en: { text: "60 min", note: "First working version" },
        fr: { text: "60 min", note: "Première version qui marche" },
        ru: { text: "60 мин", note: "Первая рабочая версия" },
        es: { text: "60 min", note: "Primera versión que funcione" }
      },
      {
        id: "90-min",
        minutes: 90,
        zh: { text: "90 分钟", note: "一鼓作气做完" },
        en: { text: "90 min", note: "One solid build" },
        fr: { text: "90 min", note: "Une bonne session de build" },
        ru: { text: "90 мин", note: "Один плотный заход" },
        es: { text: "90 min", note: "Una sesión completa" }
      },
      {
        id: "120-min",
        minutes: 120,
        zh: { text: "120 分钟", note: "一个下午的小项目" },
        en: { text: "120 min", note: "A two-hour mini build" },
        fr: { text: "120 min", note: "Un mini-projet en deux heures" },
        ru: { text: "120 мин", note: "Двухчасовой мини-проект" },
        es: { text: "120 min", note: "Un miniproyecto de dos horas" }
      },
      {
        id: "180-min",
        minutes: 180,
        zh: { text: "180 分钟", note: "半天做出成品" },
        en: { text: "180 min", note: "A half-day build" },
        fr: { text: "180 min", note: "Un build d'une demi-journée" },
        ru: { text: "180 мин", note: "Полудневный проект" },
        es: { text: "180 min", note: "Un proyecto de media jornada" }
      },
      {
        id: "unlimited",
        minutes: null,
        zh: { text: "不限时", note: "做到能发给朋友用" },
        en: { text: "No limit", note: "Until you'd send it to a friend" },
        fr: { text: "Sans limite", note: "Jusqu'à pouvoir l'envoyer à un ami" },
        ru: { text: "Без лимита", note: "Пока не отправишь другу" },
        es: { text: "Sin límite", note: "Hasta que se lo enviarías a un amigo" }
      }
    ]
  }
};
