import { BL_RECS_PATH } from "./bl-recs";

export type NovelProfileRelatedLink = {
  href: string;
  label: string;
  description?: string;
};

export type NovelEditorialBlock =
  | { type: "paragraph"; text: string }
  | { type: "h2"; id: string; text: string; tocLabel?: string }
  | { type: "h3"; id: string; text: string; tocLabel?: string }
  | { type: "image"; imageKey: string; caption?: string }
  | {
      type: "image-pair";
      items: { imageKey: string; caption?: string }[];
    };

export type NovelProfile = {
  slug: string;
  title: string;
  /** Optional custom H1 for profiles expanded into full editorial articles. */
  h1Title?: string;
  originalTitle: string;
  alias?: string;
  author: string;
  authorOriginal: string;
  seoTitle: string;
  seoDescription: string;
  genres: string[];
  mood: string;
  summary: string;
  overview: string[];
  readerHighlights: string[];
  /** Optional full editorial article blocks; renders a left-sidebar long-form layout when present. */
  editorialArticle?: NovelEditorialBlock[];
  translationNote: string;
  /** Keep false initially so archive profiles stay noindex and out of sitemap until expanded. */
  indexable?: boolean;
  /** True when this slug has its own standalone static route under app/bl-recs/<slug>/page.tsx. */
  standalone?: boolean;
  /** Optional Sanity editorialImage.key for future cover/banner reuse. */
  imageKey?: string;
  relatedLinks?: NovelProfileRelatedLink[];
};

export const novelProfilePath = (slug: string) => `${BL_RECS_PATH}/${slug}`;

export const novelProfiles: NovelProfile[] = [
  {
    slug: "the-husky-and-his-white-cat-shizun",
    imageKey: "the-husky-and-his-white-cat-shizun",
    title: "The Husky and His White Cat Shizun",
    originalTitle: "二哈和他的白猫师尊",
    alias: "Erha / 2ha",
    author: "Meatbun Doesn't Eat Meat",
    authorOriginal: "肉包不吃肉",
    seoTitle: "The Husky and His White Cat Shizun | Danmei Novel",
    seoDescription:
      "Explore The Husky and His White Cat Shizun, a dark historical danmei novel of reincarnation, redemption, and a master-disciple bond.",
    genres: ["Xianxia", "Dark Historical", "Reincarnation", "Shizun × Disciple", "Redemption"],
    mood: "Epic Angst · Deep Devotion · Slow-Burn Redemption",
    summary:
      "After dying as a despised tyrant, Mo Ran wakes up in his sixteen-year-old body and confronts the painful truth behind his cold, upright master Chu Wanning.",
    overview: [
      "Mo Ran once rose to become Taxian-jun, the cruel emperor of the cultivation world, hating his former master Chu Wanning above all else. When he dies and is unexpectedly reborn into his teenage years at Sisheng Peak, he is given a second chance to live through the events that shaped his tragedy.",
      "What begins with misunderstanding, pride, and bitter resentment slowly unfolds into a sweeping story of hidden sacrifice, buried memories, and hard-won redemption. As Mo Ran discovers what Chu Wanning truly endured for him, the dynamic between master and disciple shifts from hostility to devastating devotion.",
    ],
    readerHighlights: [
      "Complex redemption arc with a flawed protagonist who must confront his own past.",
      "A stoic, fiercely protective shizun whose quiet kindness runs deep beneath a sharp exterior.",
      "Large-scale cultivation worldbuilding blending humor, mystery, and heavy emotional payoffs.",
    ],
    translationNote:
      "Not currently being translated on Cross The Line. Officially licensed in English in print and digital editions.",
    indexable: false,
  },
  {
    slug: "heaven-officials-blessing",
    imageKey: "heaven-officials-blessing",
    title: "Heaven Official's Blessing",
    originalTitle: "天官赐福",
    alias: "TGCF / Tian Guan Ci Fu",
    author: "Mo Xiang Tong Xiu",
    authorOriginal: "墨香铜臭",
    seoTitle: "Heaven Official's Blessing | Danmei Novel Profile",
    seoDescription:
      "Discover Heaven Official's Blessing, a fantasy danmei novel of gods, ghosts, devotion, and Xie Lian's journey across eight hundred years.",
    genres: ["Xianxia", "Chinese Mythology", "Devotion", "Mystery"],
    mood: "Mythic · Tender · Eight Hundred Years of Faith",
    summary:
      "Eight hundred years after falling from grace, the scrap-collecting god Xie Lian ascends to heaven for the third time and crosses paths with Ghost King Hua Cheng.",
    overview: [
      "Once the beloved Crown Prince of Xianle, Xie Lian ascended to godhood at seventeen only to be banished twice and forgotten by the mortal realm. When he ascends a third time as the laughingstock of the heavenly court, he is sent back down to investigate strange cases across the Three Realms.",
      "Along the way, he meets a mysterious young man in red who turns out to be Hua Cheng, the feared Supreme Ghost King—and Xie Lian's most faithful believer. Beneath its supernatural mysteries and palace politics, the novel is a deeply moving meditation on merit, suffering, and choosing compassion.",
    ],
    readerHighlights: [
      "One of danmei's most iconic devotions: eight hundred years of quiet, unwavering loyalty.",
      "Rich worldbuilding rooted in Chinese folk religion, Daoist lore, and celestial bureaucracy.",
      "Balances lighthearted banter and detective-style arcs with heartbreaking historical flashbacks.",
    ],
    translationNote:
      "Not currently being translated on Cross The Line. Officially licensed in English in print and digital editions.",
    indexable: true,
    standalone: true,
    relatedLinks: [
      {
        href: "/lore/heaven-officials-blessing-merit-and-godhood/",
        label: "Lore Guide: Merit, Godhood, and Xie Lian",
        description:
          "Read our cultural analysis of the Chinese beliefs behind Heaven Official's Blessing.",
      },
      {
        href: "/bl-recs/xianxia-danmei-like-tgcf/",
        label: "3 BL Danmei Novels Like Heaven Official's Blessing",
        description:
          "Looking for similar centuries-long devotion and xianxia worlds?",
      },
    ],
  },
  {
    slug: "little-mushroom",
    imageKey: "little-mushroom",
    title: "Little Mushroom",
    originalTitle: "小蘑菇",
    alias: "Xiao Mogu",
    author: "Shisi",
    authorOriginal: "一十四洲",
    seoTitle: "Little Mushroom | Post-Apocalyptic Danmei Novel",
    seoDescription:
      "Discover Little Mushroom, a post-apocalyptic danmei novel about an unlikely bond between an intelligent mushroom and a human judge.",
    genres: ["Sci-Fi", "Post-Apocalyptic", "Non-Human MC", "Survival"],
    mood: "Melancholic · Atmospheric · Quietly Tender",
    summary:
      "In a dying world overrun by mutations, a sentient mushroom named An Zhe enters the human base to recover his lost spore—and encounters Lu Feng, the ruthless Judge tasked with eliminating non-humans.",
    overview: [
      "After Earth's magnetic poles collapse and cosmic radiation mutates nearly all living things, humanity survives inside fortified bases governed by strict survival laws. An Zhe, a small mushroom from the Abyss who gains human form, slips into the Northern Base simply hoping to retrieve the spore a human took from him.",
      "Standing at the gates is Colonel Lu Feng, an Arbiter whose sole duty is to identify and execute infected or mutated beings. Through An Zhe's innocent, quietly observant eyes, the novel explores what it means to be human when survival demands impossible choices.",
    ],
    readerHighlights: [
      "A uniquely gentle, non-human protagonist navigating a bleak and unforgiving sci-fi world.",
      "High-stakes tension between a secret mushroom and the cold judge sworn to detect anomalies.",
      "Compact, tightly plotted story with unforgettable philosophical and emotional resonance.",
    ],
    translationNote:
      "Not currently being translated on Cross The Line. Previously published in an official English edition.",
    indexable: false,
  },
  {
    slug: "grandmaster-of-demonic-cultivation",
    imageKey: "grandmaster-of-demonic-cultivation",
    title: "Grandmaster of Demonic Cultivation",
    h1Title: "Grandmaster of Demonic Cultivation: A Story of Righteousness and Love",
    originalTitle: "魔道祖师",
    alias: "MDZS / Mo Dao Zu Shi",
    author: "Mo Xiang Tong Xiu",
    authorOriginal: "墨香铜臭",
    seoTitle: "Grandmaster of Demonic Cultivation | BL Novel",
    seoDescription:
      "Explore Grandmaster of Demonic Cultivation, a fantasy danmei novel of cultivation, mystery, and the enduring bond between Wei Wuxian and Lan Wangji.",
    genres: ["Xianxia", "Mystery", "Reincarnation", "Cultivation Clans"],
    mood: "Investigative · Bittersweet · Second Chance",
    summary:
      "Revived in another man's body thirteen years after his death, infamous necromancer Wei Wuxian reunites with the upright Lan Wangji to unravel a conspiracy haunting the cultivation world.",
    overview: [
      "Wei Wuxian, the founder of demonic cultivation, was feared and hated by the great sects before meeting a violent end. Thirteen years later, he is summoned back into the body of a mistreated outcast and quickly finds himself entangled with a severed, resentful arm that points toward an old conspiracy.",
      "Alongside Lan Wangji—the austere, disciplined cultivator who once clashed with him in their youth—Wei Wuxian follows a trail of supernatural clues that forces both men to revisit the tragedies of the past and discover the unspoken feelings left behind.",
    ],
    readerHighlights: [
      "Seamless blend of gothic ghost-hunting mystery and sweeping sect politics.",
      "Classic opposites-attract dynamic: irrepressible, clever Wei Wuxian and stoic, devoted Lan Wangji.",
      "A layered non-linear narrative where past and present continually reframe each other.",
    ],
    editorialArticle: [
      {
        type: "paragraph",
        text: "Grandmaster of Demonic Cultivation is a story that is easily misjudged by its title. At first glance, the title may suggest a dark fantasy about forbidden magic, revenge, and supernatural battles. But anyone who actually opens the book will discover that beneath its seemingly dark premise lies a much deeper question: what does it really mean to be righteous? Woven alongside it is a love that transcends life and death—one that was almost entirely overlooked by everyone, yet ultimately proved worthy of its promise.",
      },
      {
        type: "h2",
        id: "the-story",
        text: "The Story: A Return to a World That Condemned Him",
        tocLabel: "The Story",
      },
      {
        type: "paragraph",
        text: "The story begins with the return of a dead man. Wei Wuxian, once the brightest prodigy of the Yunmeng Jiang clan, was cast out by the cultivation sects for practising the Ghost Path. Thirteen years after his death, he returns to the mortal world through a forbidden ritual performed by Mo Xuan Yu, a disgraced member of the Jin clan. When he opens his eyes, the world has been turned upside down; his former companions are either dead or scattered to the winds, while the stigma he bears remains as searing as ever. Mo Xiang Tong Xiu guides readers through a carefree, irrepressible narrator, moving back and forth between the unsolved mysteries of the present and memories of a past life to gradually peel back the truth behind the sects' crackdown.",
      },
      {
        type: "paragraph",
        text: "What truly makes this story impossible to put down are two characters.",
      },
      {
        type: "image-pair",
        items: [
          {
            imageKey: "wei-wuxian-chenqing-peach-blossom-mdzs",
            caption:
              "Wei Wuxian with his flute Chenqing beneath blooming peach blossoms.",
          },
          {
            imageKey: "lan-wangji-playing-guqin-mdzs",
            caption:
              "Lan Wangji (Hanguang-jun) playing his guqin in quiet devotion.",
          },
        ],
      },
      {
        type: "h3",
        id: "wei-wuxian",
        text: "Wei Wuxian: Choosing His Own Path",
        tocLabel: "Wei Wuxian",
      },
      {
        type: "paragraph",
        text: "Wei Wuxian is the sort of character you find it hard not to fall in love with. He is exceptionally gifted, yet he refuses to use his talents merely to play by the rules; he practises the Ghost Path, yet understands better than most orthodox disciples what ought and ought not to be done. He is willing to leave the wide, sunlit road to everyone else and walk his own narrow wooden bridge to the very end—not out of mere rebellion, but as a clear-eyed moral choice. He saved Wen Ning and protected the innocent; every single thing he did was driven by his true convictions, yet every single one of those actions struck a nerve with the orthodox sects. The more he smiles, the more you realise just how much he has had to swallow.",
      },
      {
        type: "image",
        imageKey: "wei-wuxian-playing-flute-moonlight-ink-mdzs",
        caption:
          "Leaving the wide sunlit road behind to walk his own narrow bridge under the moonlight.",
      },
      {
        type: "h3",
        id: "lan-wangji",
        text: "Lan Wangji: The Man Who Made an Exception",
        tocLabel: "Lan Wangji",
      },
      {
        type: "paragraph",
        text: "Lan Wangji, meanwhile, stands on the opposite side. Refined, upright, and taciturn, the world both reveres and fears him, and instinctively keeps its distance. He could have lived his entire life within that flawless set of rules, but Wei Wuxian barged in—no matter how coldly he treated him or how firmly he refused, Wei Wuxian stubbornly refused to leave. Lan Wangji's deepest turning point came after Wei Wuxian's fall. He drank the wine Wei Wuxian had drunk, bore the wounds Wei Wuxian had suffered, and spent thirteen years inquiring of spirits, waiting for someone who might never return. The man who had spent his entire life practising self-restraint and observing propriety did the most daring thing imaginable in the quietest of ways. The bond between them was not simple love at first sight, but a fate in which two people who fundamentally understood one another were pushed apart time and again, only to find their way back to each other.",
      },
      {
        type: "image",
        imageKey: "lan-wangji-bamboo-forest-mdzs",
        caption:
          "A lifetime of self-restraint and rules—and the one exception he chose to make.",
      },
      {
        type: "h2",
        id: "cast-of-characters",
        text: "A Cast of Characters Who Stay With You",
        tocLabel: "Memorable Cast",
      },
      {
        type: "paragraph",
        text: "Yet the brilliance of Grandmaster of Demonic Cultivation extends far beyond its protagonists. Mo Xiang Tong Xiu's masterful portrayal of the ensemble cast is a key reason why this work merits repeated readings. Jiang Cheng's stubbornness is one of the most heart-wrenching threads in the entire book: he never truly hated Wei Wuxian, yet with his senior sister gone and the Jiang clan resting solely on his shoulders, he could not even find the words to offer comfort. Xue Yang's cruelty is infuriating, yet when he clutches that crumpled, blackened piece of candy, you cannot bring yourself to see him as one-dimensional. Jin Guangyao, despite his cunning schemes, ultimately tells Lan Xichen that he never once intended to harm him—a moment that lays bare a lifetime of twisted motives alongside one last shred of sincerity. Not one of these characters is a simple villain or disposable supporting role; each carries their own journey and destiny, lingering in your mind long after you close the book.",
      },
      {
        type: "h2",
        id: "past-and-present",
        text: "A Story Told Through Past and Present",
        tocLabel: "Past & Present",
      },
      {
        type: "paragraph",
        text: "If you're worried that the dual narrative of past and present lives might be too convoluted, there's no need to fret. Mo Xiang Tong Xiu's approach is to first plunge the reader into the mysteries of the present, then use flashbacks to gradually reopen the wounds of the past, layer by layer. When the two storylines converge at crucial moments, all the foreshadowing clicks into place simultaneously—a reading experience that feels remarkably tight and rewarding. Moreover, the story's length is by no means daunting; at just over 600,000 Chinese characters, once you get past the opening chapters, you'll likely find yourself reading far faster than expected.",
      },
      {
        type: "h2",
        id: "worth-reading",
        text: "Why Grandmaster of Demonic Cultivation Is Worth Reading",
        tocLabel: "Why It's Worth Reading",
      },
      {
        type: "paragraph",
        text: "In terms of reach, Grandmaster of Demonic Cultivation has long since ceased to need numbers to prove its worth. It has amassed over 30 billion Jinjiang points and more than 1.7 million favourites; the audio drama on Maoer FM has surpassed hundreds of millions of paid plays; the animated adaptation holds an 8.9 on Douban, while the live-action series The Untamed propelled its two lead actors to massive fame. Yet none of these figures speaks as directly as a single reader's reflection: WangXian's melody drifts far away, yet when the song ends, the people remain. It deserves to be read not merely because it is a phenomenal IP, but because it is a genuinely great story—about one person who, after being rejected by the whole world, still chooses to do the right thing, and another who, after a lifetime of following the rules, finally learns to make an exception for one person. If you haven't read it yet, why not step onto that narrow bridge and take a look?",
      },
    ],
    translationNote:
      "Not currently being translated on Cross The Line. Officially licensed in English in print and digital editions.",
    indexable: true,
  },
  {
    slug: "the-scum-villains-self-saving-system",
    imageKey: "the-scum-villains-self-saving-system",
    title: "The Scum Villain's Self-Saving System",
    originalTitle: "人渣反派自救系统",
    alias: "SVSSS / Scum Villain",
    author: "Mo Xiang Tong Xiu",
    authorOriginal: "墨香铜臭",
    seoTitle: "The Scum Villain's Self-Saving System | BL Novel",
    seoDescription:
      "Discover The Scum Villain's Self-Saving System, a comedic transmigration danmei novel about a reader trapped inside the story of a fantasy novel.",
    genres: ["Transmigration", "System", "Comedy", "Shizun × Disciple"],
    mood: "Satirical · Chaotic Comedy · Unexpected Heart",
    summary:
      "An exasperated web-novel reader transmigrates into the villainous shizun of a stallion fantasy novel and must survive the wrath of his future demon-lord disciple Luo Binghe.",
    overview: [
      "After furiously ranting about a bloated stallion web novel, Shen Yuan wakes up inside the body of Shen Qingqiu—the petty, cruel master destined to be tortured to death by his abused disciple Luo Binghe. Bound by an unforgiving System that penalizes out-of-character behavior, he scrambles to rewrite his fate.",
      "What starts as a sharp parody of web-novel tropes gradually turns into a surprisingly tender, messy romance as Shen Qingqiu's efforts to be a decent teacher spark an obsessive, earnest devotion from Luo Binghe that neither of them knows how to handle.",
    ],
    readerHighlights: [
      "Hilarious, self-aware narration poking fun at classic xianxia and stallion-novel clichés.",
      "Comedic misunderstandings layered over genuine emotional vulnerability and loyalty.",
      "Fast-paced plot with memorable side characters and dramatic twists.",
    ],
    translationNote:
      "Not currently being translated on Cross The Line. Officially licensed in English in print and digital editions.",
    indexable: false,
  },
  {
    slug: "thousand-autumns",
    imageKey: "thousand-autumns",
    title: "Thousand Autumns",
    originalTitle: "千秋",
    alias: "Qian Qiu",
    author: "Meng Xi Shi",
    authorOriginal: "梦溪石",
    seoTitle: "Thousand Autumns | Historical Wuxia Danmei",
    seoDescription:
      "Explore Thousand Autumns, a historical wuxia danmei novel of martial arts, rival ideals, political intrigue, and Shen Qiao and Yan Wushi.",
    genres: ["Wuxia", "Martial Arts", "Politics", "Slow-Burn"],
    mood: "Philosophical · Crisp Wuxia · Morally Gray Tension",
    summary:
      "Betrayed and left blind and broken, upright Daoist sect leader Shen Qiao is picked up by Yan Wushi, a ruthless demonic sect master who wants to test whether goodness can survive the world.",
    overview: [
      "Set against the turbulent Northern and Southern Dynasties, Thousand Autumns follows Shen Qiao, the gentle yet resolute leader of Mount Xuandu. After being betrayed by his own sect and cast off a cliff, he loses his martial arts and sight—only to be rescued by Yan Wushi, a powerful, capricious demonic master.",
      "Amused by Shen Qiao's unshakable moral compass, Yan Wushi sets out to break his faith in humanity. Instead, as Shen Qiao rebuilds his strength amidst martial-arts rivalries and imperial intrigue, it is Yan Wushi who finds himself unexpectedly drawn to the man he could never corrupt.",
    ],
    readerHighlights: [
      "Classic, grounded wuxia action woven into rich historical and political conflict.",
      "Unforgettable clash of worldviews between a genuinely kind protagonist and a shameless, dangerous gong.",
      "Gradual, earned slow-burn respect that develops without sacrificing either character's core identity.",
    ],
    translationNote:
      "Not currently being translated on Cross The Line. Officially licensed in English in print and digital editions.",
    indexable: false,
  },
  {
    slug: "peerless",
    imageKey: "peerless",
    title: "Peerless",
    originalTitle: "无双",
    alias: "Wushuang",
    author: "Meng Xi Shi",
    authorOriginal: "梦溪石",
    seoTitle: "Peerless | Historical Mystery Danmei Novel",
    seoDescription:
      "Discover Peerless, a historical wuxia mystery danmei novel featuring rival investigators, political intrigue, and a battle of wits.",
    genres: ["Wuxia", "Mystery", "Rivals to Lovers", "Investigation"],
    mood: "Witty · Sharp Banter · Tang/Sui Court Intrigue",
    summary:
      "Two brilliant, fiercely competitive imperial investigators—arrogant Feng Xiao and sickly, scheming Cui Buqu—are forced to team up on a dangerous case that shakes the empire.",
    overview: [
      "Set in the same historical wuxia universe as Thousand Autumns during the Sui Dynasty, Peerless centers on two rival bureaus serving the throne. Feng Xiao is the vain, formidable commander of the Jiejian Bureau; Cui Buqu is the frail, razor-sharp head of the Zuoyue Bureau.",
      "When a high-profile foreign envoy is murdered on imperial soil, the two rivals are pushed into an uneasy alliance. As they trade barbs, outwit assassins, and untangle layered conspiracies, their mutual exasperation evolves into sharp-tongued partnership and deep trust.",
    ],
    readerHighlights: [
      "Top-tier rivals-to-lovers banter between two equally clever, proud protagonists.",
      "Engaging detective-style mystery arcs rooted in imperial politics and martial arts.",
      "A physically fragile yet intellectually formidable shou who never takes a back seat.",
    ],
    translationNote:
      "Not currently being translated on Cross The Line. Officially licensed in English in print and digital editions.",
    indexable: false,
  },
  {
    slug: "remnants-of-filth",
    imageKey: "remnants-of-filth",
    title: "Remnants of Filth",
    originalTitle: "余污",
    alias: "Yuwu",
    author: "Meatbun Doesn't Eat Meat",
    authorOriginal: "肉包不吃肉",
    seoTitle: "Remnants of Filth | Historical Danmei Novel",
    seoDescription:
      "Explore Remnants of Filth, a historical danmei novel of war, betrayal, painful misunderstandings, and a complicated relationship between former allies.",
    genres: ["Xianxia", "Military", "Angst", "Second Chance"],
    mood: "Tragic · Military Intrigue · Fierce Devotion",
    summary:
      "When disgraced traitor Gu Mang is returned to his homeland broken and stripped of his memories, General Mo Xi—his former lover—must confront the secrets behind his betrayal.",
    overview: [
      "General Gu Mang was once a celebrated hero of Chonghua before defecting to the enemy nation of Liao, becoming the most hated traitor in the realm. Years later, as part of a peace treaty, he is sent back to Chonghua shattered in body and mind, no longer remembering the war or the people he left behind.",
      "The man assigned to oversee him is Mo Xi, a stoic nobleman and military commander who was once Gu Mang's closest companion and secret lover. Torn between fury, duty, and lingering affection, Mo Xi begins uncovering the painful truth behind Gu Mang's defection.",
    ],
    readerHighlights: [
      "Intense emotional angst built around betrayal, loyalty, and uncovering buried sacrifices.",
      "Military xianxia setting with class divides, court conspiracies, and battlefield camaraderie.",
      "Deeply devoted lovers fighting to reclaim truth and dignity against a ruthless system.",
    ],
    translationNote:
      "Not currently being translated on Cross The Line. Officially licensed in English in print and digital editions.",
    indexable: false,
  },
  {
    slug: "the-disabled-tyrants-beloved-pet-fish",
    imageKey: "the-disabled-tyrants-beloved-pet-fish",
    title: "The Disabled Tyrant's Beloved Pet Fish",
    originalTitle: "残疾暴君的掌心鱼宠",
    alias: "Pet Fish",
    author: "Xue Shan Fei Hu",
    authorOriginal: "雪山肥狐",
    seoTitle: "The Disabled Tyrant's Beloved Pet Fish | Danmei",
    seoDescription:
      "Discover The Disabled Tyrant's Beloved Pet Fish, a humorous transmigration danmei novel where a modern man wakes up as a prince's pet fish.",
    genres: ["Transmigration", "Comedy", "Fluffy", "Historical Court"],
    mood: "Lighthearted · Sweet Comedy · Cozy Court Romance",
    summary:
      "Transmigrated into a historical novel as a tiny carp kept by a mute, feared prince, Li Yu must win over the future tyrant—and eventually earn back a human body.",
    overview: [
      "Li Yu wakes up inside a palace novel not as a nobleman or a hero, but as a decorative carp swimming in the pond of Prince Jing, a mute royal who is written as the story's eventual ruthless tyrant. Armed with a quirky system and a very expressive fish tail, Li Yu sets out to keep the prince safe and healthy.",
      "Prince Jing, isolated in a scheming court, grows deeply attached to the unusually clever little fish who seems to understand his every word. Packed with sweet domestic moments, court comedy, and low-stress charm, the story is a favorite for readers seeking pure comfort.",
    ],
    readerHighlights: [
      "Charming, low-angst transmigration comedy with an adorable fish-to-human premise.",
      "Warm, mutually supportive romance between a doting prince and a cheerful protagonist.",
      "Ideal comfort read when you want historical palace flair without heavy tragedy.",
    ],
    translationNote:
      "Not currently being translated on Cross The Line. Officially licensed in English in print and digital editions.",
    indexable: false,
  },
  {
    slug: "the-wife-comes-first",
    imageKey: "the-wife-comes-first",
    title: "The Wife Comes First",
    originalTitle: "妻为上",
    alias: "Wife Is First / Qi Wei Shang",
    author: "Lu Ye Qian He",
    authorOriginal: "绿野千鹤",
    seoTitle: "The Wife Comes First | Historical Romance Danmei",
    seoDescription:
      "Explore The Wife Comes First, a historical danmei romance about second chances, marriage, and rebuilding a relationship after regret.",
    genres: ["Historical", "Rebirth", "Arranged Marriage", "Redemption"],
    mood: "Warm · Devoted · Historical Domestic & Court",
    summary:
      "Reborn after realizing only his neglected male wife stood by him until death, Prince Jing Shao vows to cherish, protect, and put Mu Hanzhang first in his second life.",
    overview: [
      "In his previous life, Prince Jing Shao resented the imperial decree that married him to Mu Hanzhang, a calm and brilliant scholar from a noble family. Only after losing his power and facing death did Jing Shao realize that the quiet spouse he had ignored was the sole person who stayed loyal to the very end.",
      "Waking up back on their wedding night, Jing Shao is determined to rewrite everything. This time, he learns to truly know his clever, composed wife—partnering with him to navigate court factions, protect their household, and build a deeply affectionate marriage.",
    ],
    readerHighlights: [
      "Satisfying rebirth redemption where the gong genuinely changes from day one.",
      "Balanced partnership between a fierce warrior prince and a calm, strategic scholar.",
      "Rich blend of cozy domestic affection and steady historical court politics.",
    ],
    translationNote:
      "A version of this story is also catalogued in our Novel Library under 'Wife are paramount'. You can check our library or reach out if you're looking for specific chapters.",
    indexable: false,
    relatedLinks: [
      {
        href: "/novels/wife_are_paramount/",
        label: "View in Novel Library: Wife are paramount",
        description:
          "Browse the chapters currently hosted in the Cross The Line library.",
      },
    ],
  },
  {
    slug: "mist",
    imageKey: "mist",
    title: "Mist",
    originalTitle: "迷雾[无限]",
    alias: "Mist [Unlimited]",
    author: "Wei Feng Ji Xu",
    authorOriginal: "微风几许",
    seoTitle: "Mist | Sci-Fi Danmei Novel Profile",
    seoDescription:
      "Discover Mist, a sci-fi danmei novel of time travel, parallel timelines, and a mission that challenges memory, fate, and love.",
    genres: ["Sci-Fi", "Unlimited Flow", "Time Travel", "Mystery"],
    mood: "Mind-Bending · Clever · High-Concept Sci-Fi",
    summary:
      "Ji Yushi, a gifted observer with hyperthymesia, joins an elite time-traveling squad led by the stern Song Qinglan as they navigate lethal parallel timelines and space-time anomalies.",
    overview: [
      "In a future where humanity deploys specialized squads to traverse unstable time-space rifts, Ji Yushi possesses an extraordinary memory that lets him recall every single detail he sees—a gift that makes him invaluable in deadly missions, yet leaves him emotionally detached from the world.",
      "Assigned to the Seventh Squad under Captain Song Qinglan, who initially distrusts him, Ji Yushi faces mind-bending temporal paradoxes, closed-loop puzzles, and survival trials. As the squad relies on each other to survive impossible anomalies, friction turns into fierce trust and quiet longing.",
    ],
    readerHighlights: [
      "Cleverly constructed sci-fi time-loop and spatial-paradox arcs that reward close reading.",
      "Strong ensemble team dynamic alongside a sharp, mutually respectful main pairing.",
      "A standout modern unlimited-flow danmei with crisp pacing and memorable plot twists.",
    ],
    translationNote:
      "Not currently being translated on Cross The Line. Let us know if you're interested in English coverage or want help tracking down an edition.",
    indexable: false,
  },
  {
    slug: "panguan",
    imageKey: "panguan",
    title: "Panguan",
    originalTitle: "判官",
    alias: "The Judge",
    author: "Mu Su Li",
    authorOriginal: "木苏里",
    seoTitle: "Panguan | Supernatural Mystery Danmei",
    seoDescription:
      "Explore Panguan, a supernatural danmei mystery about exorcists, forgotten memories, and connections that cross the boundaries of life and death.",
    genres: ["Urban Fantasy", "Supernatural", "Mystery", "Master × Disciple"],
    mood: "Atmospheric · Haunting · Poetic Supernatural",
    summary:
      "Wen Shi, a supernatural exorcist ('Panguan') who resolves lingering grudges across the boundary of life and death, crosses paths with Xie Wen—a mysterious figure tied to his forgotten memories.",
    overview: [
      "In a hidden world alongside modern cities, Panguan (Judges) enter haunted cages formed by the obsessions of the dead, untangling unfinished regrets so spirits can rest. Wen Shi is a quiet, enigmatic Panguan carrying heavy spiritual burdens and fragments of a past he can no longer recall.",
      "When a series of eerie supernatural cases brings him face to face with Xie Wen, an aloof yet quietly protective presence from an ancient lineage, each haunted cage peels back another layer of the history binding them together.",
    ],
    readerHighlights: [
      "Evocative, haunting supernatural arcs filled with human grief, memory, and compassion.",
      "Mu Su Li's signature elegant prose and dry, understated humor.",
      "Deeply layered master-disciple history that unfolds with emotional precision.",
    ],
    translationNote:
      "Not currently being translated on Cross The Line. Let us know if you'd like to see more coverage or need help finding an English version.",
    indexable: false,
  },
  {
    slug: "nan-chan",
    imageKey: "nan-chan",
    title: "Nan Chan",
    originalTitle: "南禅",
    alias: "Southern Zen",
    author: "Tang Jiuqing",
    authorOriginal: "唐酒卿",
    seoTitle: "Nan Chan | Xianxia Danmei Novel Profile",
    seoDescription:
      "Discover Nan Chan, a xianxia danmei novel of reincarnation, spiritual cultivation, and a bond shaped by memory and fate.",
    genres: ["Xianxia", "Reincarnation", "Mythology", "Buddhist Themes", "Devotion"],
    mood: "Lyrical · Sensual · Mythic Tragedy & Grace",
    summary:
      "Jing Lin, a cold, fallen immortal shaped by spiritual cultivation and a cursed past, rescues a fierce carp demon named Cang Ji—beginning a journey through reincarnation and eight mortal tribulations.",
    overview: [
      "Once a revered divine official, Jing Lin now lives in quiet exile, burdened by an old sin and an unyielding temperament. When a wild, blood-soaked brocade carp demon named Cang Ji enters his life, their uneasy companionship sets them on a path through eight poignant trials of mortal greed, grief, and obsession.",
      "Steeped in Buddhist motifs and lush imagery, Nan Chan weaves episodic supernatural mysteries into a sweeping love story about memory, penance, and choosing to stay beside someone through every storm.",
    ],
    readerHighlights: [
      "Lush, poetic writing that blends mythic grandeur with intimate emotional intensity.",
      "Memorable dynamic between a fierce, untamed demon gong and a cool, razor-sharp immortal shou.",
      "Structurally cohesive arcs inspired by the Eight Sufferings of Buddhist tradition.",
    ],
    translationNote:
      "Not currently being translated on Cross The Line. Officially licensed in English in print editions.",
    indexable: false,
  },
  {
    slug: "copper-coins",
    imageKey: "copper-coins",
    title: "Copper Coins",
    originalTitle: "铜钱龛世",
    alias: "Tong Qian Kan Shi",
    author: "Mu Su Li",
    authorOriginal: "木苏里",
    seoTitle: "Copper Coins | Xianxia Danmei Novel Profile",
    seoDescription:
      "Explore Copper Coins, a xianxia danmei novel of dragons, cultivation, mystery, and an unexpected connection between two very different characters.",
    genres: ["Xianxia", "Historical Fantasy", "Supernatural", "Mystery"],
    mood: "Witty · Cozy Supernatural · Playful Tension",
    summary:
      "An amnesiac monk named Xuan Min and a proud, sealed dragon named Xue Xian bicker their way across ancient towns while solving eerie supernatural mysteries and recovering what they lost.",
    overview: [
      "Xue Xian was once a mighty true dragon before losing his bones and being trapped in a paralyzed mortal body. Xuan Min is a calm, sharp-tongued monk who remembers nothing of his own past and travels the land exorcising restless spirits.",
      "Thrown together by fate and a mysterious copper coin, the two form an unlikely partnership—accompanied by a delightful cast of quirky companions—as they investigate supernatural cases and gradually uncover the ancient link between dragon and monk.",
    ],
    readerHighlights: [
      "Sparkling banter between a proud, hot-tempered dragon and a deadpan, unbothered monk.",
      "Atmospheric folklore mysteries balanced by genuine warmth and found-family humor.",
      "A brisk, accessible entry point into Mu Su Li's historical fantasy catalog.",
    ],
    translationNote:
      "Not currently being translated on Cross The Line. Let us know if you're looking for an English version or would like to express interest.",
    indexable: false,
  },
  {
    slug: "qiang-jin-jiu",
    imageKey: "qiang-jin-jiu",
    title: "Qiang Jin Jiu",
    originalTitle: "将进酒",
    alias: "QJJ / Ballad of Sword and Wine",
    author: "Tang Jiuqing",
    authorOriginal: "唐酒卿",
    seoTitle: "Qiang Jin Jiu | Historical Political Danmei",
    seoDescription:
      "Discover Qiang Jin Jiu, a historical danmei novel of political intrigue, power struggles, warfare, and a fierce relationship between two rivals.",
    genres: ["Historical", "Court Politics", "Enemies to Lovers", "Power Couple"],
    mood: "Intense · High-Stakes Politics · Fierce Chemistry",
    summary:
      "Disgraced nobleman Shen Zechuan and proud military heir Xiao Chiye begin as bitter rivals amid court power struggles and warfare before forging an unstoppable alliance.",
    overview: [
      "After his father's disastrous defeat costs six prefectures, Shen Zechuan is dragged to the imperial capital in chains, despised by everyone—especially Xiao Chiye, the fierce second son of the Libei military clan, who kicks him nearly to death on sight.",
      "Yet Shen Zechuan refuses to break. Clever, resilient, and ruthlessly observant, he claws his way out of the mire and matches wits with Xiao Chiye at every turn. What begins in blood and mutual suspicion ignites into one of danmei's most celebrated power-couple romances set against a masterfully plotted political epic.",
    ],
    readerHighlights: [
      "Intricate, rewarding court politics, military strategy, and economic worldbuilding.",
      "Electric enemies-to-lovers chemistry between two fiercely ambitious equals.",
      "Rich cast of complex allies and rivals who make the entire empire feel alive.",
    ],
    translationNote:
      "Not currently being translated on Cross The Line. Officially licensed in English as 'Ballad of Sword and Wine'.",
    indexable: false,
  },
];

export function getNovelProfileBySlug(slug: string): NovelProfile | undefined {
  return novelProfiles.find((p) => p.slug === slug);
}
