
export type Review = {
  name: string;
  role: { en: string; ar: string };
  text: { en: string; ar: string };
  /** From 1 to 5 */
  rating: number;
};

export const REVIEWS: Review[] = [
  {
    name: "Sam A",
    role: {
      en: "",
      ar: "",
    },
    text: {
      en: "I was simply amazed by the quality and calibre of the service. Our driver Shabir maintained excellent and ongoing communication with us from when we departed to when we arrived. The vehicle was extremely clean and modern. We were offered complimentary water. Our baggage was handled professionally for us (we had a lot as we were travelling with a baby). Also we arrived late to our hotel in Souq Waqif but Shabir made sure the hotel came to us to collect our baggage before leaving us. Our driver Shabir was amazing and as elegant, professional and customer focused as they come.",
      ar: "لقد أذهلتني جودة الخدمة ومستواها ببساطة. حافظ سائقنا شبير على تواصل ممتاز ومستمر معنا منذ انطلاقنا وحتى وصولنا. كانت السيارة نظيفة جداً وحديثة. قُدّمت لنا مياه مجانية. تعامل معنا بحقائبنا باحترافية (كان لدينا الكثير منها لأننا نسافر مع طفل رضيع). كما وصلنا متأخرين إلى فندقنا في سوق واقف، لكن شبير حرص على أن يأتي الفندق إلينا لاستلام حقائبنا قبل أن يغادرنا. كان سائقنا شبير رائعاً، وبقدر ما يمكن أن يكون السائق أنيقاً ومحترفاً ومهتماً بالعميل.",
    },
    rating: 5,
  },
  {
    name: "Sam Abanda",
    role: {
      en: "",
      ar: "",
    },
    text: {
      en: "We had a wonderful experience with Mustafa, who drove us from Doha to Riyadh, stayed with us throughout our time there, and then brought us safely back to Doha. It's a long road trip, but he made the whole journey comfortable and stress-free. He was always polite, patient and respectful, and he drove very carefully the entire way. We never once felt rushed or worried on the road. During our stay in Riyadh he was always on time and ready whenever we needed him, which made everything so much easier for us. Honestly, he went above and beyond to take care of us. If you need a reliable, kind and trustworthy driver, especially for a long trip, I highly recommend Mustafa. Thank you for everything!",
      ar: "كانت لدينا تجربة رائعة مع مصطفى، الذي قادنا من الدوحة إلى الرياض، وبقي معنا طوال مدة وجودنا هناك، ثم أعادنا بأمان إلى الدوحة. إنها رحلة برية طويلة، لكنه جعل الرحلة كلها مريحة وخالية من التوتر. كان دائماً مهذباً وصبوراً ومحترماً، وقاد بحذر شديد طوال الطريق. لم نشعر يوماً بأننا مستعجلون أو قلقون على الطريق. وخلال إقامتنا في الرياض كان دائماً في الموعد وجاهزاً كلما احتجنا إليه، مما جعل كل شيء أسهل بكثير بالنسبة لنا. بصراحة، لقد بذل أكثر مما هو مطلوب للاعتناء بنا. إذا كنت تحتاج إلى سائق موثوق ولطيف وجدير بالثقة، خاصة لرحلة طويلة، فأنا أنصح بمصطفى بشدة. شكراً على كل شيء!",
    },
    rating: 5,
  },
  {
    name: "Farah K",
    role: {
      en: "",
      ar: "",
    },
    text: {
      en: "We had a fantastic experience with Doha Cabs Limousine! Shabir, our driver, was excellent — professional, friendly, punctual and incredibly helpful. He had a baby seat ready for our five-month-old, which was much appreciated and made things a lot safer. Communication with both Shabir and the company was fantastic throughout. We used them for our whole week in Doha. Highly recommend their service!",
      ar: "كانت لدينا تجربة رائعة مع Doha Cabs Limousine! كان سائقنا شبير ممتازاً، محترفاً وودوداً ودقيقاً في مواعيده ومفيداً للغاية. جهّز مقعداً للطفل لابننا ذي الخمسة أشهر، وهو ما قدّرناه كثيراً وجعل الرحلة أكثر أماناً. كان التواصل مع شبير ومع الشركة رائعاً طوال الوقت. استخدمنا خدماتهم طوال أسبوعنا في الدوحة. نوصي بخدمتهم بشدة!",
    },
    rating: 5,
  },
  {
    name: "Abdul Wakil",
    role: {
      en: "",
      ar: "",
    },
    text: {
      en: "Excellent airport pickup service with Doha Cabs! Najah CK was very professional, friendly, and punctual. He knows almost every place in Qatar and is very helpful in guiding visitors to explore different places. His communication skills were excellent, and he made the journey very comfortable and enjoyable. Highly recommended! Thank you, Najah CK, for the wonderful service.",
      ar: "خدمة ممتازة للاستقبال من المطار مع Doha Cabs! كان Najah CK محترفاً جداً وودوداً ودقيقاً في مواعيده. يعرف تقريباً كل مكان في قطر، ويساعد الزوار كثيراً في التعرف على الأماكن المختلفة. كانت مهارات التواصل لديه ممتازة، وجعل الرحلة مريحة وممتعة جداً. أنصح بها بشدة! شكراً لك يا Najah CK على الخدمة الرائعة.",
    },
    rating: 5,
  },
  {
    name: "Ryan Broschard",
    role: {
      en: "",
      ar: "",
    },
    text: {
      en: "I had a great experience with Mustafa from Doha Cabs. My flight was delayed by about 30 minutes, but he patiently waited for me and kept excellent communication throughout the entire process. He was incredibly friendly, helped me with all of my bags, and made everything from pickup to drop-off easy and comfortable. After a long flight, having someone so professional, welcoming, and reliable makes a huge difference. I would absolutely recommend Mustafa and would be happy to ride with him again!",
      ar: "كانت لدي تجربة رائعة مع مصطفى من Doha Cabs. تأخرت رحلتي نحو 30 دقيقة، لكنه انتظرني بصبر وحافظ على تواصل ممتاز طوال العملية. كان ودوداً بشكل لا يصدق، وساعدني في جميع حقائبي، وجعل كل شيء من الاستلام حتى التوصيل سهلاً ومريحاً. بعد رحلة طويلة، فإن وجود شخص محترف ومرحّب وموثوق يصنع فرقاً كبيراً. أوصي بمصطفى بالتأكيد وسأكون سعيداً بالسفر معه مرة أخرى!",
    },
    rating: 5,
  },
  {
    name: "Stevan Brankovic",
    role: {
      en: "",
      ar: "",
    },
    text: {
      en: "Great pick up service. Easy and efficient. Rashid our driver met us at arrivals and got our bags to the car. Communication was great, our flight had been delayed for 30-60 minutes and Rashid was on the phone and helping with any questions we had making our way through immigration. Car was clean and a comfortable drive. Great service and would book again.",
      ar: "خدمة استقبال رائعة. سهلة وفعّالة. قابلنا سائقنا رشيد في صالة الوصول وأوصل حقائبنا إلى السيارة. كان التواصل رائعاً؛ فقد تأخرت رحلتنا من 30 إلى 60 دقيقة، وكان رشيد على الهاتف ويساعدنا في أي أسئلة لدينا أثناء مرورنا عبر إجراءات الهجرة. كانت السيارة نظيفة والرحلة مريحة. خدمة رائعة وسأحجز مرة أخرى.",
    },
    rating: 5,
  },
  {
    name: "Aleksandra Markovska",
    role: {
      en: "",
      ar: "",
    },
    text: {
      en: "Rashid our driver was outstanding. Rashid our driver was exceptionally patient, he waited over an hour as our flight was delayed over an hour and we had to go through manual customs . He was accommodating, he helped with our excessive luggage, provided us with water and gum with a smooth drive to our hotel which was an hour out of Doha airport. Thank you for your great service.",
      ar: "كان سائقنا رشيد رائعاً. كان صبوراً بشكل استثنائي، فقد انتظر أكثر من ساعة لأن رحلتنا تأخرت أكثر من ساعة واضطررنا لإجراء التخليص الجمركي اليدوي. كان متعاوناً، وساعدنا في حقائبنا الكثيرة، وقدّم لنا الماء والعلكة، وقاد بسلاسة إلى فندقنا الذي يبعد ساعة عن مطار الدوحة. شكراً لكم على خدمتكم الرائعة.",
    },
    rating: 5,
  },
  {
    name: "Ozan Raimondo Perri",
    role: {
      en: "",
      ar: "",
    },
    text: {
      en: "I had a great experience with Doha Cabs Limousine, especially thanks to Shabir. He picked me up from the airport yesterday and drove me safely and comfortably to my hotel. He was very professional, friendly, punctual, and helpful throughout the journey. The car was clean and comfortable, and the service was excellent. Highly recommended! Thank you, Shabir, for the great service!",
      ar: "كانت لدي تجربة رائعة مع Doha Cabs Limousine، وخاصة بفضل شبير. استقبلني من المطار أمس وأوصلني بأمان وراحة إلى فندقي. كان محترفاً جداً وودوداً ودقيقاً في مواعيده ومفيداً طوال الرحلة. كانت السيارة نظيفة ومريحة، وكانت الخدمة ممتازة. أنصح بها بشدة! شكراً لك يا شبير على الخدمة الرائعة!",
    },
    rating: 5,
  },
];
