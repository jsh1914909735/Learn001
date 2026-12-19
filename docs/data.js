const pinyinLessons = [

    {
        title: "Pinyin Basics",
        text: "Pinyin is a system that uses the Latin alphabet to show how Mandarin Chinese is pronounced.",
        examples: [
            ["你好", "Nǐ hǎo", "Hello"],
            ["中国", "Zhōngguó", "China"]
        ],
        question: "What is Pinyin used for?",
        answers: ["Chinese writing", "Chinese pronunciation", "Chinese history", "Chinese food"],
        correct: 1
    },

    {
        title: "The Four Tones",
        text: "Mandarin has four main tones. Changing the tone can change the meaning of a word.",
        examples: [
            ["妈", "mā", "mother"],
            ["麻", "má", "hemp"],
            ["马", "mǎ", "horse"],
            ["骂", "mà", "to scold"]
        ],
        question: "How many main tones does Mandarin have?",
        answers: ["2", "3", "4", "5"],
        correct: 2
    },

    {
        title: "Tone 1",
        text: "Tone 1 is high and level. The voice stays at a high pitch.",
        examples: [
            ["妈", "mā", "mother"],
            ["一", "yī", "one"]
        ],
        question: "What happens to your voice in Tone 1?",
        answers: ["It stays high", "It falls", "It rises", "It goes up and down"],
        correct: 0
    },

    {
        title: "Tone 2",
        text: "Tone 2 rises from a lower pitch to a higher pitch.",
        examples: [
            ["人", "rén", "person"],
            ["茶", "chá", "tea"]
        ],
        question: "What happens to your voice in Tone 2?",
        answers: ["It stays flat", "It rises", "It falls", "It goes down and up"],
        correct: 1
    },

    {
        title: "Tone 3",
        text: "Tone 3 usually starts lower and then rises. It is often called the dipping tone.",
        examples: [
            ["你", "nǐ", "you"],
            ["好", "hǎo", "good"]
        ],
        question: "Which word uses Tone 3?",
        answers: ["mā", "má", "mǎ", "mà"],
        correct: 2
    },

    {
        title: "Tone 4",
        text: "Tone 4 falls sharply from high to low.",
        examples: [
            ["大", "dà", "big"],
            ["看", "kàn", "look"]
        ],
        question: "Which one is Tone 4?",
        answers: ["mā", "má", "mǎ", "mà"],
        correct: 3
    },

    {
        title: "Initial Sounds",
        text: "Initials are the consonant sounds at the beginning of a Chinese syllable.",
        examples: [
            ["妈", "mā", "m"],
            ["你", "nǐ", "n"]
        ],
        question: "What is the initial in nǐ?",
        answers: ["i", "n", "ni", "ǐ"],
        correct: 1
    },

    {
        title: "Final Sounds",
        text: "Finals are the vowel or vowel combination that comes after the initial.",
        examples: [
            ["你", "nǐ", "i"],
            ["好", "hǎo", "ao"]
        ],
        question: "What is the final in hǎo?",
        answers: ["h", "a", "ao", "hao"],
        correct: 2
    },

    {
        title: "Tone Practice",
        text: "Tone marks are important because the same letters can represent different words when the tone changes.",
        examples: [
            ["妈", "mā", "mother"],
            ["马", "mǎ", "horse"]
        ],
        question: "Why are tones important?",
        answers: [
            "They change meaning",
            "They change the alphabet",
            "They change the country",
            "They change the writing direction"
        ],
        correct: 0
    },

    {
        title: "Pinyin Review",
        text: "Congratulations! You have reached the final Pinyin lesson. Review tones, initials, and finals.",
        examples: [
            ["你好", "Nǐ hǎo", "Hello"],
            ["谢谢", "Xièxie", "Thank you"],
            ["再见", "Zàijiàn", "Goodbye"]
        ],
        question: "Which skill is Pinyin mainly used to learn?",
        answers: ["Pronunciation", "Drawing", "History", "Geography"],
        correct: 0
    }

];


/* =====================================================
   CHARACTER LESSONS
===================================================== */

const characterLessons = [

    {
        title: "Character Basics",
        text: "Chinese characters are written symbols that represent meanings and sounds.",
        examples: [
            ["人", "rén", "person"],
            ["大", "dà", "big"]
        ],
        question: "What does 人 mean?",
        answers: ["Person", "Water", "Fire", "Mountain"],
        correct: 0
    },

    {
        title: "Numbers 1–3",
        text: "Some Chinese numbers are very easy to recognize because of their simple structure.",
        examples: [
            ["一", "yī", "one"],
            ["二", "èr", "two"],
            ["三", "sān", "three"]
        ],
        question: "Which character means three?",
        answers: ["一", "二", "三", "四"],
        correct: 2
    },

    {
        title: "People",
        text: "Learn some basic characters related to people.",
        examples: [
            ["人", "rén", "person"],
            ["我", "wǒ", "I / me"],
            ["你", "nǐ", "you"]
        ],
        question: "What does 我 mean?",
        answers: ["You", "I / me", "He", "Teacher"],
        correct: 1
    },

    {
        title: "Family",
        text: "Learn some basic Chinese characters used when talking about family.",
        examples: [
            ["妈", "mā", "mother"],
            ["爸", "bà", "father"],
            ["家", "jiā", "home / family"]
        ],
        question: "What does 妈 mean?",
        answers: ["Father", "Mother", "Home", "Friend"],
        correct: 1
    },

    {
        title: "Nature",
        text: "Chinese has simple characters for many things found in nature.",
        examples: [
            ["山", "shān", "mountain"],
            ["水", "shuǐ", "water"],
            ["火", "huǒ", "fire"]
        ],
        question: "What does 水 mean?",
        answers: ["Mountain", "Fire", "Water", "Tree"],
        correct: 2
    },

    {
        title: "Colors",
        text: "Learn some common Chinese color words.",
        examples: [
            ["红", "hóng", "red"],
            ["白", "bái", "white"],
            ["黑", "hēi", "black"]
        ],
        question: "Which character means red?",
        answers: ["白", "红", "黑", "蓝"],
        correct: 1
    },

    {
        title: "School",
        text: "Learn characters that are useful when talking about school.",
        examples: [
            ["学", "xué", "study / learn"],
            ["生", "shēng", "student / life"],
            ["校", "xiào", "school"]
        ],
        question: "Which character is connected to school?",
        answers: ["校", "水", "火", "山"],
        correct: 0
    },

    {
        title: "Food",
        text: "Learn some basic characters connected to food and eating.",
        examples: [
            ["吃", "chī", "eat"],
            ["饭", "fàn", "meal / rice"],
            ["茶", "chá", "tea"]
        ],
        question: "What does 吃 mean?",
        answers: ["Drink", "Eat", "Sleep", "Walk"],
        correct: 1
    },

    {
        title: "Common Actions",
        text: "These characters describe actions you will use frequently.",
        examples: [
            ["看", "kàn", "look / watch"],
            ["听", "tīng", "listen"],
            ["说", "shuō", "speak"]
        ],
        question: "What does 听 mean?",
        answers: ["Speak", "Look", "Listen", "Write"],
        correct: 2
    },

    {
        title: "Character Review",
        text: "You have completed the character course. Review the characters and their meanings.",
        examples: [
            ["我", "wǒ", "I"],
            ["你", "nǐ", "you"],
            ["好", "hǎo", "good"],
            ["学", "xué", "learn"]
        ],
        question: "What does 学 mean?",
        answers: ["Learn / study", "Eat", "Water", "Family"],
        correct: 0
    }

];


/* =====================================================
   CONVERSATION LESSONS
===================================================== */

const conversationLessons = [

    {
        title: "Saying Hello",
        text: "Learn how to greet someone in Chinese.",
        examples: [
            ["你好", "Nǐ hǎo", "Hello"],
            ["您好", "Nín hǎo", "Hello (polite)"]
        ],
        question: "How do you say hello in Chinese?",
        answers: ["谢谢", "你好", "再见", "晚安"],
        correct: 1
    },

    {
        title: "Introducing Yourself",
        text: "Learn how to tell someone your name.",
        examples: [
            ["我叫 Tommy", "Wǒ jiào Tommy", "My name is Tommy."],
            ["你叫什么名字？", "Nǐ jiào shénme míngzi?", "What is your name?"]
        ],
        question: "What does 我叫 mean?",
        answers: ["I like", "My name is", "I am going", "I eat"],
        correct: 1
    },

    {
        title: "Thank You",
        text: "Learn how to thank someone.",
        examples: [
            ["谢谢", "Xièxie", "Thank you"],
            ["不客气", "Bú kèqi", "You're welcome"]
        ],
        question: "How do you say thank you?",
        answers: ["你好", "谢谢", "再见", "对不起"],
        correct: 1
    },

    {
        title: "Saying Goodbye",
        text: "Learn different ways to say goodbye.",
        examples: [
            ["再见", "Zàijiàn", "Goodbye"],
            ["明天见", "Míngtiān jiàn", "See you tomorrow"]
        ],
        question: "What does 再见 mean?",
        answers: ["Hello", "Thank you", "Goodbye", "Sorry"],
        correct: 2
    },

    {
        title: "How Are You?",
        text: "Learn how to ask someone how they are.",
        examples: [
            ["你好吗？", "Nǐ hǎo ma?", "How are you?"],
            ["我很好", "Wǒ hěn hǎo", "I am very well."]
        ],
        question: "How do you ask 'How are you?'",
        answers: ["你好吗？", "你叫什么？", "谢谢", "再见"],
        correct: 0
    },

    {
        title: "Ordering Food",
        text: "Learn a basic phrase for ordering food.",
        examples: [
            ["我要这个", "Wǒ yào zhège", "I want this."],
            ["请给我水", "Qǐng gěi wǒ shuǐ", "Please give me water."]
        ],
        question: "What does 我要 mean?",
        answers: ["I don't want", "I want", "I see", "I know"],
        correct: 1
    },

    {
        title: "Shopping",
        text: "Learn how to ask about prices when shopping.",
        examples: [
            ["多少钱？", "Duōshao qián?", "How much does it cost?"],
            ["太贵了", "Tài guì le", "Too expensive."]
        ],
        question: "What does 多少钱 mean?",
        answers: ["Where?", "Who?", "How much?", "When?"],
        correct: 2
    },

    {
        title: "Asking for Directions",
        text: "Learn a simple way to ask where something is.",
        examples: [
            ["在哪里？", "Zài nǎlǐ?", "Where is it?"],
            ["厕所在哪里？", "Cèsuǒ zài nǎlǐ?", "Where is the bathroom?"]
        ],
        question: "What does 哪里 mean?",
        answers: ["What", "Where", "Who", "Why"],
        correct: 1
    },

    {
        title: "Saying Sorry",
        text: "Learn how to apologize and respond to an apology.",
        examples: [
            ["对不起", "Duìbuqǐ", "Sorry"],
            ["没关系", "Méiguānxi", "It's okay."]
        ],
        question: "What does 对不起 mean?",
        answers: ["Thank you", "Sorry", "Goodbye", "Hello"],
        correct: 1
    },

    {
        title: "Conversation Review",
        text: "Congratulations! You have completed the 10 conversation lessons.",
        examples: [
            ["你好", "Nǐ hǎo", "Hello"],
            ["谢谢", "Xièxie", "Thank you"],
            ["再见", "Zàijiàn", "Goodbye"],
            ["对不起", "Duìbuqǐ", "Sorry"]
        ],
        question: "Which phrase means 'Thank you'?",
        answers: ["你好", "再见", "谢谢", "对不起"],
        correct: 2
    }

];

conversationLessons[0].examples.push(["同学们好！","Tóngxuémen hǎo!","Hello, class!"],["老师好！","Lǎoshī hǎo!","Hello, teacher!"])
conversationLessons[1].examples.push(["请翻到第三页。","Qǐng fān dào dì sān yè.","Please turn to page three."])
conversationLessons[4].examples.push(["我们几点开会？","Wǒmen jǐ diǎn kāihuì?","When is our staff meeting?"],["下午三点。","Xiàwǔ sān diǎn.","At three this afternoon."])
conversationLessons[9].examples.push(["孩子今天表现怎么样？","Háizi jīntiān biǎoxiàn zěnmeyàng?","How did my child do today?"],["他今天很认真。","Tā jīntiān hěn rènzhēn.","He was very focused today."])
const courses = {pinyin:pinyinLessons,characters:characterLessons,conversation:conversationLessons}
const names = {pinyin:'Pinyin',characters:'Characters',conversation:'Conversation'}
for(const [id,lessons] of Object.entries(courses)) lessons.forEach((l,i)=>l.id=id+'-'+(i+1))
