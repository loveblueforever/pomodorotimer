/* ==========================================================
   番茄时钟应用 - 核心逻辑（重构版：简约风格 + 颜文字动效）
   ========================================================== */

/* ========== 多语言字典 ========== */
const I18N = {
    zh: {
        close: "关闭",
        nav_home: "主界面",
        nav_stats: "时长统计",
        nav_tasks: "任务记录",
        nav_daily: "每日总结",
        nav_language: "Language",
        nav_settings: "设置",
        mode_focus: "专注",
        mode_shortBreak: "短休息",
        mode_longBreak: "长休息",
        overtime: "超时",
        btn_start: "开始",
        btn_stop: "停止",
        btn_reset: "重置",
        btn_skip: "跳过",
        btn_completed: "已完成",
        btn_add: "添加",
        btn_save: "保存",
        btn_confirm: "确认",
        btn_saveSettings: "保存设置",
        stats_title: "时长统计",
        stats_todaySessions: "今日专注次数",
        stats_todayMinutes: "今日专注时长（分钟）",
        weekday_sun: "日", weekday_mon: "一", weekday_tue: "二", weekday_wed: "三",
        weekday_thu: "四", weekday_fri: "五", weekday_sat: "六",
        detail_standardTime: "标准时长",
        detail_overtime: "超时时长",
        detail_tasks: "当日任务",
        detail_diary: "当日日记",
        noData: "无",
        tasks_title: "任务记录",
        tasks_placeholder: "输入新任务...",
        daily_title: "每日总结",
        daily_standardTime: "今日标准时长",
        daily_overtime: "今日超时时长",
        daily_todayTasks: "今日任务",
        daily_diary: "日记",
        daily_diaryPlaceholder: "写下今天的感受...",
        lang_title: "Select Language",
        settings_title: "设置",
        set_duration: "时长设置（分钟）",
        set_focus: "专注时长",
        set_shortBreak: "短休息时长",
        set_longBreak: "长休息时长",
        set_display: "显示方式",
        set_digital: "数字倒计时",
        set_ring: "环形进度条+数字",
        set_remind: "提醒方式",
        set_sound: "短铃声",
        set_popup: "弹窗提示",
        set_volume: "铃声音量",
        set_theme: "主题模式",
        theme_light: "浅色模式",
        theme_dark: "深色模式",
        record_title: "记录本时段任务",
        record_placeholder: "输入任务名称...",
        minutes: "分钟",
        edit: "编辑", save: "保存", delete: "删除", cancel: "取消",
        settings_saved: "设置已保存",
        diary_saved: "日记已保存"
    },
    en: {
        close: "Close",
        nav_home: "Timer",
        nav_stats: "Statistics",
        nav_tasks: "Task Log",
        nav_daily: "Daily Summary",
        nav_language: "Language",
        nav_settings: "Settings",
        mode_focus: "Focus",
        mode_shortBreak: "Short Break",
        mode_longBreak: "Long Break",
        overtime: "Overtime",
        btn_start: "Start",
        btn_stop: "Stop",
        btn_reset: "Reset",
        btn_skip: "Skip",
        btn_completed: "Completed",
        btn_add: "Add",
        btn_save: "Save",
        btn_confirm: "Confirm",
        btn_saveSettings: "Save Settings",
        stats_title: "Statistics",
        stats_todaySessions: "Sessions Today",
        stats_todayMinutes: "Focus Minutes Today",
        weekday_sun: "S", weekday_mon: "M", weekday_tue: "T", weekday_wed: "W",
        weekday_thu: "T", weekday_fri: "F", weekday_sat: "S",
        detail_standardTime: "Standard Time",
        detail_overtime: "Overtime",
        detail_tasks: "Tasks of the Day",
        detail_diary: "Diary",
        noData: "None",
        tasks_title: "Task Log",
        tasks_placeholder: "Enter a new task...",
        daily_title: "Daily Summary",
        daily_standardTime: "Standard Time Today",
        daily_overtime: "Overtime Today",
        daily_todayTasks: "Tasks Today",
        daily_diary: "Diary",
        daily_diaryPlaceholder: "Write about your day...",
        lang_title: "Select Language",
        settings_title: "Settings",
        set_duration: "Duration (minutes)",
        set_focus: "Focus Duration",
        set_shortBreak: "Short Break",
        set_longBreak: "Long Break",
        set_display: "Display",
        set_digital: "Digital Countdown",
        set_ring: "Ring + Digital",
        set_remind: "Reminder",
        set_sound: "Short Beep",
        set_popup: "Popup Alert",
        set_volume: "Volume",
        set_theme: "Theme",
        theme_light: "Light Mode",
        theme_dark: "Dark Mode",
        record_title: "Record Tasks for This Session",
        record_placeholder: "Enter task name...",
        minutes: "min",
        edit: "Edit", save: "Save", delete: "Delete", cancel: "Cancel",
        settings_saved: "Settings saved",
        diary_saved: "Diary saved"
    },
    fr: {
        close: "Fermer",
        nav_home: "Accueil",
        nav_stats: "Statistiques",
        nav_tasks: "Tâches",
        nav_daily: "Résumé quotidien",
        nav_language: "Langue",
        nav_settings: "Paramètres",
        mode_focus: "Concentration",
        mode_shortBreak: "Pause courte",
        mode_longBreak: "Pause longue",
        overtime: "Supplémentaire",
        btn_start: "Démarrer",
        btn_stop: "Arrêter",
        btn_reset: "Réinitialiser",
        btn_skip: "Passer",
        btn_completed: "Terminé",
        btn_add: "Ajouter",
        btn_save: "Enregistrer",
        btn_confirm: "Confirmer",
        btn_saveSettings: "Enregistrer",
        stats_title: "Statistiques",
        stats_todaySessions: "Sessions aujourd'hui",
        stats_todayMinutes: "Minutes de concentration",
        weekday_sun: "D", weekday_mon: "L", weekday_tue: "M", weekday_wed: "M",
        weekday_thu: "J", weekday_fri: "V", weekday_sat: "S",
        detail_standardTime: "Temps standard",
        detail_overtime: "Temps supplémentaire",
        detail_tasks: "Tâches du jour",
        detail_diary: "Journal",
        noData: "Aucun",
        tasks_title: "Tâches",
        tasks_placeholder: "Nouvelle tâche...",
        daily_title: "Résumé quotidien",
        daily_standardTime: "Temps standard",
        daily_overtime: "Temps supplémentaire",
        daily_todayTasks: "Tâches du jour",
        daily_diary: "Journal",
        daily_diaryPlaceholder: "Écrivez sur votre journée...",
        lang_title: "Select Language",
        settings_title: "Paramètres",
        set_duration: "Durée (minutes)",
        set_focus: "Concentration",
        set_shortBreak: "Pause courte",
        set_longBreak: "Pause longue",
        set_display: "Affichage",
        set_digital: "Compte à rebours",
        set_ring: "Anneau + chiffres",
        set_remind: "Rappel",
        set_sound: "Bip sonore",
        set_popup: "Fenêtre contextuelle",
        set_volume: "Volume",
        set_theme: "Thème",
        theme_light: "Mode clair",
        theme_dark: "Mode sombre",
        record_title: "Enregistrer les tâches",
        record_placeholder: "Nom de la tâche...",
        minutes: "min",
        edit: "Modifier", save: "Enregistrer", delete: "Supprimer", cancel: "Annuler",
        settings_saved: "Paramètres enregistrés",
        diary_saved: "Journal enregistré"
    },
    es: {
        close: "Cerrar",
        nav_home: "Inicio",
        nav_stats: "Estadísticas",
        nav_tasks: "Tareas",
        nav_daily: "Resumen diario",
        nav_language: "Idioma",
        nav_settings: "Ajustes",
        mode_focus: "Enfoque",
        mode_shortBreak: "Pausa corta",
        mode_longBreak: "Pausa larga",
        overtime: "Tiempo extra",
        btn_start: "Iniciar",
        btn_stop: "Detener",
        btn_reset: "Reiniciar",
        btn_skip: "Omitir",
        btn_completed: "Completado",
        btn_add: "Añadir",
        btn_save: "Guardar",
        btn_confirm: "Confirmar",
        btn_saveSettings: "Guardar ajustes",
        stats_title: "Estadísticas",
        stats_todaySessions: "Sesiones hoy",
        stats_todayMinutes: "Minutos de enfoque",
        weekday_sun: "D", weekday_mon: "L", weekday_tue: "M", weekday_wed: "X",
        weekday_thu: "J", weekday_fri: "V", weekday_sat: "S",
        detail_standardTime: "Tiempo estándar",
        detail_overtime: "Tiempo extra",
        detail_tasks: "Tareas del día",
        detail_diary: "Diario",
        noData: "Ninguno",
        tasks_title: "Tareas",
        tasks_placeholder: "Nueva tarea...",
        daily_title: "Resumen diario",
        daily_standardTime: "Tiempo estándar",
        daily_overtime: "Tiempo extra",
        daily_todayTasks: "Tareas de hoy",
        daily_diary: "Diario",
        daily_diaryPlaceholder: "Escribe sobre tu día...",
        lang_title: "Select Language",
        settings_title: "Ajustes",
        set_duration: "Duración (minutos)",
        set_focus: "Enfoque",
        set_shortBreak: "Pausa corta",
        set_longBreak: "Pausa larga",
        set_display: "Visualización",
        set_digital: "Cuenta regresiva",
        set_ring: "Anillo + dígitos",
        set_remind: "Recordatorio",
        set_sound: "Tono corto",
        set_popup: "Ventana emergente",
        set_volume: "Volumen",
        set_theme: "Tema",
        theme_light: "Modo claro",
        theme_dark: "Modo oscuro",
        record_title: "Registrar tareas",
        record_placeholder: "Nombre de la tarea...",
        minutes: "min",
        edit: "Editar", save: "Guardar", delete: "Eliminar", cancel: "Cancelar",
        settings_saved: "Ajustes guardados",
        diary_saved: "Diario guardado"
    },
    ja: {
        close: "閉じる",
        nav_home: "メイン",
        nav_stats: "統計",
        nav_tasks: "タスク記録",
        nav_daily: "日次まとめ",
        nav_language: "言語",
        nav_settings: "設定",
        mode_focus: "集中",
        mode_shortBreak: "短い休憩",
        mode_longBreak: "長い休憩",
        overtime: "超過",
        btn_start: "開始",
        btn_stop: "停止",
        btn_reset: "リセット",
        btn_skip: "スキップ",
        btn_completed: "完了",
        btn_add: "追加",
        btn_save: "保存",
        btn_confirm: "確認",
        btn_saveSettings: "設定を保存",
        stats_title: "統計",
        stats_todaySessions: "今日のセッション数",
        stats_todayMinutes: "今日の集中時間",
        weekday_sun: "日", weekday_mon: "月", weekday_tue: "火", weekday_wed: "水",
        weekday_thu: "木", weekday_fri: "金", weekday_sat: "土",
        detail_standardTime: "標準時間",
        detail_overtime: "超過時間",
        detail_tasks: "当日のタスク",
        detail_diary: "日記",
        noData: "なし",
        tasks_title: "タスク記録",
        tasks_placeholder: "新しいタスクを入力...",
        daily_title: "日次まとめ",
        daily_standardTime: "標準時間",
        daily_overtime: "超過時間",
        daily_todayTasks: "今日のタスク",
        daily_diary: "日記",
        daily_diaryPlaceholder: "今日の出来事を書く...",
        lang_title: "Select Language",
        settings_title: "設定",
        set_duration: "時間設定（分）",
        set_focus: "集中時間",
        set_shortBreak: "短い休憩",
        set_longBreak: "長い休憩",
        set_display: "表示形式",
        set_digital: "デジタルカウントダウン",
        set_ring: "リング＋デジタル",
        set_remind: "通知方法",
        set_sound: "電子音",
        set_popup: "ポップアップ",
        set_volume: "音量",
        set_theme: "テーマ",
        theme_light: "ライトモード",
        theme_dark: "ダークモード",
        record_title: "今回のタスクを記録",
        record_placeholder: "タスク名を入力...",
        minutes: "分",
        edit: "編集", save: "保存", delete: "削除", cancel: "キャンセル",
        settings_saved: "設定を保存しました",
        diary_saved: "日記を保存しました"
    },
    ko: {
        close: "닫기",
        nav_home: "메인",
        nav_stats: "통계",
        nav_tasks: "작업 기록",
        nav_daily: "일일 요약",
        nav_language: "언어",
        nav_settings: "설정",
        mode_focus: "집중",
        mode_shortBreak: "짧은 휴식",
        mode_longBreak: "긴 휴식",
        overtime: "초과",
        btn_start: "시작",
        btn_stop: "중지",
        btn_reset: "재설정",
        btn_skip: "건너뛰기",
        btn_completed: "완료",
        btn_add: "추가",
        btn_save: "저장",
        btn_confirm: "확인",
        btn_saveSettings: "설정 저장",
        stats_title: "통계",
        stats_todaySessions: "오늘 세션 수",
        stats_todayMinutes: "오늘 집중 시간",
        weekday_sun: "일", weekday_mon: "월", weekday_tue: "화", weekday_wed: "수",
        weekday_thu: "목", weekday_fri: "금", weekday_sat: "토",
        detail_standardTime: "표준 시간",
        detail_overtime: "초과 시간",
        detail_tasks: "당일 작업",
        detail_diary: "일기",
        noData: "없음",
        tasks_title: "작업 기록",
        tasks_placeholder: "새 작업 입력...",
        daily_title: "일일 요약",
        daily_standardTime: "표준 시간",
        daily_overtime: "초과 시간",
        daily_todayTasks: "오늘의 작업",
        daily_diary: "일기",
        daily_diaryPlaceholder: "오늘의 일기를 쓰세요...",
        lang_title: "Select Language",
        settings_title: "설정",
        set_duration: "시간 설정 (분)",
        set_focus: "집중 시간",
        set_shortBreak: "짧은 휴식",
        set_longBreak: "긴 휴식",
        set_display: "표시 방식",
        set_digital: "디지털 카운트다운",
        set_ring: "링＋디지털",
        set_remind: "알림 방식",
        set_sound: "짧은 알림음",
        set_popup: "팝업 알림",
        set_volume: "음량",
        set_theme: "테마",
        theme_light: "라이트 모드",
        theme_dark: "다크 모드",
        record_title: "이번 세션 작업 기록",
        record_placeholder: "작업 이름 입력...",
        minutes: "분",
        edit: "편집", save: "저장", delete: "삭제", cancel: "취소",
        settings_saved: "설정이 저장되었습니다",
        diary_saved: "일기가 저장되었습니다"
    }
};

/* ========== 颜文字映射表（每个按钮不同的粉色颜文字） ========== */
const KAOMOJI_MAP = {
    // 主控制
    startStopBtn: ["(๑•̀ㅂ•́)و✧", "(ง •̀_•́)ง", "♪(´▽｀)", "ヾ(≧▽≦*)o", "(*^▽^*)"],
    resetBtn: ["( ͡° ͜ʖ ͡°)", "ヽ(•̀ω•́ )ゝ", "(｡･ω･｡)", "ʕ•ᴥ•ʔ", "(*°ω°*)ﾉ"],
    skipBtn: ["⌒(>。<)", "(/≧▽≦)/", "(ノ°ο°)ノ", "┗( T﹏T )┛", "＼(◎o◎)／"],
    completedBtn: ["(♥ω♥*)", "✧◝(⁰▿⁰)◜✧", "٩(๑˃̵ᴗ˂̵๑)۶", "(｡♥‿♥｡)", "°˖✧◝(⁰▿⁰)◜✧˖°"],
    // 添加类
    addTaskBtn: ["(๑˃̵ᴗ˂̵)و", "＼(^o^)／", "( •̀ ω •́ )y", "٩(๑❛ᴗ❛๑)۶", "o(≧v≦)o"],
    addRecordTaskBtn: ["(๑˃̵ᴗ˂̵)و", "＼(^o^)／", "( •̀ ω •́ )y", "٩(๑❛ᴗ❛๑)۶", "o(≧v≦)o"],
    // 保存类
    saveDiaryBtn: ["(´ε｀*)", "♡(´ε｀ )", "(*˘︶˘*).｡.:*♡", "(っ˘з(˘⌣˘ )", "♥(ˆ⌣ˆԅ)"],
    saveSettingsBtn: ["(๑˘ ³˘)♥︎", "(づ｡◕‿‿◕｡)づ", "(*^_^*)", "(｡･ω･｡)ﾉ♡", "♡＾▽＾♡"],
    confirmRecordBtn: ["ヾ(・ω・*)", "(✧ω✧)", "♪┌|∵|┘♪", "ヽ(♡‿♡)ノ", "(✿◠‿◠)"],
    // 汉堡与关闭
    menuBtn: ["(☞ﾟヮﾟ)☞", "٩(ˊᗜˋ*)و", "( •̀д•́)☞", "(=^-ω-^=)", "≧◡≦"],
    closeSidebar: ["(￣▽￣)ノ", "ヾ(￣▽￣)Bye~Bye~", "(*^_^*)~♪", "( ･ω･)ﾉ", "See ya (´• ω •`)ﾉ"],
    // 模式切换
    focus_tab: ["( •̀ ω •́ )✧", "o(≧o≦)o", "٩(ˊᗜˋ*)و✧*", "(ง •̀_•́)ง✧", "୧(๑•̀̀ᗨ•́́๑)૭✧"],
    shortBreak_tab: ["(∪.∪ )...zzz", "ᶻ 𝗓 𐰁 (￣o￣) . z Z", "(U.U)~♡", "☾( ‾́ ◡ ‾́ )", "(˘ρ-)zzz"],
    longBreak_tab: ["☕(◕‿◕✿)", "︎(っ˘ڡ˘ς)", "♨(•̀ᴗ•́)و", "🍵(´ω｀*)", "⊂(◉‿◉)つ"],
    // 任务操作
    edit_btn: ["(◍•ᴗ•◍)", "✏️( •̀ ω •́ )", "φ(．．)", "ヾ(≧▽≦*)o", "╮(─▽─)╭"],
    delete_btn: ["(╥﹏╥)", "(T_T)", "༼ ༎ຶ ෴ ༎ຶ༽", "o(TヘTo)", "づ( T﹏T )づ"],
    // 语言
    lang_btn: ["(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧", "✧･ﾟ: *✧･ﾟ:*", "*♡ (ӦｖӦ｡)", "♡ﾟ・。゜", "°˖✧✿^‿^✿✧˖°"],
    // 设置
    display_btn: ["⊙ω⊙", "(°ー°〃)", "☆(>ω<)", "♪(┌・。・)┌", "(✧∀✧)"],
    remind_btn: ["(✧ω✧)b", "♪♪ ヽ(ˇ∀ˇ )ゞ", "(ノ^o^)ノ", "♪( ´θ｀)ノ", "ヾ(＠⌒ー⌒＠)ノ"],
    theme_btn: ["✨(^o^)丿", "🌈(✿◡‿◡)", "🎨(๑•̀ㅂ•́)و✧", "🖌️٩(ˊᗜˋ*)و", "✧*｡٩(ˊᗜˋ*)و✧*｡"],
    prevMonth: ["(◕‿◕)☚", "◀(^^ゞ", "←(＞◡❛)", "ʕっ•ᴥ•ʔっ←", "٩(๑òωó๑)۶←"],
    nextMonth: ["☛(◕‿◕)", "(^^ゞ▶", "(❛◡＜)→", "→㋡", "→٩(๑òωó๑)۶"],
    // 侧边栏导航
    nav_home_btn: ["(•ө•)♡", "🏠( ◜◡‾)", "ヾ(≧▽≦*)o", "(✿◠‿◠)", "♡(｡- ω -)"],
    nav_stats_btn: ["📊(˵ •̀ ᴗ - ˵ )", "(๑•̀ㅁ•́ฅ✧", "☆ ～('▽^人)", "(╬✧ω✧)╬", "Σ(*ﾟдﾟﾉ)ﾉ"],
    nav_tasks_btn: ["📝(๑•̀ㅂ•́)و✧", "✎...", "φ(゜▽゜*)♪", "ε==(づ′▽`)づ", "✍(°u°✿)"],
    nav_daily_btn: ["📔(๑•́ ₃ •̀๑)", "(´｡• ω •｡`)", "♡ヽ(•‿• )ノ", "(人˘︶˘*)♡", "✿◡‿◡"],
    nav_language_btn: ["🌐(*^o^*)", "(・∀・)人(・∀・)", "(￣ー￣)人(^▽^)", "ヽ(^o^)丿", "♪ d(⌒o⌒)b ♪"],
    nav_settings_btn: ["⚙️(๑˃̵ᴗ˂̵)", "(づ｡◕‿‿◕｡)づ⚙", "ヽ(•̀ω•́ )ゝ✧", "~ヾ(・ω・)★", "(*・ω・)b"],
    // 通用
    default: ["(✿◠‿◠)", "(๑˃̵ᴗ˂̵)", "٩(◕‿◕｡)۶", "o(≧◡≦)o", "♡( ˘ ³˘)♥"]
};

/* ========== 应用状态 ========== */
const App = {
    mode: "focus",
    cycleIndex: 0,
    isRunning: false,
    isOvertime: false,
    remainingMs: 25 * 60 * 1000,
    standardDurationMs: 25 * 60 * 1000,
    overtimeMs: 0,
    sessionStartTimestamp: 0,
    focusedMsInSession: 0,
    timerInterval: null,

    currentSessionTasks: [],

    lang: "zh",

    settings: {
        focusMinutes: 25,
        shortBreakMinutes: 5,
        longBreakMinutes: 15,
        display: "digital",
        remindMethods: ["sound"],
        volume: 50,
        theme: "light"
    },

    data: {
        sessions: [],
        tasks: [],
        diaries: {}
    },

    calendarDate: new Date()
};

/* ==========================================================
   持久化辅助函数
   ========================================================== */
const STORAGE_KEY = "pomodoro_app_data_v1";

function loadAllData() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const obj = JSON.parse(raw);
            if (obj.lang) App.lang = obj.lang;
            if (obj.settings) App.settings = { ...App.settings, ...obj.settings };
            if (obj.data) App.data = { sessions: [], tasks: [], diaries: {}, ...obj.data };
        }
    } catch (e) {
        console.error("Load data error", e);
    }
}

function saveAllData() {
    const payload = {
        lang: App.lang,
        settings: App.settings,
        data: App.data
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
}

function toDateStr(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
}

/* ==========================================================
   颜文字飘出工具函数
   ========================================================== */
function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
}

function floatKaomoji(event, key) {
    if (!event) return;
    const target = event.currentTarget || event.target;
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    let kaomojiList = KAOMOJI_MAP[key] || KAOMOJI_MAP.default;
    // 一些特殊判断（mode-tab、nav-item、task-action 等动态按钮）
    if (!KAOMOJI_MAP[key]) {
        if (target.classList.contains("mode-tab")) {
            const mode = target.dataset.mode;
            kaomojiList = KAOMOJI_MAP[mode + "_tab"] || KAOMOJI_MAP.default;
        } else if (target.classList.contains("nav-item")) {
            const page = target.dataset.page;
            kaomojiList = KAOMOJI_MAP["nav_" + page + "_btn"] || KAOMOJI_MAP.default;
        } else if (target.classList.contains("lang-option")) {
            kaomojiList = KAOMOJI_MAP.lang_btn;
        } else if (target.classList.contains("theme-option")) {
            kaomojiList = KAOMOJI_MAP.theme_btn;
        } else if (target.classList.contains("option-btn")) {
            if (target.dataset.display) kaomojiList = KAOMOJI_MAP.display_btn;
            else if (target.dataset.remind) kaomojiList = KAOMOJI_MAP.remind_btn;
        } else if (target.classList.contains("task-action-btn")) {
            if (target.classList.contains("delete")) kaomojiList = KAOMOJI_MAP.delete_btn;
            else kaomojiList = KAOMOJI_MAP.edit_btn;
        }
    }

    const text = pickRandom(kaomojiList);
    const el = document.createElement("div");
    el.className = "kaomoji-float";
    el.textContent = text;
    el.style.left = x + "px";
    el.style.top = y + "px";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1500);
}

/* ==========================================================
   多语言渲染
   ========================================================== */
function t(key) {
    return (I18N[App.lang] && I18N[App.lang][key]) || I18N.en[key] || key;
}

function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll(".lang-option").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.lang === App.lang);
    });

    updateStartStopLabel();
    document.title = App.lang === "zh" ? "番茄时钟" : "Pomodoro Timer";
}

/* ==========================================================
   主题切换（深色/浅色）
   ========================================================== */
function applyTheme() {
    const theme = App.settings.theme || "light";
    document.documentElement.setAttribute("data-theme", theme);
}

/* ==========================================================
   侧边栏与页面切换
   ========================================================== */
function openSidebar(e) {
    if (e) floatKaomoji(e, "menuBtn");
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebarOverlay").classList.remove("hidden");
}

function closeSidebar(e) {
    if (e && e.type === "click") floatKaomoji(e, "closeSidebar");
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarOverlay").classList.add("hidden");
}

function switchPage(pageName, e) {
    if (e) floatKaomoji(e, "nav_" + pageName + "_btn");
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    const el = document.getElementById("page-" + pageName);
    if (el) el.classList.add("active");

    document.querySelectorAll(".nav-item").forEach(nav => {
        nav.classList.toggle("active", nav.dataset.page === pageName);
    });

    closeSidebar();

    if (pageName === "stats") renderStatsAndCalendar();
    if (pageName === "tasks") renderTaskLogPage();
    if (pageName === "daily") renderDailySummary();
    if (pageName === "settings") syncSettingsInputs();
}

/* ==========================================================
   计时器核心：模式切换/循环顺序
   ========================================================== */
const CYCLE = ["focus","shortBreak","focus","shortBreak","focus","shortBreak","focus","longBreak"];

function getDurationMsByMode(mode) {
    switch (mode) {
        case "focus": return App.settings.focusMinutes * 60 * 1000;
        case "shortBreak": return App.settings.shortBreakMinutes * 60 * 1000;
        case "longBreak": return App.settings.longBreakMinutes * 60 * 1000;
    }
    return 25 * 60 * 1000;
}

function setMode(mode, preserveTime = false) {
    App.mode = mode;
    App.isOvertime = false;
    App.overtimeMs = 0;
    if (!preserveTime) {
        App.standardDurationMs = getDurationMsByMode(mode);
        App.remainingMs = App.standardDurationMs;
    }
    document.querySelectorAll(".mode-tab").forEach(tab => {
        tab.classList.toggle("active", tab.dataset.mode === mode);
    });
    updateTimeDisplay();
    updateRingProgress();
    updateCompletedSectionVisibility();
    document.getElementById("overtimeLabel").classList.add("hidden");
}

function goToNextMode() {
    App.cycleIndex = (App.cycleIndex + 1) % CYCLE.length;
    const nextMode = CYCLE[App.cycleIndex];
    setMode(nextMode);
    stopTimerInternal();
}

/* ==========================================================
   计时器启停逻辑
   ========================================================== */
function startTimer() {
    if (App.isRunning) return;
    App.isRunning = true;
    App.sessionStartTimestamp = Date.now();
    App.focusedMsInSession = App.isOvertime ? 0 : (App.standardDurationMs - App.remainingMs);
    App.timerInterval = setInterval(tick, 250);
    updateStartStopLabel();
}

function stopTimer() {
    if (!App.isRunning) return;
    stopTimerInternal();
    updateStartStopLabel();
}

function stopTimerInternal() {
    App.isRunning = false;
    if (App.timerInterval) {
        clearInterval(App.timerInterval);
        App.timerInterval = null;
    }
}

function resetCurrent(e) {
    if (e) floatKaomoji(e, "resetBtn");
    stopTimerInternal();
    setMode(App.mode);
    updateStartStopLabel();
}

function updateStartStopLabel() {
    const btn = document.getElementById("startStopBtn");
    if (!btn) return;
    btn.textContent = App.isRunning ? t("btn_stop") : t("btn_start");
}

function tick() {
    const now = Date.now();
    const elapsed = now - App.sessionStartTimestamp;
    App.sessionStartTimestamp = now;

    if (!App.isOvertime) {
        App.remainingMs -= elapsed;
        if (App.remainingMs <= 0) {
            App.remainingMs = 0;
            App.isOvertime = true;
            App.overtimeMs = 0;
            onSessionCountdownEnd();
        }
    } else {
        if (App.mode === "focus") {
            App.overtimeMs += elapsed;
        }
    }
    updateTimeDisplay();
    updateRingProgress();
}

/* ==========================================================
   倒计时结束
   ========================================================== */
function onSessionCountdownEnd() {
    if (App.mode !== "focus") {
        stopTimerInternal();
    }
    triggerReminder();
    updateCompletedSectionVisibility();
}

function updateCompletedSectionVisibility() {
    const sec = document.getElementById("completedSection");
    const ended = App.isOvertime;
    sec.classList.toggle("hidden", !ended);
}

/* ==========================================================
   跳过 / 已完成
   ========================================================== */
function skipCurrentSession(e) {
    if (e) floatKaomoji(e, "skipBtn");
    const wasRunning = App.isRunning;
    stopTimerInternal();

    if (App.mode === "focus") {
        const actualStandardMs = App.standardDurationMs - App.remainingMs;
        if (actualStandardMs > 0) {
            const standardMin = Math.max(0, Math.round((actualStandardMs / 60000) * 10) / 10);
            const overtimeMin = App.isOvertime ? Math.round((App.overtimeMs / 60000) * 10) / 10 : 0;
            saveFocusSession(standardMin, overtimeMin);
        }
        showTaskRecordModal(true);
    } else {
        goToNextMode();
    }
    updateStartStopLabel();
}

function handleCompletedClick(e) {
    if (e) floatKaomoji(e, "completedBtn");
    stopTimerInternal();
    if (App.mode === "focus") {
        const standardMin = App.settings.focusMinutes;
        const overtimeMin = App.isOvertime ? Math.round((App.overtimeMs / 60000) * 10) / 10 : 0;
        saveFocusSession(standardMin, overtimeMin);
        showTaskRecordModal(false);
    } else {
        goToNextMode();
    }
    updateStartStopLabel();
}

function saveFocusSession(standardMin, overtimeMin) {
    if (standardMin <= 0 && overtimeMin <= 0) return;
    App.data.sessions.push({
        date: todayStr(),
        standardMin,
        overtimeMin,
        timestamp: Date.now()
    });
    saveAllData();
}

/* ==========================================================
   任务记录弹窗（任务默认为已完成状态）
   ========================================================== */
function showTaskRecordModal(isSkip) {
    App.currentSessionTasks = [];
    document.getElementById("recordTaskList").innerHTML = "";
    document.getElementById("recordTaskInput").value = "";
    document.getElementById("taskRecordModal").classList.remove("hidden");
    document.getElementById("taskRecordModal").dataset.skip = isSkip ? "1" : "0";
}

function hideTaskRecordModal() {
    document.getElementById("taskRecordModal").classList.add("hidden");
}

function addSessionTaskFromInput(e) {
    if (e) floatKaomoji(e, "addRecordTaskBtn");
    const input = document.getElementById("recordTaskInput");
    const text = input.value.trim();
    if (!text) return;
    App.currentSessionTasks.push(text);
    renderSessionTaskList();
    input.value = "";
}

function renderSessionTaskList() {
    const ul = document.getElementById("recordTaskList");
    ul.innerHTML = "";
    App.currentSessionTasks.forEach((text, idx) => {
        const li = document.createElement("li");
        li.className = "task-item completed";
        li.innerHTML = `<span class="task-text">${escapeHtml(text)}</span>
            <div class="task-actions">
                <button class="task-action-btn delete" data-idx="${idx}">${t("delete")}</button>
            </div>`;
        li.querySelector(".delete").onclick = (ev) => {
            floatKaomoji(ev, "delete_btn");
            App.currentSessionTasks.splice(idx, 1);
            renderSessionTaskList();
        };
        ul.appendChild(li);
    });
}

function confirmTaskRecordModal(e) {
    if (e) floatKaomoji(e, "confirmRecordBtn");
    const date = todayStr();
    // 需求：任务记录框中记录的任务默认为"已完成"状态
    App.currentSessionTasks.forEach(text => {
        App.data.tasks.push({
            id: "tk_" + Date.now() + "_" + Math.floor(Math.random() * 10000),
            date,
            text,
            completed: true,
            timestamp: Date.now()
        });
    });
    saveAllData();
    hideTaskRecordModal();
    goToNextMode();
}

/* ==========================================================
   时间显示 / 环形进度条样式切换
   ========================================================== */
function formatTime(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
}

function updateTimeDisplay() {
    const el = document.getElementById("timeText");
    const overLab = document.getElementById("overtimeLabel");
    if (App.isOvertime && App.mode === "focus") {
        el.textContent = formatTime(App.overtimeMs);
        el.classList.add("overtime-text");
        overLab.classList.remove("hidden");
    } else if (App.isOvertime) {
        el.textContent = "00:00";
        el.classList.add("overtime-text");
        overLab.classList.remove("hidden");
    } else {
        el.textContent = formatTime(App.remainingMs);
        el.classList.remove("overtime-text");
        overLab.classList.add("hidden");
    }
    document.title = `${el.textContent} · ${t("mode_" + App.mode)}`;
}

/* 切换环形进度条：给父容器加 ring-mode，CSS 控制数字缩小灰色 */
function updateRingProgress() {
    const ring = document.getElementById("ringProgress");
    const fill = document.getElementById("ringFill");
    const display = document.querySelector(".timer-display");
    if (App.settings.display === "ring") {
        ring.classList.remove("hidden");
        display.classList.add("ring-mode");
        const CIRCUM = 2 * Math.PI * 90;
        let ratio;
        if (App.standardDurationMs > 0) {
            ratio = App.isOvertime ? 0 : (App.remainingMs / App.standardDurationMs);
        } else ratio = 0;
        const offset = CIRCUM * (1 - ratio);
        fill.style.strokeDashoffset = offset;
    } else {
        ring.classList.add("hidden");
        display.classList.remove("ring-mode");
    }
}

/* ==========================================================
   铃声提醒 + 弹窗
   ========================================================== */
let audioCtx = null;
function ensureAudioCtx() {
    if (!audioCtx) {
        try {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) { audioCtx = null; }
    }
    return audioCtx;
}

function playBeep(durationMs = 400, freq = 880) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    const vol = Math.max(0, Math.min(1, App.settings.volume / 100));
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + durationMs / 1000);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationMs / 1000);
}

function triggerReminder() {
    const methods = App.settings.remindMethods || [];
    if (methods.includes("sound")) {
        setTimeout(() => playBeep(200, 523), 0);    // do
        setTimeout(() => playBeep(200, 659), 220);  // mi
        setTimeout(() => playBeep(250, 784), 440);  // sol
    }
    if (methods.includes("popup")) {
        setTimeout(() => {
            try {
                const msg = t("mode_" + App.mode) + " " + (App.mode === "focus" ? t("btn_completed") : "00:00");
                if (Notification && Notification.permission === "granted") {
                    new Notification("Pomodoro", { body: msg });
                } else {
                    alert(t("mode_" + App.mode) + " - 00:00");
                }
            } catch (e) {}
        }, 500);
    }
}

function maybeRequestNotificationPermission() {
    if ("Notification" in window && Notification.permission === "default") {
        Notification.requestPermission().catch(()=>{});
    }
}

let volumeSliderTimeout = null;
function onVolumeSliderChangeEnd() {
    const vol = parseInt(document.getElementById("volumeSlider").value, 10);
    App.settings.volume = vol;
    document.getElementById("volumeValLabel").textContent = vol + "%";
    playBeep(80, 700);
}

/* ==========================================================
   时长统计：今日数据 + 日历热力图
   ========================================================== */
function aggregateDay(dateStr) {
    let standard = 0, overtime = 0, count = 0;
    App.data.sessions.forEach(s => {
        if (s.date === dateStr) {
            standard += s.standardMin || 0;
            overtime += s.overtimeMin || 0;
            count++;
        }
    });
    return { standard, overtime, total: standard + overtime, count };
}

function renderStatsAndCalendar() {
    const ag = aggregateDay(todayStr());
    document.getElementById("todaySessionCount").textContent = ag.count;
    document.getElementById("todayMinutes").textContent = Math.round(ag.total);
    renderCalendar();
}

function renderCalendar() {
    const d = App.calendarDate;
    const year = d.getFullYear();
    const month = d.getMonth();
    document.getElementById("calendarMonth").textContent =
        `${year} - ${String(month + 1).padStart(2,"0")}`;

    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();
    const grid = document.getElementById("calendarGrid");
    grid.innerHTML = "";

    for (let i = 0; i < firstDay; i++) {
        const cell = document.createElement("div");
        cell.className = "calendar-cell empty";
        grid.appendChild(cell);
    }
    for (let day = 1; day <= lastDate; day++) {
        const dateStr = `${year}-${String(month+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
        const ag = aggregateDay(dateStr);
        const cell = document.createElement("div");
        cell.className = "calendar-cell";
        cell.textContent = day;
        const intensity = Math.min(1, ag.total / 900);
        applyCalendarCellStyle(cell, intensity);
        cell.addEventListener("click", () => openDateDetail(dateStr));
        grid.appendChild(cell);
    }
}

function getCssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function applyCalendarCellStyle(cell, intensity) {
    if (intensity <= 0) {
        cell.style.background = getCssVar("--calendar-empty");
        cell.style.color = getCssVar("--calendar-empty-text");
        return;
    }
    const alpha = 0.15 + intensity * 0.85;
    const accentRgb = hexToRgb(getCssVar("--accent-primary"));
    if (accentRgb) {
        cell.style.background = `rgba(${accentRgb.r}, ${accentRgb.g}, ${accentRgb.b}, ${alpha})`;
    } else {
        cell.style.background = `rgba(59, 130, 246, ${alpha})`;
    }
    cell.style.color = alpha > 0.5 ? getCssVar("--bg-surface") : getCssVar("--accent-primary-strong");
}

function hexToRgb(hex) {
    hex = hex.replace("#", "");
    if (hex.length === 3) hex = hex.split("").map(c => c + c).join("");
    const num = parseInt(hex, 16);
    if (isNaN(num)) return null;
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function openDateDetail(dateStr) {
    const ag = aggregateDay(dateStr);
    document.getElementById("dateDetailTitle").textContent = dateStr;
    document.getElementById("detailStandardTime").textContent = `${ag.standard} ${t("minutes")}`;
    document.getElementById("detailOvertime").textContent = `${ag.overtime} ${t("minutes")}`;

    const ul = document.getElementById("detailTasks");
    ul.innerHTML = "";
    const dayTasks = App.data.tasks.filter(t => t.date === dateStr);
    if (dayTasks.length === 0) {
        ul.innerHTML = `<li>${t("noData")}</li>`;
    } else {
        dayTasks.forEach(tk => {
            const li = document.createElement("li");
            if (tk.completed) li.classList.add("task-muted");
            li.textContent = tk.text;
            ul.appendChild(li);
        });
    }

    const diary = App.data.diaries[dateStr] || "";
    document.getElementById("detailDiary").textContent = diary || t("noData");

    document.getElementById("dateDetailModal").classList.remove("hidden");
}

/* ==========================================================
   任务记录页（已完成任务：灰色、无删除线）
   ========================================================== */
function renderTaskLogPage() {
    const ul = document.getElementById("taskList");
    ul.innerHTML = "";
    const tasks = [...App.data.tasks].sort((a,b) => (b.date || "").localeCompare(a.date || "") || b.timestamp - a.timestamp);
    if (tasks.length === 0) {
        ul.innerHTML = `<li class="task-item"><span class="task-text task-muted">${t("noData")}</span></li>`;
        return;
    }
    tasks.forEach(tk => {
        const li = document.createElement("li");
        li.className = "task-item" + (tk.completed ? " completed" : "");
        li.dataset.id = tk.id;
        li.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${tk.completed ? "checked" : ""}>
            <span class="task-date">${tk.date || ""}</span>
            <span class="task-text">${escapeHtml(tk.text)}</span>
            <div class="task-actions">
                <button class="task-action-btn edit-btn">${t("edit")}</button>
                <button class="task-action-btn delete">${t("delete")}</button>
            </div>
        `;
        li.querySelector(".task-checkbox").onchange = (e) => {
            tk.completed = e.target.checked;
            saveAllData();
            renderTaskLogPage();
        };
        li.querySelector(".edit-btn").onclick = (ev) => {
            floatKaomoji(ev, "edit_btn");
            enterEditMode(li, tk);
        };
        li.querySelector(".delete").onclick = (ev) => {
            floatKaomoji(ev, "delete_btn");
            App.data.tasks = App.data.tasks.filter(x => x.id !== tk.id);
            saveAllData();
            renderTaskLogPage();
        };
        ul.appendChild(li);
    });
}

function enterEditMode(li, tk) {
    const textSpan = li.querySelector(".task-text");
    const currentText = tk.text;
    const input = document.createElement("input");
    input.type = "text";
    input.className = "task-edit-input";
    input.value = currentText;
    textSpan.replaceWith(input);
    input.focus();

    const editBtn = li.querySelector(".edit-btn");
    editBtn.textContent = t("save");
    editBtn.onclick = (ev) => {
        if (ev) floatKaomoji(ev, "edit_btn");
        const newText = input.value.trim();
        if (newText) {
            tk.text = newText;
            saveAllData();
        }
        renderTaskLogPage();
    };
}

function addTaskFromLogPage(e) {
    if (e) floatKaomoji(e, "addTaskBtn");
    const input = document.getElementById("newTaskInput");
    const text = input.value.trim();
    if (!text) return;
    App.data.tasks.push({
        id: "tk_" + Date.now() + "_" + Math.floor(Math.random() * 10000),
        date: todayStr(),
        text,
        completed: false,
        timestamp: Date.now()
    });
    saveAllData();
    input.value = "";
    renderTaskLogPage();
}

/* ==========================================================
   每日总结页面
   ========================================================== */
function renderDailySummary() {
    const ag = aggregateDay(todayStr());
    document.getElementById("dailyStandardTime").textContent = `${ag.standard} ${t("minutes")}`;
    document.getElementById("dailyOvertime").textContent = `${ag.overtime} ${t("minutes")}`;

    const ul = document.getElementById("dailyTaskList");
    ul.innerHTML = "";
    const todayTasks = App.data.tasks.filter(t => t.date === todayStr());
    if (todayTasks.length === 0) {
        ul.innerHTML = `<li class="task-item"><span class="task-text task-muted">${t("noData")}</span></li>`;
    } else {
        todayTasks.forEach(tk => {
            const li = document.createElement("li");
            li.className = "task-item" + (tk.completed ? " completed" : "");
            li.innerHTML = `
                <input type="checkbox" class="task-checkbox" ${tk.completed ? "checked" : ""}>
                <span class="task-text">${escapeHtml(tk.text)}</span>
            `;
            li.querySelector(".task-checkbox").onchange = (e) => {
                tk.completed = e.target.checked;
                saveAllData();
                renderDailySummary();
            };
            ul.appendChild(li);
        });
    }

    const diaryInput = document.getElementById("diaryInput");
    diaryInput.value = App.data.diaries[todayStr()] || "";
    updateDiaryCounter();
}

function updateDiaryCounter() {
    const val = document.getElementById("diaryInput").value;
    document.getElementById("diaryCounter").textContent = `${val.length}/500`;
}

function saveDiary(e) {
    if (e) floatKaomoji(e, "saveDiaryBtn");
    const text = document.getElementById("diaryInput").value.slice(0, 500);
    App.data.diaries[todayStr()] = text;
    saveAllData();
    flashToast(t("diary_saved"));
}

/* ==========================================================
   设置页面
   ========================================================== */
function syncSettingsInputs() {
    const s = App.settings;
    document.getElementById("focusDuration").value = s.focusMinutes;
    document.getElementById("focusValLabel").textContent = s.focusMinutes;
    document.getElementById("shortBreakDuration").value = s.shortBreakMinutes;
    document.getElementById("shortBreakValLabel").textContent = s.shortBreakMinutes;
    document.getElementById("longBreakDuration").value = s.longBreakMinutes;
    document.getElementById("longBreakValLabel").textContent = s.longBreakMinutes;
    document.getElementById("volumeSlider").value = s.volume;
    document.getElementById("volumeValLabel").textContent = s.volume + "%";

    document.querySelectorAll('[data-display]').forEach(btn => {
        btn.classList.toggle("active", btn.dataset.display === s.display);
    });

    document.querySelectorAll(".theme-option").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.theme === s.theme);
    });

    const methods = s.remindMethods || [];
    document.querySelectorAll('[data-remind]').forEach(btn => {
        btn.classList.toggle("active", methods.includes(btn.dataset.remind));
    });
}

function bindSettingsInputs() {
    document.getElementById("focusDuration").oninput = (e) => {
        document.getElementById("focusValLabel").textContent = e.target.value;
    };
    document.getElementById("shortBreakDuration").oninput = (e) => {
        document.getElementById("shortBreakValLabel").textContent = e.target.value;
    };
    document.getElementById("longBreakDuration").oninput = (e) => {
        document.getElementById("longBreakValLabel").textContent = e.target.value;
    };

    document.querySelectorAll('[data-display]').forEach(btn => {
        btn.onclick = (e) => {
            floatKaomoji(e, "display_btn");
            document.querySelectorAll('[data-display]').forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
        };
    });

    document.querySelectorAll(".theme-option").forEach(btn => {
        btn.onclick = (e) => {
            floatKaomoji(e, "theme_btn");
            document.querySelectorAll(".theme-option").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            App.settings.theme = btn.dataset.theme;
            applyTheme();
            saveAllData();
        };
    });

    document.querySelectorAll('[data-remind]').forEach(btn => {
        btn.onclick = (e) => {
            floatKaomoji(e, "remind_btn");
            btn.classList.toggle("active");
            if ((App.settings.remindMethods || []).includes("popup") ||
                btn.classList.contains("active") && btn.dataset.remind === "popup") {
                maybeRequestNotificationPermission();
            }
        };
    });

    const vSlider = document.getElementById("volumeSlider");
    vSlider.oninput = (e) => {
        document.getElementById("volumeValLabel").textContent = e.target.value + "%";
    };
    vSlider.onchange = onVolumeSliderChangeEnd;
    vSlider.onmouseup = onVolumeSliderChangeEnd;
    vSlider.ontouchend = onVolumeSliderChangeEnd;

    document.getElementById("saveSettingsBtn").onclick = saveSettings;
}

function saveSettings(e) {
    if (e) floatKaomoji(e, "saveSettingsBtn");
    // 专注时长最大 90 分钟（HTML 中 max=90 已限制）
    App.settings.focusMinutes = parseInt(document.getElementById("focusDuration").value, 10);
    App.settings.shortBreakMinutes = parseInt(document.getElementById("shortBreakDuration").value, 10);
    App.settings.longBreakMinutes = parseInt(document.getElementById("longBreakDuration").value, 10);
    const displayBtn = document.querySelector('[data-display].active');
    App.settings.display = displayBtn ? displayBtn.dataset.display : "digital";
    const themeBtn = document.querySelector('.theme-option.active');
    if (themeBtn) App.settings.theme = themeBtn.dataset.theme;
    const methods = [];
    document.querySelectorAll('[data-remind].active').forEach(b => methods.push(b.dataset.remind));
    App.settings.remindMethods = methods;
    saveAllData();
    applyTheme();

    if (!App.isRunning) {
        setMode(App.mode);
    }
    updateRingProgress();
    flashToast(t("settings_saved"));
}

/* ==========================================================
   语言切换
   ========================================================== */
function bindLanguageButtons() {
    document.querySelectorAll(".lang-option").forEach(btn => {
        btn.onclick = (e) => {
            floatKaomoji(e, "lang_btn");
            App.lang = btn.dataset.lang;
            saveAllData();
            applyI18n();
            updateTimeDisplay();
            if (document.getElementById("page-stats").classList.contains("active")) renderStatsAndCalendar();
            if (document.getElementById("page-tasks").classList.contains("active")) renderTaskLogPage();
            if (document.getElementById("page-daily").classList.contains("active")) renderDailySummary();
            if (document.getElementById("page-settings").classList.contains("active")) syncSettingsInputs();
        };
    });
}

/* ==========================================================
   工具函数
   ========================================================== */
function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
        "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"
    }[c]));
}

let toastTimer = null;
function flashToast(msg) {
    let el = document.getElementById("__toast");
    if (!el) {
        el = document.createElement("div");
        el.id = "__toast";
        el.className = "app-toast";
        document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        el.classList.remove("show");
    }, 1800);
}

/* ==========================================================
   事件绑定 - 初始化
   ========================================================== */
function bindTimerControls() {
    // 开始/停止
    document.getElementById("startStopBtn").onclick = (e) => {
        floatKaomoji(e, "startStopBtn");
        if (App.isRunning) stopTimer(); else startTimer();
    };
    document.getElementById("resetBtn").onclick = resetCurrent;
    document.getElementById("skipBtn").onclick = skipCurrentSession;
    document.getElementById("completedBtn").onclick = handleCompletedClick;

    // 状态标签
    document.querySelectorAll(".mode-tab").forEach(tab => {
        tab.onclick = (e) => {
            floatKaomoji(e);
            const m = tab.dataset.mode;
            const idx = CYCLE.indexOf(m);
            if (idx >= 0) App.cycleIndex = idx;
            stopTimerInternal();
            setMode(m);
            updateStartStopLabel();
        };
    });

    // 任务记录弹窗内部事件
    document.getElementById("addRecordTaskBtn").onclick = addSessionTaskFromInput;
    document.getElementById("recordTaskInput").addEventListener("keydown", e => {
        if (e.key === "Enter") { e.preventDefault(); addSessionTaskFromInput(e); }
    });
    document.getElementById("confirmRecordBtn").onclick = confirmTaskRecordModal;
}

function bindSidebarAndPages() {
    document.getElementById("menuBtn").onclick = openSidebar;
    document.getElementById("closeSidebar").onclick = closeSidebar;
    document.getElementById("sidebarOverlay").onclick = (e) => {
        if (e.target.id === "sidebarOverlay") closeSidebar();
    };

    document.querySelectorAll(".nav-item").forEach(item => {
        item.onclick = (e) => switchPage(item.dataset.page, e);
    });

    document.querySelectorAll("[data-close-modal]").forEach(btn => {
        btn.onclick = () => {
            const id = btn.dataset.closeModal;
            document.getElementById(id).classList.add("hidden");
        };
    });

    // 日历翻月
    document.getElementById("prevMonth").onclick = (e) => {
        floatKaomoji(e, "prevMonth");
        App.calendarDate = new Date(App.calendarDate.getFullYear(), App.calendarDate.getMonth() - 1, 1);
        renderCalendar();
    };
    document.getElementById("nextMonth").onclick = (e) => {
        floatKaomoji(e, "nextMonth");
        App.calendarDate = new Date(App.calendarDate.getFullYear(), App.calendarDate.getMonth() + 1, 1);
        renderCalendar();
    };

    // 任务记录页
    document.getElementById("addTaskBtn").onclick = addTaskFromLogPage;
    document.getElementById("newTaskInput").addEventListener("keydown", e => {
        if (e.key === "Enter") { e.preventDefault(); addTaskFromLogPage(e); }
    });

    // 每日总结
    document.getElementById("saveDiaryBtn").onclick = saveDiary;
    document.getElementById("diaryInput").addEventListener("input", updateDiaryCounter);
}

/* 初始化入口 */
function init() {
    loadAllData();
    applyTheme();
    applyI18n();

    App.cycleIndex = 0;
    setMode("focus");

    bindSidebarAndPages();
    bindTimerControls();
    bindSettingsInputs();
    bindLanguageButtons();

    // 默认进入计时页
    switchPage("timer");
}

document.addEventListener("DOMContentLoaded", init);
