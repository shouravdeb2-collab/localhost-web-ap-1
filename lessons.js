/* ১৫ দিনের পাঠ।
   words:     [ইংরেজি, বাংলা অর্থ, বাংলা উচ্চারণ]
   sentences: [ইংরেজি, বাংলা অর্থ]
   drills:    [প্রশ্ন, সঠিক উত্তর, ভুল ১, ভুল ২, ভুল ৩]
   নতুন শব্দ বা বাক্য যোগ করতে শুধু এই ফাইলটি বদলালেই হবে। */
const LESSONS = [
  {
    title: "সম্ভাষণ", icon: "👋", goal: "দেখা হলে ও বিদায়ের সময় কী বলবেন",
    tip: {
      title: "সময় অনুযায়ী সম্ভাষণ",
      body: "সকালে Good morning, দুপুরের পর Good afternoon, সন্ধ্যায় Good evening বলা হয়। Good night বলা হয় শুধু বিদায় নেওয়ার বা ঘুমাতে যাওয়ার সময়।",
      examples: [["Good evening, sir.", "শুভ সন্ধ্যা, স্যার।"], ["Good night, mom.", "শুভরাত্রি, মা।"]]
    },
    words: [["Hello","হ্যালো","হ্যালো"],["Good morning","শুভ সকাল","গুড মর্নিং"],["Good night","শুভরাত্রি","গুড নাইট"],["Goodbye","বিদায়","গুডবাই"],["Please","অনুগ্রহ করে","প্লিজ"],["Thank you","ধন্যবাদ","থ্যাংক ইউ"],["Sorry","দুঃখিত","সরি"],["Welcome","স্বাগতম","ওয়েলকাম"]],
    sentences: [["How are you?","আপনি কেমন আছেন?"],["I am fine, thank you.","আমি ভালো আছি, ধন্যবাদ।"],["Nice to meet you.","আপনার সাথে দেখা হয়ে ভালো লাগলো।"],["See you tomorrow.","কাল দেখা হবে।"],["Have a nice day.","আপনার দিনটি ভালো কাটুক।"]],
    drills: [["ঘুমাতে যাওয়ার সময় কোনটি বলবেন?","Good night","Good morning","Good evening","Hello"],["কেউ 'How are you?' বললে কী উত্তর দেবেন?","I am fine.","I am Rahim.","Goodbye.","It is a pen."]]
  },
  {
    title: "নিজের পরিচয়", icon: "🙋", goal: "নিজের নাম, বাড়ি ও কাজ বলা",
    tip: {
      title: "I am / My name is",
      body: "নিজের সম্পর্কে বলতে I-এর সাথে am বসে। 'আমি একজন ছাত্র' = I am a student. পেশার আগে a বা an বসাতে ভুলবেন না।",
      examples: [["I am a teacher.", "আমি একজন শিক্ষক।"], ["I am from Dhaka.", "আমি ঢাকা থেকে এসেছি।"]]
    },
    words: [["Name","নাম","নেইম"],["Student","ছাত্র","স্টুডেন্ট"],["Teacher","শিক্ষক","টিচার"],["Doctor","ডাক্তার","ডক্টর"],["Farmer","কৃষক","ফার্মার"],["Village","গ্রাম","ভিলেজ"],["City","শহর","সিটি"],["Country","দেশ","কান্ট্রি"]],
    sentences: [["My name is Rahim.","আমার নাম রহিম।"],["I am a student.","আমি একজন ছাত্র।"],["I live in a village.","আমি একটি গ্রামে থাকি।"],["What is your name?","আপনার নাম কী?"],["Where are you from?","আপনি কোথা থেকে এসেছেন?"]],
    drills: [["I ___ a student. (শূন্যস্থান)","am","is","are","be"],["'আপনার নাম কী?' ইংরেজিতে কোনটি?","What is your name?","Where is your name?","How is your name?","Who are name?"]]
  },
  {
    title: "সংখ্যা", icon: "🔢", goal: "গোনা, বয়স ও দাম বলা",
    tip: {
      title: "একবচন ও বহুবচন",
      body: "একটি হলে one book, একের বেশি হলে two books। বেশিরভাগ শব্দের শেষে s যোগ করলেই বহুবচন হয়।",
      examples: [["one pen, five pens", "একটি কলম, পাঁচটি কলম"], ["I am twenty years old.", "আমার বয়স বিশ বছর।"]]
    },
    words: [["One","এক","ওয়ান"],["Two","দুই","টু"],["Three","তিন","থ্রি"],["Five","পাঁচ","ফাইভ"],["Ten","দশ","টেন"],["Twenty","বিশ","টুয়েন্টি"],["Hundred","একশ","হানড্রেড"],["Thousand","হাজার","থাউজ্যান্ড"]],
    sentences: [["How old are you?","আপনার বয়স কত?"],["I am twenty years old.","আমার বয়স বিশ বছর।"],["I have two brothers.","আমার দুই ভাই আছে।"],["How much is this?","এটার দাম কত?"],["It is one hundred taka.","এটা একশ টাকা।"]],
    drills: [["'তিনটি বই' কোনটি সঠিক?","three books","three book","third book","books three"],["'দাম কত?' জানতে কী বলবেন?","How much is this?","How old is this?","How are this?","What time is this?"]]
  },
  {
    title: "পরিবার", icon: "👨‍👩‍👧", goal: "পরিবারের সদস্যদের পরিচয় দেওয়া",
    tip: {
      title: "My, your, his, her",
      body: "আমার = my, তোমার/আপনার = your, তার (পুরুষ) = his, তার (নারী) = her।",
      examples: [["His name is Karim.", "তার (ছেলে) নাম করিম।"], ["Her name is Rina.", "তার (মেয়ে) নাম রিনা।"]]
    },
    words: [["Father","বাবা","ফাদার"],["Mother","মা","মাদার"],["Brother","ভাই","ব্রাদার"],["Sister","বোন","সিস্টার"],["Son","ছেলে (পুত্র)","সান"],["Daughter","মেয়ে (কন্যা)","ডটার"],["Husband","স্বামী","হাজব্যান্ড"],["Wife","স্ত্রী","ওয়াইফ"]],
    sentences: [["This is my mother.","ইনি আমার মা।"],["My father is a farmer.","আমার বাবা একজন কৃষক।"],["I love my family.","আমি আমার পরিবারকে ভালোবাসি।"],["Do you have a sister?","তোমার কি কোনো বোন আছে?"],["Her son is very smart.","তার ছেলে খুব বুদ্ধিমান।"]],
    drills: [["Rina is a girl. ___ father is a doctor.","Her","His","My","Its"],["'Daughter' মানে কী?","মেয়ে (কন্যা)","ছেলে (পুত্র)","বোন","স্ত্রী"]]
  },
  {
    title: "খাবার-দাবার", icon: "🍚", goal: "খাওয়া ও পান করা নিয়ে কথা বলা",
    tip: {
      title: "I eat, I drink",
      body: "বাংলায় আমরা 'পানি খাই' বলি, কিন্তু ইংরেজিতে পানি, চা, দুধ 'drink' করা হয়। শক্ত খাবার 'eat' করা হয়।",
      examples: [["I drink water.", "আমি পানি খাই।"], ["I eat rice.", "আমি ভাত খাই।"]]
    },
    words: [["Rice","ভাত / চাল","রাইস"],["Water","পানি","ওয়াটার"],["Fish","মাছ","ফিশ"],["Meat","মাংস","মিট"],["Egg","ডিম","এগ"],["Milk","দুধ","মিল্ক"],["Vegetables","সবজি","ভেজিটেবলস"],["Fruit","ফল","ফ্রুট"]],
    sentences: [["I am hungry.","আমার ক্ষুধা পেয়েছে।"],["I am thirsty.","আমার পিপাসা পেয়েছে।"],["Can I have some water?","আমি কি একটু পানি পেতে পারি?"],["The food is delicious.","খাবারটি সুস্বাদু।"],["I do not eat meat.","আমি মাংস খাই না।"]],
    drills: [["I ___ tea every morning.","drink","eat","sleep","read"],["'আমার ক্ষুধা পেয়েছে' কোনটি?","I am hungry.","I am angry.","I am thirsty.","I am happy."]]
  },
  {
    title: "সময় ও দিন", icon: "⏰", goal: "সময়, দিন ও তারিখ বলা",
    tip: {
      title: "at, on, in",
      body: "নির্দিষ্ট সময়ের আগে at, দিনের আগে on, মাস বা বছরের আগে in বসে।",
      examples: [["at five o'clock", "পাঁচটার সময়"], ["on Friday", "শুক্রবারে"], ["in June", "জুন মাসে"]]
    },
    words: [["Today","আজ","টুডে"],["Tomorrow","আগামীকাল","টুমরো"],["Yesterday","গতকাল","ইয়েস্টারডে"],["Week","সপ্তাহ","উইক"],["Month","মাস","মান্থ"],["Year","বছর","ইয়ার"],["Friday","শুক্রবার","ফ্রাইডে"],["Time","সময়","টাইম"]],
    sentences: [["What time is it?","এখন কয়টা বাজে?"],["It is five o'clock.","এখন পাঁচটা বাজে।"],["Today is Friday.","আজ শুক্রবার।"],["I will come tomorrow.","আমি আগামীকাল আসব।"],["The class starts at ten.","ক্লাস দশটায় শুরু হয়।"]],
    drills: [["We have a holiday ___ Friday.","on","at","in","of"],["The train comes ___ nine o'clock.","at","on","in","by to"]]
  },
  {
    title: "প্রতিদিনের কাজ", icon: "🌅", goal: "দৈনন্দিন রুটিন বলা (Present tense)",
    tip: {
      title: "He/She হলে ক্রিয়ার শেষে s",
      body: "I, we, you, they-এর সাথে go; কিন্তু he, she, it বা একজনের নামের সাথে goes।",
      examples: [["I go to school.", "আমি স্কুলে যাই।"], ["She goes to school.", "সে স্কুলে যায়।"]]
    },
    words: [["Wake up","ঘুম থেকে ওঠা","ওয়েক আপ"],["Eat","খাওয়া","ইট"],["Go","যাওয়া","গো"],["Come","আসা","কাম"],["Read","পড়া","রিড"],["Write","লেখা","রাইট"],["Work","কাজ করা","ওয়ার্ক"],["Sleep","ঘুমানো","স্লিপ"]],
    sentences: [["I wake up early.","আমি তাড়াতাড়ি ঘুম থেকে উঠি।"],["He goes to work.","সে কাজে যায়।"],["She reads a book.","সে একটি বই পড়ে।"],["We eat dinner at night.","আমরা রাতে খাবার খাই।"],["I sleep at eleven.","আমি এগারোটায় ঘুমাই।"]],
    drills: [["He ___ to the office.","goes","go","going","gone"],["They ___ football.","play","plays","playing","is play"]]
  },
  {
    title: "ঘর ও জিনিসপত্র", icon: "🏠", goal: "ঘরের জিনিস ও কোথায় আছে তা বলা",
    tip: {
      title: "in, on, under",
      body: "ভেতরে = in, উপরে (গায়ে লেগে) = on, নিচে = under।",
      examples: [["The pen is on the table.", "কলমটি টেবিলের উপরে।"], ["The cat is under the bed.", "বিড়ালটি বিছানার নিচে।"]]
    },
    words: [["House","বাড়ি","হাউস"],["Room","ঘর / কক্ষ","রুম"],["Door","দরজা","ডোর"],["Window","জানালা","উইন্ডো"],["Table","টেবিল","টেবল"],["Chair","চেয়ার","চেয়ার"],["Bed","বিছানা","বেড"],["Kitchen","রান্নাঘর","কিচেন"]],
    sentences: [["Open the door, please.","দয়া করে দরজাটি খুলুন।"],["Close the window.","জানালাটি বন্ধ করো।"],["The book is on the table.","বইটি টেবিলের উপরে।"],["My mother is in the kitchen.","আমার মা রান্নাঘরে আছেন।"],["This is my room.","এটি আমার ঘর।"]],
    drills: [["The shoes are ___ the bed. (নিচে)","under","on","in","at"],["'Close' এর বিপরীত কোনটি?","Open","Sit","Come","Read"]]
  },
  {
    title: "বাজার ও কেনাকাটা", icon: "🛒", goal: "দোকানে কেনাকাটা ও দরদাম করা",
    tip: {
      title: "ভদ্রভাবে চাওয়া",
      body: "কিছু চাইতে 'Give me' বলার চেয়ে 'Can I have ..., please?' বা 'I would like ...' বলা অনেক ভদ্র।",
      examples: [["I would like a cup of tea.", "আমি এক কাপ চা চাই।"], ["Can I see that, please?", "ওটা কি একটু দেখতে পারি?"]]
    },
    words: [["Market","বাজার","মার্কেট"],["Shop","দোকান","শপ"],["Money","টাকা","মানি"],["Price","দাম","প্রাইস"],["Buy","কেনা","বাই"],["Sell","বিক্রি করা","সেল"],["Cheap","সস্তা","চিপ"],["Expensive","দামি","এক্সপেনসিভ"]],
    sentences: [["What is the price?","দাম কত?"],["It is too expensive.","এটা খুব বেশি দামি।"],["Please give me a discount.","দয়া করে কিছু ছাড় দিন।"],["I want to buy a shirt.","আমি একটি শার্ট কিনতে চাই।"],["Here is your change.","এই নিন আপনার ভাংতি টাকা।"]],
    drills: [["'Cheap' এর বিপরীত কোনটি?","Expensive","Small","Price","Sell"],["I want to ___ a bag.","buy","buys","bought","buying"]]
  },
  {
    title: "রাস্তা ও যাতায়াত", icon: "🚌", goal: "পথ জিজ্ঞাসা করা ও যানবাহনে চলা",
    tip: {
      title: "প্রশ্ন শুরু Where দিয়ে",
      body: "কোনো জায়গা কোথায় জানতে Where is ...? বলুন। শুরুতে Excuse me বললে আরও ভদ্র শোনায়।",
      examples: [["Excuse me, where is the station?", "মাফ করবেন, স্টেশনটি কোথায়?"]]
    },
    words: [["Road","রাস্তা","রোড"],["Bus","বাস","বাস"],["Train","ট্রেন","ট্রেইন"],["Station","স্টেশন","স্টেশন"],["Left","বামে","লেফট"],["Right","ডানে","রাইট"],["Near","কাছে","নিয়ার"],["Far","দূরে","ফার"]],
    sentences: [["Where is the bus stop?","বাস স্টপটি কোথায়?"],["Turn left.","বামে ঘুরুন।"],["Go straight.","সোজা যান।"],["How far is the hospital?","হাসপাতাল কত দূরে?"],["Please stop here.","দয়া করে এখানে থামুন।"]],
    drills: [["'ডানে ঘুরুন' কোনটি?","Turn right.","Turn left.","Go straight.","Stop here."],["'Far' এর বিপরীত কোনটি?","Near","Left","Road","Long"]]
  },
  {
    title: "শরীর ও স্বাস্থ্য", icon: "🩺", goal: "অসুস্থতা ও সমস্যার কথা বলা",
    tip: {
      title: "I have ... দিয়ে রোগ বলা",
      body: "'আমার জ্বর হয়েছে' ইংরেজিতে I have a fever. রোগ বা ব্যথার ক্ষেত্রে have ব্যবহার করা হয়।",
      examples: [["I have a headache.", "আমার মাথা ব্যথা করছে।"], ["She has a cold.", "তার সর্দি হয়েছে।"]]
    },
    words: [["Head","মাথা","হেড"],["Eye","চোখ","আই"],["Hand","হাত","হ্যান্ড"],["Stomach","পেট","স্টমাক"],["Fever","জ্বর","ফিভার"],["Pain","ব্যথা","পেইন"],["Medicine","ওষুধ","মেডিসিন"],["Hospital","হাসপাতাল","হসপিটাল"]],
    sentences: [["I am not feeling well.","আমার ভালো লাগছে না।"],["I have a fever.","আমার জ্বর হয়েছে।"],["Please call a doctor.","দয়া করে একজন ডাক্তার ডাকুন।"],["Take this medicine.","এই ওষুধটি খান।"],["Get well soon.","তাড়াতাড়ি সুস্থ হয়ে উঠুন।"]],
    drills: [["He ___ a fever.","has","have","is","are"],["ওষুধ খাওয়া বোঝাতে কোনটি সঠিক?","take medicine","eat to medicine","drink medicine tablet","do medicine"]]
  },
  {
    title: "অনুভূতি ও বর্ণনা", icon: "😊", goal: "মনের ভাব ও গুণ প্রকাশ করা",
    tip: {
      title: "am / is / are + গুণ",
      body: "গুণ বা অনুভূতি বলতে I am, he/she/it is, we/you/they are ব্যবহার হয়।",
      examples: [["I am happy.", "আমি খুশি।"], ["They are tired.", "তারা ক্লান্ত।"]]
    },
    words: [["Happy","খুশি","হ্যাপি"],["Sad","দুঃখিত / মন খারাপ","স্যাড"],["Angry","রাগান্বিত","অ্যাংরি"],["Tired","ক্লান্ত","টায়ার্ড"],["Beautiful","সুন্দর","বিউটিফুল"],["Big","বড়","বিগ"],["Small","ছোট","স্মল"],["New","নতুন","নিউ"]],
    sentences: [["I am very happy today.","আমি আজ খুব খুশি।"],["Why are you sad?","তোমার মন খারাপ কেন?"],["Don't be angry.","রাগ করো না।"],["This flower is beautiful.","এই ফুলটি সুন্দর।"],["He is tired.","সে ক্লান্ত।"]],
    drills: [["We ___ happy.","are","is","am","be"],["'Big' এর বিপরীত কোনটি?","Small","New","Sad","Tall"]]
  },
  {
    title: "অতীতের কথা", icon: "🕰️", goal: "যা হয়ে গেছে তা বলা (Past tense)",
    tip: {
      title: "ক্রিয়ার অতীত রূপ",
      body: "অনেক ক্রিয়ার শেষে ed যোগ হয় (play → played)। কিছু বদলে যায়: go → went, eat → ate, see → saw। 'did not'-এর পরে মূল ক্রিয়া বসে।",
      examples: [["I went home.", "আমি বাড়ি গিয়েছিলাম।"], ["I did not go.", "আমি যাইনি।"]]
    },
    words: [["Went","গিয়েছিল","ওয়েন্ট"],["Ate","খেয়েছিল","এইট"],["Saw","দেখেছিল","স"],["Came","এসেছিল","কেইম"],["Did","করেছিল","ডিড"],["Played","খেলেছিল","প্লেইড"],["Bought","কিনেছিল","বট"],["Was","ছিল","ওয়াজ"]],
    sentences: [["I went to the market yesterday.","আমি গতকাল বাজারে গিয়েছিলাম।"],["I ate rice.","আমি ভাত খেয়েছিলাম।"],["Did you see the movie?","তুমি কি সিনেমাটি দেখেছিলে?"],["She did not come.","সে আসেনি।"],["It was a good day.","দিনটি ভালো ছিল।"]],
    drills: [["Yesterday I ___ football.","played","play","plays","will play"],["I did not ___ there.","go","went","gone","goes"]]
  },
  {
    title: "ভবিষ্যতের পরিকল্পনা", icon: "🚀", goal: "কী করবেন তা বলা (Future tense)",
    tip: {
      title: "will + মূল ক্রিয়া",
      body: "ভবিষ্যতের কথায় will বসান, তার পরে ক্রিয়ার মূল রূপ। না-বোধক: will not বা won't।",
      examples: [["I will call you.", "আমি তোমাকে ফোন করব।"], ["I won't be late.", "আমার দেরি হবে না।"]]
    },
    words: [["Will","করব / হবে (ভবিষ্যৎ)","উইল"],["Plan","পরিকল্পনা","প্ল্যান"],["Dream","স্বপ্ন","ড্রিম"],["Learn","শেখা","লার্ন"],["Visit","বেড়াতে যাওয়া","ভিজিট"],["Help","সাহায্য করা","হেল্প"],["Call","ফোন করা / ডাকা","কল"],["Soon","শীঘ্রই","সুন"]],
    sentences: [["I will learn English.","আমি ইংরেজি শিখব।"],["Will you help me?","তুমি কি আমাকে সাহায্য করবে?"],["We will visit our village.","আমরা আমাদের গ্রামে বেড়াতে যাব।"],["I will call you soon.","আমি শীঘ্রই তোমাকে ফোন করব।"],["My dream is to be a doctor.","আমার স্বপ্ন ডাক্তার হওয়া।"]],
    drills: [["Tomorrow she ___ come.","will","did","was","has"],["I will ___ you.","help","helped","helping","helps"]]
  },
  {
    title: "বাস্তব কথোপকথন", icon: "🎓", goal: "ফোন, অফিস ও সাক্ষাৎকারে আত্মবিশ্বাসী হওয়া",
    tip: {
      title: "বুঝতে না পারলে",
      body: "কথা বুঝতে না পারলে চুপ থাকবেন না। ভদ্রভাবে আবার বলতে অনুরোধ করুন। এটাই ভাষা শেখার সবচেয়ে ভালো অভ্যাস।",
      examples: [["Could you say that again, please?", "অনুগ্রহ করে আবার বলবেন?"], ["Please speak slowly.", "দয়া করে ধীরে বলুন।"]]
    },
    words: [["Interview","সাক্ষাৎকার","ইন্টারভিউ"],["Office","অফিস","অফিস"],["Job","চাকরি","জব"],["Question","প্রশ্ন","কোয়েশ্চেন"],["Answer","উত্তর","অ্যান্সার"],["Understand","বুঝতে পারা","আন্ডারস্ট্যান্ড"],["Practice","অনুশীলন","প্র্যাকটিস"],["Confident","আত্মবিশ্বাসী","কনফিডেন্ট"]],
    sentences: [["May I come in?","আমি কি ভেতরে আসতে পারি?"],["I do not understand.","আমি বুঝতে পারছি না।"],["Could you speak slowly, please?","দয়া করে একটু ধীরে বলবেন?"],["I am looking for a job.","আমি একটি চাকরি খুঁজছি।"],["I can speak a little English.","আমি অল্প ইংরেজি বলতে পারি।"]],
    drills: [["ঘরে ঢোকার অনুমতি চাইতে কী বলবেন?","May I come in?","I am come in.","You come in?","Go out."],["I can ___ English.","speak","speaks","spoke","speaking"]]
  }
];
