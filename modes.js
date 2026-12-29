/* FitMasti player modes: Kid (as written in the pages) or Grown-up.
   The games are the same in both. Only the wording, the coach voice and the look change.
   ALL the Grown-up wording lives in this file, for English and Hinglish together:
   LINES: 'Kid line': ['Grown-up line, or '' to keep the English as it is', 'Hinglish on screen', 'same line in Hindi script, for a Hindi voice']
   PAGE: the same for blocks of page HTML (shown only).   GAME: the body-area tag on each card and a form cue for each timed game.
   Grown-up Hinglish says "aap", Kid Hinglish says "tum".
   Keys ignore capitals and a final . ! or … */
(()=>{
const GAME={
 bunny:{tag:'Legs & Cardio',cue:'Land softly'}, rope:{tag:'Legs & Cardio',cue:'Stay light on your feet'}, race:{tag:'Legs & Cardio'},
 rocket:{tag:'Legs & Glutes',cue:'Keep your chest up'}, puddle:{tag:'Legs & Balance',cue:'Bend your knees as you land'}, gates:{tag:'Full Body'},
 bubbles:{tag:'Arms & Shoulders',cue:'Reach with both arms'}, ninja:{tag:'Full Body & Reflexes',cue:'Stay light on your feet'}, wash:{tag:'Arms & Shoulders',cue:'Use your whole arm'},
 kite:{tag:'Arms & Shoulders',cue:'Relax your shoulders'}, garden:{tag:'Neck',cue:'Slow and easy'}, posep:{tag:'Full Body & Balance',cue:'Stand tall'},
 rps:{tag:'Hands & Fingers'}, says:{tag:'Full Body & Focus'}, dance:{tag:'Full Body & Cardio'},
 coachWarm:{tag:'Full Body Warm-up'}, coachPower:{tag:'Full Body & Cardio'}, coachDesk:{tag:'Neck & Shoulders'}
};
const LINES={
/* body-area tags and form cues */
'Legs & Cardio':['','Pair aur Cardio'],'Legs & Glutes':['','Pair aur Hips'],'Legs & Balance':['','Pair aur Balance'],'Full Body':['','Poori Body'],'Arms & Shoulders':['','Haath aur Kandhe'],
'Full Body & Reflexes':['','Poori Body aur Reflexes'],'Neck':['','Gardan'],'Full Body & Balance':['','Poori Body aur Balance'],'Hands & Fingers':['','Haath aur Ungliyan'],'Full Body & Focus':['','Poori Body aur Focus'],
'Full Body & Cardio':['','Poori Body aur Cardio'],'Full Body Warm-up':['','Poori Body ka Warm-up'],'Neck & Shoulders':['','Gardan aur Kandhe'],
'Land softly':['','Aaram se utariye','आराम से उतरिए'],'Stay light on your feet':['','Pair halke rakhiye','पैर हल्के रखिए'],'Keep your chest up':['','Seena upar rakhiye','सीना ऊपर रखिए'],
'Bend your knees as you land':['','Utarte waqt ghutne modiye','उतरते वक़्त घुटने मोड़िए'],'Reach with both arms':['','Dono haath badhaiye','दोनों हाथ बढ़ाइए'],'Use your whole arm':['','Poora haath chalaiye','पूरा हाथ चलाइए'],
'Relax your shoulders':['','Kandhe dheele rakhiye','कंधे ढीले रखिए'],'Slow and easy':['','Dheere aur aaram se','धीरे और आराम से'],
/* cards */
'Jump to bounce the bunny':['Steady jumps for 45 seconds','45 second tak lagataar jumps'],'Skip the swinging rope':['Jump rope, no rope needed','Rassi kood, bina rassi ke'],
'Run fast, win the race':['Three short sprints on the spot','Ek hi jagah par 3 chhoti sprints'],'Squat to fuel the rocket':['One minute of counted squats','1 minute squats, ginti ke saath'],
'Hop side to side':['Side-to-side hops','Left-right hops'],'Make the shape in time':['Match each shape in time','Time par har shape banaiye'],
'Pop pop pop':['Reach and tap in every direction','Har taraf haath badhaiye'],'Hit the glowing spots':['Quick reactions, head to toe','Sir se pair tak quick reaction'],
'Wipe the window clean':['Big arm sweeps, top to bottom','Upar se neeche, bade arm sweeps'],'Hands up, kite up':['Raise and lower your arms','Haath upar, haath neeche'],
'Tilt your head to water':['Slow neck tilts, side to side','Gardan dheere se left aur right'],'Copy the cartoon poses':['Hold each pose before time runs out','Time rehte har pose banaiye'],
'Fist, open hand or two fingers':['A quick hand break, first to 3','Haathon ka break, pehle 3 jeetiye'],'Only move when Kiwi says':['Listen first, then move','Pehle suniye, phir move kijiye'],
'Copy Coach Kiwi, 5 easy moves':['Five easy moves to loosen up','Body kholne ke 5 easy moves'],'Jacks, rope jumps and a star':['Jacks, squats and rope jumps','Jacks, squats aur rassi kood'],
'Sit and stretch with Coach':['Seated stretches for a desk break','Desk break ke liye baith kar stretch'],'Dance with Coach Kiwi in neon lights':['Follow the coach, on the beat','Beat par coach ke saath dance'],
/* what to do, spoken before each game */
'Jump! The bunny on your head bounces with you':['Jump at a steady pace. The bunny shows how high you go','Ek pace mein jump kijiye. Bunny dikhayega aap kitna upar gaye','एक पेस में जंप कीजिए। बनी दिखाएगा आप कितना ऊपर गए'],
'The rope swings round. Jump each time it gets to your feet':['Jump each time the rope reaches your feet. Small jumps are enough','Rassi pairon tak aaye toh jump kijiye. Chhote jumps kaafi hain','रस्सी पैरों तक आए तो जंप कीजिए। छोटे जंप्स काफ़ी हैं'],
'Run on the spot. Beat each friend to the flag':['Run on the spot. Three short sprints, with a rest in between','Apni jagah par daudiye. 3 chhoti sprints, beech mein aaram','अपनी जगह पर दौड़िए। तीन छोटी स्प्रिंट्स, बीच में आराम'],
'Squat down low, then stand up. Fill the rocket':['Feet shoulder-width apart. Squat down, then stand tall. Six squats make a set','Pair kandhon jitne khule rakhiye. Neeche jaiye, phir seedhe khade ho jaiye. 6 squats ka ek set','पैर कंधों जितने खुले रखिए। नीचे जाइए, फिर सीधे खड़े हो जाइए। छह स्क्वॉट्स का एक सेट'],
'Move to the glowing lily pad, then jump on it':['Step across to the glowing pad, then jump on it','Chamakte pad tak jaiye, phir us par jump kijiye','चमकते पैड तक जाइए, फिर उस पर जंप कीजिए'],
'Make your body match the shape before the gate reaches you':['Match the shape with your body before the gate reaches you','Gate pahunchne se pehle body se wahi shape banaiye','गेट पहुँचने से पहले बॉडी से वही शेप बनाइए'],
'Pop the bubbles with your hands':['Reach out and touch each bubble with your hands','Haath badha kar har bubble ko chhuiye','हाथ बढ़ाकर हर बबल को छुइए'],
'Hit each glowing spot with the body part it shows. Duck the log and dodge the wall':['Touch each spot with the body part it shows. Duck and lean when you are told','Har spot ko dikhaye gaye body part se touch kijiye. Kaha jaye toh jhukiye','हर स्पॉट को दिखाए गए बॉडी पार्ट से टच कीजिए। कहा जाए तो झुकिए'],
'Your hands are sponges! Wipe the messy window until it is spotless. Start at the top, the goo drips down':['Wipe the window with wide arm sweeps. Start at the top and work down','Haath poora ghuma kar khidki saaf kijiye. Upar se shuru karke neeche aaiye','हाथ पूरा घुमाकर खिड़की साफ़ कीजिए। ऊपर से शुरू करके नीचे आइए'],
'Raise your hands to fly up, lower them to fly down. Grab the stars':['Raise your arms to fly up and lower them to come down. Collect the stars','Haath uthaiye toh patang upar, neeche laiye toh patang neeche. Stars pakadiye','हाथ उठाइए तो पतंग ऊपर, नीचे लाइए तो पतंग नीचे। स्टार्स पकड़िए'],
'Tilt your head slowly left and right to move the watering can':['Drop your shoulders. Tilt your head slowly from side to side','Kandhe dheele chhodiye. Sir ko dheere dheere left aur right jhukaiye','कंधे ढीले छोड़िए। सिर को धीरे धीरे लेफ़्ट और राइट झुकाइए'],
'A cartoon friend strikes a pose. Copy it before time runs out':['Copy the pose on the card and hold it before time runs out','Card par dikhaya pose banaiye aur time khatam hone se pehle hold kijiye','कार्ड पर दिखाया पोज़ बनाइए और टाइम ख़त्म होने से पहले होल्ड कीजिए'],
'Rock: make a fist. Paper: open your hand. Scissors: hold up two fingers. First to 3 wins':['','Stone: mutthi banaiye. Paper: haath kholiye. Scissors: do ungliyan dikhaiye. Jo pehle 3 jeete, wahi winner','स्टोन, मुट्ठी बनाइए। पेपर, हाथ खोलिए। सिज़र्स, दो उँगलियाँ दिखाइए। जो पहले तीन जीते, वही विनर'],
'Do the move only if you hear "Kiwi says". If not, stay still':['Move only when you hear "Kiwi says". Otherwise, stay still','"Kiwi bole" sunein tabhi move kijiye. Warna hiliye mat','कीवी बोले सुनें तभी मूव कीजिए। वरना हिलिए मत'],
'Watch Coach Kiwi on one side and copy the move':['Follow the coach on one side of the screen, at your own pace','Screen ki ek side coach ko dekhiye aur apne pace par follow kijiye','स्क्रीन की एक साइड कोच को देखिए और अपने पेस पर फ़ॉलो कीजिए'],
'Copy Coach Kiwi. Bigger moves, more stars':['Follow the coach. Full range, good form','Coach ko follow kijiye. Har move poora aur sahi form mein','कोच को फ़ॉलो कीजिए। हर मूव पूरा और सही फ़ॉर्म में'],
'Sit tall and copy Coach Kiwi, nice and slow':['Sit tall and follow the coach, slowly','Seedhe baithiye aur aaram se coach ko follow kijiye','सीधे बैठिए और आराम से कोच को फ़ॉलो कीजिए'],
'Dance with Coach Kiwi! Copy each move on the beat and light up':['Follow each move on the beat','Beat par har step follow kijiye','बीट पर हर स्टेप फ़ॉलो कीजिए'],
/* cheers */
'Boing':['Good height','Achhi height','अच्छी हाइट'],'Yay':['Nice','Badhiya','बढ़िया'],'Skip skip':['Good rhythm','Achhi rhythm','अच्छी रिदम'],'So fast':['Good pace','Badhiya speed','बढ़िया स्पीड'],'Wow':['Strong','Bahut badhiya','बहुत बढ़िया'],
'Keep going':['','Lage rahiye','लगे रहिए'],'Oops':['Missed it','Chhoot gaya','छूट गया'],'Trip':['Missed it','Chhoot gaya','छूट गया'],'Try again':['Go again','Phir se kijiye','फिर से कीजिए'],
'You win':['','Aap jeete','आप जीते'],'wins':['finished first','pehle pahuncha','पहले पहुँचा'],'Blast off':['Set complete','Ek set poora','एक सेट पूरा'],
'Splash':['Good landing','Achhi landing','अच्छी लैंडिंग'],'Hop':['Good','Badhiya','बढ़िया'],'Ribbit':['Nice','Badhiya','बढ़िया'],'Whoosh':['Clean','Ekdum sahi','एकदम सही'],'Magic':['Good match','Sahi shape','सही शेप'],'Bonk':['Missed','Chhoot gaya','छूट गया'],
'+3 Rainbow':['+3 bonus','+3 bonus','बोनस! तीन पॉइंट'],'Elbows join in':['Elbows added','Ab elbows bhi','अब एल्बो भी'],'Knees join in':['Knees added','Ab knees bhi','अब नीज़ भी'],'Kicks join in':['Kicks added','Ab kicks bhi','अब किक्स भी'],
'Great duck':['Good duck','Badhiya','बढ़िया'],'Super dodge':['Good dodge','Badhiya','बढ़िया'],'Bump':['Cloud hit','Baadal se takkar','बादल से टक्कर'],'Wheee':['Smooth','Badhiya','बढ़िया'],'So high':['Good reach','Achha stretch','अच्छा स्ट्रेच'],'Star power':['Well done','Bahut badhiya','बहुत बढ़िया'],
'Bloom':['Good','Badhiya','बढ़िया'],'So pretty':['Nice and slow','Aise hi, aaram se','ऐसे ही, आराम से'],'You nailed it':['Well held','Achha hold','अच्छा होल्ड'],'So cool':['Good balance','Achha balance','अच्छा बैलेंस'],'Wow, super':['Good control','Achha control','अच्छा कंट्रोल'],
'Too slow':['Time is up','Time khatam','टाइम ख़त्म'],'Great':['Good','Badhiya','बढ़िया'],'Super':['Well done','Bahut badhiya','बहुत बढ़िया'],'Good listening':['Good focus','Achha focus','अच्छा फ़ोकस'],'Target hit':['Target reached','Target poora','टारगेट पूरा'],
/* in-game words */
'Get ready':['','Taiyaar ho jaiye'],'Jump':['','Jump','जंप'],'Skip':['Jump','Jump'],'Super fast':['Top pace','Top speed'],'Go go go':['Pick up the pace','Thoda aur tez'],'Run':['Start running','Daudiye'],'Squat DOWN':['','Neeche JAIYE'],
'Go this way':['','Is taraf jaiye'],'Hop left':['','Left mein jump','लेफ़्ट में जंप'],'Hop to the middle':['','Beech mein jump','बीच में जंप'],'Hop right':['','Right mein jump','राइट में जंप'],
'Rest a little before the next race':['Rest before the next sprint','Agli sprint se pehle thoda aaram kijiye','अगली स्प्रिंट से पहले थोड़ा आराम कीजिए'],
'arms out':['','haath failaiye','हाथ फैलाइए'],'DUCK down':['','Neeche JHUKIYE','नीचे झुकिए'],'Duck':['','Jhukiye','झुकिए'],
'Lean to the left':['','Left mein jhukiye','लेफ़्ट में झुकिए'],'Lean to the right':['','Right mein jhukiye','राइट में झुकिए'],'Lean left':['','Left jhukiye'],'Lean right':['','Right jhukiye'],
'Oh no, a muddy window':['A muddy window','Khidki par keechad hai','खिड़की पर कीचड़ है'],'Brrr, a frosty window':['A frosted window','Is khidki par barf hai','इस खिड़की पर बर्फ़ है'],'Eww, green slime':['A slimy window','Is khidki par slime hai','इस खिड़की पर स्लाइम है'],'Who splashed paint here?':['A window with paint on it.','Is khidki par paint hai.','इस खिड़की पर पेंट है।'],
'Wipe it clean':['','Ise saaf kijiye','इसे साफ़ कीजिए'],'Tilt your head':['','Sir jhukaiye'],
/* pose cards: plain names in place of the cartoon characters */
'Captain Zoom':['One arm up','Ek haath upar'],'Mighty Max':['Arm flex','Arm flex'],'Ninja Kiko':['Knee lift','Knee lift'],'Twirly Tia':['Overhead reach','Haath sir ke upar'],'Robo Bop':['Elbows bent','Elbows mude hue'],'Treeny':['Tree pose','Tree pose'],'Starry':['Wide star','Star pose'],'Jet Jojo':['Arms out','Haath side mein'],'Froggo':['Squat','Squat'],
'Fly like a superhero! One arm up high':['One arm straight up, the other down','Ek haath seedha upar, doosra neeche','एक हाथ सीधा ऊपर, दूसरा नीचे'],'Fly like a superhero':['One arm straight up','Ek haath seedha upar'],
'Strong arms! Show your muscles':['Flex both arms, elbows at shoulder height','Dono haath flex kijiye, elbows kandhe ki height par','दोनों हाथ फ़्लेक्स कीजिए, एल्बो कंधे की हाइट पर'],'Strong arms':['Flex both arms','Dono haath flex kijiye'],
'Ninja kick! Lift one knee up':['Lift one knee and balance','Ek knee uthaiye aur balance kijiye','एक नी उठाइए और बैलेंस कीजिए'],'Ninja kick':['Lift one knee','Ek knee uthaiye'],
'Ballerina! Hands together over your head':['Hands together above your head','Dono haath sir ke upar jodiye','दोनों हाथ सिर के ऊपर जोड़िए'],'Ballerina':['Hands together, overhead','Haath sir ke upar jodiye'],
'Be a robot! Elbows down, hands out front':['Elbows by your sides, forearms forward','Elbows neeche, haath aage','एल्बो नीचे, हाथ आगे'],'Be a robot':['Forearms forward','Haath aage'],
'Be a tree! Hands up together and one foot up':['Tree pose. Hands together above, one foot up','Tree pose. Haath jod kar upar, ek pair uthaiye','ट्री पोज़। हाथ जोड़कर ऊपर, एक पैर उठाइए'],'Be a tree':['Tree pose','Tree pose'],
'Star jump! Arms and legs out wide':['Arms and legs out wide','Haath aur pair poore failaiye','हाथ और पैर पूरे फैलाइए'],'Star jump':['','Star jump','स्टार जंप'],
'Airplane! Arms out wide and fly':['Both arms out at shoulder height','Dono haath side mein, kandhe ki height par','दोनों हाथ साइड में, कंधे की हाइट पर'],'Airplane':['Both arms out','Dono haath side mein'],
'Frog squat! Get down low':['Squat down low and hold','Neeche squat mein jaiye aur rukiye','नीचे स्क्वॉट में जाइए और रुकिए'],'Frog squat':['Squat down low','Neeche squat mein jaiye'],
/* stone paper scissors, kiwi says */
'You':['','Aap'],'Show a hand sign':['','Haath ka sign dikhaiye'],'Oops, show me your hand sign! Let us try again':['I did not catch your hand sign. Let us go again','Haath ka sign dikha nahi. Phir se dikhaiye','हाथ का साइन दिखा नहीं। फिर से दिखाइए'],'Oops, tap a hand sign! Let us try again':['Tap a hand sign. Let us go again','Ek sign par tap kijiye. Chaliye phir se','एक साइन पर टैप कीजिए। चलिए फिर से'],
'arms out wide':['','haath side mein failaiye','हाथ साइड में फैलाइए'],'squat down low':['','neeche squat mein jaiye','नीचे स्क्वॉट में जाइए'],'make a star':['','star pose banaiye','स्टार पोज़ बनाइए'],'You stayed still':['Good focus','Achha focus'],
/* follow the coach */
'Airplane arms':['Arms-out hold','Haath side mein hold','हाथ साइड में होल्ड'],'Head tilts':['Neck tilts','Neck tilts','नेक टिल्ट्स'],'Shoulder shrugs':['','Shoulder shrugs','शोल्डर श्रग्स'],
'Land soft, again':['Land softly','Aaram se utariye','आराम से उतरिए'],'Swap legs':['','Pair badliye','पैर बदलिए'],'Jump feet out':['','Pair khol kar jump','पैर खोलकर जंप'],'Feet wide':['','Pair khule','पैर खुले'],'Sit back low':['','Hips peeche, neeche','हिप्स पीछे, नीचे'],
'Reach to the sky':['Reach overhead','Haath poore upar','हाथ पूरे ऊपर'],'Keep them flat':['Keep them level','Ekdum seedhe rakhiye','एकदम सीधे रखिए'],'Hold it':['','Ruke rahiye','रुके रहिए'],'Shine and hold':['Hold steady','Hold kijiye','होल्ड कीजिए'],'Lean over':['','Side mein jhukiye','साइड में झुकिए'],'Swap sides':['','Side badliye','साइड बदलिए'],
'Sit tall':['','Seedhe baithiye','सीधे बैठिए'],'Slowly swap':['','Dheere se badliye','धीरे से बदलिए'],'Drop them down':['Let them drop','Ab dheela chhodiye','अब ढीला छोड़िए'],'Tilt left':['','Left mein jhukaiye','लेफ़्ट में झुकाइए'],'Tilt right':['','Right mein jhukaiye','राइट में झुकाइए'],
'Watch Coach Kiwi, then copy':['Watch first, then follow','Pehle dekhiye, phir follow kijiye'],'Copy the coach':['Follow the coach','Coach ko follow kijiye'],'Almost':['Nearly there','Bas thoda aur'],
'Copy Coach Kiwi! You can do it':['Follow the coach. Take your time','Coach ko follow kijiye. Aaram se kijiye','कोच को फ़ॉलो कीजिए। आराम से कीजिए'],
'Great job! Rest time. Breathe in, and breathe out':['Rest for a moment. Breathe in, and breathe out','Thoda aaram kijiye. Saans andar lijiye, aur bahar chhodiye','थोड़ा आराम कीजिए। साँस अंदर लीजिए, और बाहर छोड़िए'],
'Half time! Take a little rest. Breathe in, and breathe out':['Halfway there. Short rest. Breathe in, and breathe out','Aadha ho gaya. Thoda aaram kijiye. Saans andar lijiye, aur bahar chhodiye','आधा हो गया। थोड़ा आराम कीजिए। साँस अंदर लीजिए, और बाहर छोड़िए'],
'Rest time':['Rest','Aaram'],'Tap to skip':['','Skip karne ke liye tap kijiye'],"Let's go":['','Chaliye shuru karte hain','चलिए शुरू करते हैं'],
/* dance */
'Open wide, then clap':['','Haath kholiye, phir taali','हाथ खोलिए, फिर ताली'],'Flap your wings':['Arms out, then down','Haath upar, phir neeche','हाथ ऊपर, फिर नीचे'],'Sway your arms up high':['','Haath upar karke jhoomiye','हाथ ऊपर करके झूमिए'],'Hands up, lift your knees':['','Haath upar, ghutne uthaiye','हाथ ऊपर, घुटने उठाइए'],
'Swing your arms side to side':['','Haath side to side ghumaiye','हाथ साइड टू साइड घुमाइए'],'Flex, then open wide':['','Flex kijiye, phir haath kholiye','फ़्लेक्स कीजिए, फिर हाथ खोलिए'],'Punch up high, swap arms':['','Upar punch, haath badliye','ऊपर पंच, हाथ बदलिए'],'Clap, open, up high, clap':['','Taali, kholiye, upar, taali','ताली, खोलिए, ऊपर, ताली'],
'Super dancing':['Good rhythm','Achhi rhythm','अच्छी रिदम'],'You have got the moves':['Smooth moves','Badhiya moves','बढ़िया मूव्स'],'Love that groove':['Right on the beat','Ekdum beat par','एकदम बीट पर'],'Watch me and copy':['Watch the coach and follow','Coach ko dekhiye aur follow kijiye','कोच को देखिए और फ़ॉलो कीजिए'],'What a dance':['Well danced','Bahut badhiya dance','बहुत बढ़िया डांस'],
/* camera check */
'Fit your head, hips and feet in the lines':['','Sir, kamar aur pair lines ke andar laiye','सिर, कमर और पैर लाइन्स के अंदर लाइए'],'Fit your head and hips in the lines':['','Sir aur kamar lines ke andar laiye','सिर और कमर लाइन्स के अंदर लाइए'],'Fit your head and shoulders in the lines':['','Sir aur kandhe lines ke andar laiye','सिर और कंधे लाइन्स के अंदर लाइए'],
'Hold up one hand to the camera':['','Camera ko ek haath dikhaiye','कैमरा को एक हाथ दिखाइए'],'Hold up one hand so I can see your fingers':['','Ek haath upar kijiye, taaki ungliyan dikhein','एक हाथ ऊपर कीजिए, ताकि उँगलियाँ दिखें'],'Great! I can see your hand':['Good. I can see your hand','Badhiya. Aapka haath dikh gaya','बढ़िया। आपका हाथ दिख गया'],
"Oops! I can't see your hand. Hold it up":["I can't see your hand. Please hold it up",'Haath dikh nahi raha. Upar kijiye','हाथ दिख नहीं रहा। ऊपर कीजिए'],"Oops, we can't see your hand! Hold it up and the game goes on":["We can't see your hand. Hold it up to continue",'Haath dikh nahi raha. Upar kijiye, game wahin se chalega'],
'Skip this check':['','Yeh check skip kijiye'],'Small room? Play from here':['Small room? Start from here','Chhota kamra? Yahin se shuru kijiye'],"Small room? No problem! Let's play right here":['Small room? No problem. We can do this right here','Chhota kamra? Koi baat nahi. Yahin se karte hain','छोटा कमरा? कोई बात नहीं। यहीं से करते हैं'],
'The camera is blocked. Ask a grown-up to allow it in the browser settings, then try again':['The camera is blocked. Allow it in your browser settings, then try again','Camera block hai. Browser settings mein allow kijiye, phir try kijiye','कैमरा ब्लॉक है। ब्राउज़र सेटिंग्स में अलाउ कीजिए, फिर ट्राई कीजिए'],
'The camera did not start. Close other apps using it, then try again':['','Camera start nahi hua. Camera wali doosri apps band kijiye, phir try kijiye','कैमरा स्टार्ट नहीं हुआ। कैमरा वाली दूसरी ऐप्स बंद कीजिए, फिर ट्राई कीजिए'],
"It's too dark. Turn on a light or face a window":['','Andhera zyada hai. Light on kijiye ya khidki ki taraf muh kijiye','अंधेरा ज़्यादा है। लाइट ऑन कीजिए या खिड़की की तरफ़ मुँह कीजिए'],"We can't see you yet. Stand in front of the camera":['','Aap abhi dikh nahi rahe. Camera ke saamne aaiye','आप अभी दिख नहीं रहे। कैमरा के सामने आइए'],
'Move so we can see your whole head':['','Thoda hiliye, taaki poora sir dikhe','थोड़ा हिलिए, ताकि पूरा सिर दिखे'],'Step back a bit more so we can see your feet':['','Thoda aur peeche jaiye, taaki pair dikhein','थोड़ा और पीछे जाइए, ताकि पैर दिखें'],'Sit back so we can see your shoulders':['','Thoda peeche baithiye, taaki kandhe dikhein','थोड़ा पीछे बैठिए, ताकि कंधे दिखें'],'Step back so we can see your hips':['','Thoda peeche jaiye, taaki kamar dikhe','थोड़ा पीछे जाइए, ताकि कमर दिखे'],
'Great! Stay still':['Good. Hold still','Badhiya. Ab sthir rahiye','बढ़िया। अब स्थिर रहिए'],'Sit so the camera sees your head and arms':['','Aise baithiye ki sir aur haath camera mein dikhein'],'Step back so the camera sees you from head to feet':['','Peeche jaiye, taaki sir se pair tak dikhein'],'Sit back a little so I can see you':['','Thoda peeche baithiye, taaki aap dikhein'],'Step back so I can see all of you':['','Thoda peeche jaiye, taaki aap poore dikhein'],
"Oops! I can't see you. Step back in":["I can't see you. Please step back in",'Aap dikh nahi rahe. Wapas saamne aaiye','आप दिख नहीं रहे। वापस सामने आइए'],"Oops, we can't see you! Step back in and the game goes on":["We can't see you. Step back in to continue",'Aap dikh nahi rahe. Saamne aaiye, game wahin se chalega'],"Take a little break. Tap Resume when you're ready":["Take a moment. Tap Resume when you're ready",'Thoda break lijiye. Ready hon toh Resume dabaiye'],
'Play without camera':['','Bina camera kheliye'],'Use the camera':['','Camera use kijiye'],
/* game page */
'Follow the coach':['Guided movement','Guided movement'],'Sit & play':['Desk & chair','Desk aur chair'],'Get up & play':['Standing','Khade hokar'],'Play sitting down':['Seated','Baith kar'],'Seated version':['Works seated too','Baith kar bhi ho sakta hai'],'Easy on your body':['Low impact','Low impact'],
'Until 3 bonks':['Until 3 misses','3 miss hone tak'],'First to 3 wins':['','Pehle 3 jeetiye'],'Until 3 hearts are gone':['Until 3 misses','3 miss hone tak'],
'Stand where the camera sees you from head to feet':['','Aise khade rahiye ki camera mein sir se pair tak dikhein'],
'Jump again quickly to build a combo':['Keep a steady rhythm to build a combo','Rhythm banaye rakhiye, combo badhega'],'Run on the spot. Faster feet make you run faster':['Run on the spot. Quicker steps mean more speed','Apni jagah par daudiye. Pair jitne tez, speed utni zyada'],'Beat the turtle, the bunny and the cheetah to the flag':['Each sprint is a little faster than the last. Rest in between','Har sprint pehle se thodi tez hai. Beech mein aaram kijiye'],
'Squat down low, then stand up tall':['Sit back and down, chest up, then stand tall','Hips peeche le jaate hue neeche jaiye, seena upar, phir seedhe khade ho jaiye'],'Six squats fill the rocket. Blast off to a new planet':['Six squats make a set and launch the rocket','6 squats ka ek set, aur rocket launch'],
'Step sideways to the glowing lily pad':['Step sideways to the glowing pad','Side mein chal kar chamakte pad tak jaiye'],'Jump on it to make the frog hop':['Jump, land softly and go to the next one','Jump kijiye, aaram se utariye aur agle par jaiye'],
'A magic gate flies at you with a shape inside':['A gate comes towards you with a shape inside','Ek gate aapki taraf aayega, uske andar ek shape hoga'],'Make that shape with your body before it reaches you':['Make that shape before it reaches you','Gate pahunchne se pehle wahi shape banaiye'],
'Stand where the camera sees you. Step back to unlock more moves':['Stand where the camera sees you. Step back to add knees and kicks','Camera ke saamne khade rahiye. Peeche jaane par knees aur kicks bhi judenge'],'Glowing spots pop up. Hit each one with the body part it shows: hand, head, elbow, knee or foot':['Touch each spot with the body part it shows: hand, head, elbow, knee or foot','Har spot ko dikhaye gaye body part se touch kijiye: haath, sir, elbow, knee ya pair'],'Duck under the log and lean away from the wall. Hit spots in a row for a big combo':['Duck or lean when you are told. Hits in a row build your score','Kaha jaye toh jhukiye. Lagataar hits se score badhega'],
'Stand or sit where the camera sees your head and arms':['','Khade rahiye ya baithiye, bas sir aur haath camera mein dikhein'],'A messy window covers you. Your hands are sponges: wipe, wipe, wipe':['A window covers the screen. Your hands wipe it clean','Saamne ek khidki hai. Haath ghumaiye aur saaf kijiye'],'Clean from the top because the goo drips down. Make it spotless for bonus points':['Work from the top down, with wide sweeps of the arm','Upar se neeche, haath poora ghuma kar saaf kijiye'],
'Bubbles float up around you':['','Aapke aas paas bubbles aayenge'],'Touch them with your hands to pop them':['Reach out and touch them, using both arms','Dono haath badha kar unhein chhuiye'],
'Sit where the camera sees your head and arms':['','Aise baithiye ki sir aur haath camera mein dikhein'],'Raise your hands to fly the kite up. Lower them to bring it down':['Raise your arms to fly the kite up. Lower them to bring it down','Haath uthaiye toh patang upar. Neeche laiye toh patang neeche'],'Catch stars and dodge the grumpy clouds':['Collect the stars and avoid the clouds','Stars pakadiye aur baadalon se bachiye'],
'Sit tall where the camera sees your face':['','Seedhe baithiye, chehra camera mein dikhna chahiye'],'Water each sleepy flower until it blooms':['Hold each tilt until the flower opens','Phool khilne tak har tilt mein rukiye'],
'A jump rope swings around you. Your hands hold it':['A virtual rope swings around you','Aapke chaaron taraf ek virtual rassi ghoomegi'],"Jump each time the rope gets to your feet. Don't trip":['Jump each time it reaches your feet. Small, light jumps','Pairon tak aaye toh jump kijiye. Chhote, halke jumps'],
'A cartoon friend strikes a pose: superhero, ninja, robot, ballerina and more':['A card shows the next pose: tree, squat, star, arm flex and more','Card par agla pose dikhega: tree, squat, star, arm flex aur bhi'],'Copy it fast! Quicker copies get more points':['Copy it and hold. Quicker copies score more','Copy kijiye aur hold kijiye. Jitna jaldi, utna zyada score'],
'Sit where the camera sees your hand':['','Aise baithiye ki haath camera mein dikhe'],'Rock: make a fist. Paper: open your hand. Scissors: hold up two fingers':['','Stone: mutthi banaiye. Paper: haath kholiye. Scissors: do ungliyan dikhaiye'],'Make your hand sign when Kiwi says "Shoot!" and see who wins':['','Kiwi "Shoot!" bole tab haath ka sign banaiye, phir dekhiye kaun jeeta'],
'Kiwi tells you a move. Listen carefully':['The coach calls a move. Listen carefully','Coach ek move batayenge. Dhyaan se suniye'],'Only do it if Kiwi says "Kiwi says". If not, stay still':['Do it only if you hear "Kiwi says". Otherwise, stay still','"Kiwi bole" sunein tabhi kijiye. Warna sthir rahiye'],
'Stand where the camera sees your head, arms and hips':['','Aise khade rahiye ki sir, haath aur kamar camera mein dikhein'],'Coach Kiwi dances on one side. Copy each move on the beat':['The coach dances on one side. Follow each move on the beat','Ek side coach dance karenge. Beat par har step follow kijiye'],'Your body lights up in neon colors. Stay on the beat for a big streak':['Your outline lights up. Stay on the beat to build a streak','Aapki outline chamkegi. Beat par rahiye, streak badhegi'],
'Coach Kiwi shows each move on one side of the screen':['The coach shows each move on one side of the screen','Coach screen ki ek side har move dikhayenge'],'Copy the coach. Stay in sync for more stars':['Follow at your own pace and stay in sync','Apne pace par follow kijiye aur saath bane rahiye'],'Copy the coach. Big moves, more stars':['Follow with full range and good form','Har move poora aur sahi form mein kijiye'],
'Sit tall where the camera sees your head and shoulders':['','Seedhe baithiye, sir aur kandhe camera mein dikhein'],'Coach Kiwi shows each stretch':['The coach shows each stretch','Coach har stretch dikhayenge'],'Copy slowly and stay in sync':['Move slowly. Stop if anything hurts','Aaram se kijiye. Dard ho toh ruk jaiye'],
'Watch how to play':['Watch how it works','Video mein dekhiye'],'New here? Watch how it works':['','Naye hain? Dekhiye yeh kaise chalta hai'],'How to play FitMasti':['How FitMasti works','FitMasti kaise chalta hai'],
/* results */
'Good try':['Session complete','Session poora hua','सेशन पूरा हुआ'],'Great job':['Good session','Achha session','अच्छा सेशन'],'Super star':['Excellent session','Shaandaar session','शानदार सेशन'],'That is your best ever':['New personal best','Yeh aapka naya personal best hai','यह आपका नया पर्सनल बेस्ट है'],
'Trips':['Misses','Kitni baar chhoota'],'Planets':['Sets','Sets'],'Windows cleaned':['Windows','Khidkiyan'],'Spots wiped':['Area covered','Kitna area'],'Neck moves':['Pace','Pace'],'lots':['steady','aaram se'],'Hearts left':['Chances left','Bache chances'],
/* home, players, sound */
'Hi! Ready to move?':['Ready to move?','Shuru karein?'],'Pick a game. Your camera sees you move':['Pick a game or a stretch. Your camera counts the reps','Game ya stretch chuniye. Reps camera ginega'],'Add player':['Add your name','Naam jodiye'],'My week':['Your week','Aapka hafta'],'Games':['Sessions','Sessions'],
'No games yet. Pick one above':['No sessions yet. Pick one above','Abhi koi session nahi. Upar se ek chuniye'],'Turn sound off':['','Awaaz band kijiye'],'Turn sound on':['','Awaaz chalu kijiye'],
"Welcome to FitMasti! Pick a game and let's move":['Welcome to FitMasti. Pick a session to begin','FitMasti mein aapka swagat hai. Session chuniye aur shuru kijiye','फ़िट मस्ती में आपका स्वागत है। सेशन चुनिए और शुरू कीजिए'],'Yay! FitMasti is on your home screen':['FitMasti is on your home screen','FitMasti ab aapki home screen par hai','फ़िट मस्ती अब आपकी होम स्क्रीन पर है'],
'Scroll down and tap <b>Add to Home Screen</b>':['','Neeche scroll karke <b>Add to Home Screen</b> dabaiye'],'Tap <b>Add</b>. Now find FitMasti on your home screen':['','<b>Add</b> dabaiye. Ab FitMasti aapki home screen par milega'],
'Tap the browser menu <b>⋮</b> at the top right':['','Upar right mein browser menu <b>⋮</b> dabaiye'],'Tap <b>Install app</b> or <b>Add to Home screen</b>':['','<b>Install app</b> ya <b>Add to Home screen</b> dabaiye'],'Tap <b>Install</b> or <b>Add</b>. Now find FitMasti on your home screen':['','<b>Install</b> ya <b>Add</b> dabaiye. Ab FitMasti aapki home screen par milega'],
'Your name':['','Aapka naam'],'Active minutes':['','Active minutes'],'Day streak':['','Din lagataar'],'Choose a mode':['','Mode chuniye'],
/* routines */
'Chair Stretch':['Desk Reset','Desk Reset','डेस्क रीसेट'],'Zoom Zoom':['Express Cardio & Legs','Express Cardio aur Legs','एक्सप्रेस कार्डियो और लेग्स'],'Big Adventure':['Full-Body Session','Full-Body Session','फ़ुल बॉडी सेशन'],
'Neck, shoulders and arms, sitting down':['Neck, shoulders and arms, from your chair','Kursi se hi: gardan, kandhe aur haath'],'Squats, skips and quick feet':['Squats, jump rope, jacks and agility','Squats, rassi kood, jacks aur agility'],'Warm-up, jumps, dance and a cool-down':['Warm-up, strength, cardio and cool-down','Warm-up, strength, cardio aur cool-down'],
'Play standing up':['Standing','Khade hokar'],'Breathe in, and breathe out':['','Saans andar lijiye, aur bahar chhodiye','साँस अंदर लीजिए, और बाहर छोड़िए'],'You did it all':['Good work today','Aaj achhi mehnat ki','आज अच्छी मेहनत की'],'Now drink some water':['Take a sip of water','Thoda paani pi lijiye','थोड़ा पानी पी लीजिए']
};
// lines with names or numbers in them: Kid line -> Grown-up line
const P=[
 [/^Hi (.+?)! Let's play (.+?)\. (First, )?(.+)$/i,(m,t)=>`Hi ${m[1]}! Let's start ${m[2]}. ${m[3]||''}${t(m[4])}`],
 [/^(First up|Next up): (.+?)! (.+)$/i,(m,t)=>`${m[1]}: ${t(m[2])}! ${t(m[3])}`],
 [/^Next: (Hop|Zoom)!$/i,()=>'Next sprint'],
 [/^Next: (.+?)(!?)$/i,(m,t)=>`Next: ${t(m[1])}${m[2]}`],
 [/^Sparkly clean! \+(\d+)$/i,m=>`Window clear. +${m[1]}`],
 [/^You got (\d+) points!$/i,m=>`Your score is ${m[1]}.`],
 [/^Race (\d+)( of \d+)?$/i,m=>`Sprint ${m[1]}${m[2]||''}`],
 [/^Trips: (\d+)$/i,m=>`Sets: ${m[1]}`],
 [/^(\d+) bubbles!$/i,m=>`${m[1]} done`],
 [/^(\d+) in a row!$/i,m=>`${m[1]} in a row`],
 [/^(\d+) days in a row! Keep it going\.$/i,m=>`${m[1]}-day streak. Keep it going.`]
];
// Grown-up line -> Hinglish [shown, spoken]
const HP=[
 [/^Hi (.+?)! Let's start (.+?)\. First, (.+?)\.?$/i,(m,t)=>[`Hi ${pal(m[1],t)}! ${t(m[2])} shuru karte hain. Pehle, ${t(m[3])}.`,`हाय ${pal(m[1],t)}! ${t(m[2])} शुरू करते हैं। पहले, ${t(m[3])}।`]],
 [/^Hi (.+?)! Let's start (.+?)\. (.+)$/i,(m,t)=>[`Hi ${pal(m[1],t)}! ${t(m[2])} shuru karte hain. ${t(m[3])}`,`हाय ${pal(m[1],t)}! ${t(m[2])} शुरू करते हैं। ${t(m[3])}`]],
 [/^Hi (.+?)! Ready to move\?$/i,m=>[`Hi ${m[1]}! Shuru karein?`]],
 [/^Next sprint$/i,()=>['Agli sprint','अगली स्प्रिंट']],[/^Sprint (\d+)(?: of (\d+))?$/i,m=>[`Sprint ${m[1]}${m[2]?' / '+m[2]:''}`]],[/^Sets: (\d+)$/i,m=>[`Sets: ${m[1]}`]],
 [/^Window clear\. \+(\d+)$/i,m=>[`Khidki saaf. +${m[1]}`,`खिड़की साफ़। ${m[1]} पॉइंट।`]],
 [/^(\d+) done$/i,m=>[`${m[1]} poore`,`${m[1]} पूरे`]],[/^(\d+) in a row$/i,m=>[`Lagataar ${m[1]}`,`लगातार ${m[1]}`]],
 [/^Your score is (\d+)\.$/i,m=>[`Aapka score hai ${m[1]}.`,`आपका स्कोर है ${m[1]}।`]],
 [/^(\d+) seconds left\.$/i,m=>[`Bas ${m[1]} second aur.`,`बस ${m[1]} सेकंड और।`]],
 [/^(\d+)-day streak\.( Keep it going\.)?$/i,m=>[`Lagataar ${m[1]} din.${m[2]?' Aise hi lage rahiye.':''}`]],
 [/^New personal best, ([^.]+)\.$/i,m=>[`${m[1]}, yeh aapka naya personal best hai.`]],[/^Your best: (\S+)\.$/i,m=>[`Aapka best: ${m[1]}.`]],[/^(\d+:\d\d) of active time\.$/i,m=>[`Active time ${m[1]}.`]],
 [/^(\w+) beats (\w+)! You win[.!]$/i,(m,t)=>[`${t(m[1])} ne ${t(m[2])} ko haraya! Aap jeete!`,`${t(m[1])} ने ${t(m[2])} को हराया! आप जीते!`]],
 [/^You (\d+) · Kiwi (\d+)$/i,m=>[`Aap ${m[1]} · Kiwi ${m[2]}`]],
 [/^Tap again to remove (.+)$/i,m=>[`${m[1]} ko hatane ke liye phir se dabaiye`]],[/^Remove (.+)$/i,m=>[`${m[1]} ko hataiye`]],
 [/^Tap the Share button (.+) at the bottom \(or top\) of Safari\.$/i,m=>[`Safari mein neeche (ya upar) Share button ${m[1]} dabaiye.`]]
];
const pal=(n,t)=>n==='friend'?t(n):n;

/* page HTML of index.html: 'Kid block': ['Grown-up block, or '' to keep it', 'Hinglish'] */
const PAGE={
'<b>Add FitMasti to your home screen</b><small>Open it like an app, any time!</small>':['<b>Add FitMasti to your home screen</b><small>One tap to your next break.</small>','<b>FitMasti ko home screen par lagaiye</b><small>Agla break bas ek tap door.</small>'],
'Your body is the controller!':['Your body is the controller.','Aapki body hi controller hai.'],
'No remotes. No wearables. Just you and your camera.':['No remotes. No wearables. No equipment.','Na remote, na smartwatch, na koi saamaan.'],
'Jump, squat, dodge and dance: your camera sees your moves in real time and the game moves with you. Free exercise games for kids and grown-ups, at home or in school. No app, no gadgets!':['Short, camera-tracked workouts and desk stretches that play like a game. Your camera counts the reps in real time. Free, in your browser, with no sign-up.','Chhote workouts aur desk stretches, bilkul game jaise. Camera real time mein aapke reps ginta hai. Free hai, browser mein chalta hai, koi sign-up nahi.'],
'FitMasti motion game: exercise games for kids that see you move':['Camera workouts and desk stretches for busy days','Vyast dinon ke liye camera workouts aur desk stretches'],
'FitMasti turns any phone, tablet or laptop into a <b>motion game console</b>. Using <b>real-time body tracking</b> through the camera, kids skip a virtual rope, copy a coach, strike superhero poses and play <b>Rock Paper Scissors with real hand signs</b>. It is free, works in the browser and needs no equipment. Looking for a <b>fun workout at home</b>, <b>online PE games</b>, a <b>jumping game online</b> or <b>body movement games</b> for kids? You are in the right place!':['FitMasti turns any phone, tablet or laptop into a <b>motion game console</b>. The camera follows your movement in real time and counts squats, jumps, skips and stretches. It is free, works in the browser and needs no equipment.','FitMasti kisi bhi phone, tablet ya laptop ko <b>motion game console</b> bana deta hai. Camera real time mein aapke moves dekhta hai aur squats, jumps, skips aur stretches ginta hai. Free hai, browser mein chalta hai aur koi saamaan nahi chahiye.'],
'▶ Start playing':['▶ Start a session','▶ Session shuru kijiye'],
'🎬 Watch the FitMasti film &amp; meet the developer':['','🎬 FitMasti ki film dekhiye aur developer se miliye'],
'<b>👨‍👩‍👧</b><h4>One game, the whole family</h4><p>Kid mode or Grown-up mode: same games, your own style. Switch any time!</p>':['<b>👨‍👩‍👧</b><h4>One device, the whole family</h4><p>Each player keeps their own mode, scores and progress. Switch any time.</p>','<b>👨‍👩‍👧</b><h4>Ek device, poori family</h4><p>Har player ka apna mode, score aur progress. Jab chahein badliye.</p>'],
'<b>💪</b><h4>Fit with masti</h4><p>Short, silly games that work your heart, legs and arms.</p>':['<b>⏱️</b><h4>Fits into your day</h4><p>Most sessions take a minute or two, standing or at your desk.</p>','<b>⏱️</b><h4>Din mein aasani se fit</h4><p>Zyadatar sessions 1-2 minute ke hain, khade hokar ya desk par.</p>'],
'<b>🔒</b><h4>Safe and private</h4><p>Camera video stays on your device. It is never recorded or sent.</p>':['<b>🔒</b><h4>Private by design</h4><p>Camera video stays on your device. It is never recorded or sent.</p>','<b>🔒</b><h4>Poori tarah private</h4><p>Camera ka video aapke device par hi rehta hai. Na record hota hai, na kahin jaata hai.</p>'],
'<h3>Play a routine</h3><span>a few games in a row, the coach leads the way</span>':['<h3>Guided routines</h3><span>pick the time you have</span>','<h3>Guided routines</h3><span>jitna time ho, utna chuniye</span>'],'What is in it':['The plan','Plan'],
'Tap a game to see how to play.':['The tag on each card shows the body area it works.','Har card ka tag batata hai ki kis body area ke liye hai.'],
'<h3>Follow the coach</h3><span>copy the moves, side by side</span>':['<h3>Guided movement</h3><span>follow along, side by side</span>','<h3>Guided movement</h3><span>coach ke saath saath kijiye</span>'],
'<h3>Party games</h3><span>quick, silly and super fun</span>':['<h3>Reflex &amp; family play</h3><span>quick reactions, best with company</span>','<h3>Reflex aur family play</h3><span>quick reactions, sabke saath aur mazedaar</span>'],
'<h3>Get up &amp; play</h3><span>stand where the camera sees you</span>':['<h3>Full-body cardio &amp; legs</h3><span>stand where the camera sees you</span>','<h3>Full-body cardio aur legs</h3><span>camera ke saamne khade ho jaiye</span>'],
'<h3>Sit &amp; play</h3><span>at your desk or on the sofa</span>':['<h3>Desk &amp; chair reset</h3><span>from your chair or sofa</span>','<h3>Desk aur chair reset</h3><span>kursi ya sofa se hi</span>'],
'My last games':['Recent sessions','Pichhle sessions'],
'Take a breather.':['','Thoda saans lijiye.'],'Check my spot':['Check my position','Meri position check kijiye'],'Leave game':['End session','Session khatam kijiye'],
'Leave this game?':['End this session?','Session khatam karna hai?'],"Your points from this game won't be saved.":["This session won't be saved.",'Yeh session save nahi hoga.'],'Keep playing':['Keep going','Jaari rakhiye'],'Leave':['End','Khatam kijiye'],
'How to play':['How it works','Kaise karna hai'],'▶ PLAY':['▶ START','▶ SHURU KIJIYE'],
'Add to Home screen':['','Home screen par lagaiye'],'Got it!':['Got it','Theek hai'],
'Let the camera see you move':['Allow the camera to begin','Shuru karne ke liye camera allow kijiye'],'The video stays on this device. It is never saved or sent anywhere. Your browser will ask you next.':['','Video isi device par rehta hai. Na save hota hai, na kahin jaata hai. Ab browser aapse permission maangega.'],"Okay, let's go!":['Continue','Aage badhiye'],
'Who is playing?':['Who is moving today?','Aaj kaun shuru kar raha hai?'],'Add':['','Jodiye'],'Remove this player':['','Is player ko hataiye'],
'Play again':['Go again','Phir se kijiye'],'More games':['Back to home','Home par jaiye']
};

/* ---------- lookup ---------- */
const low=s=>s.toLowerCase(), bare=s=>low(s).replace(/[.!…]+$/,''), norm=s=>s.replace(/\s+/g,' ').trim();
const EN=Object.create(null), hi=Object.create(null), EP=Object.create(null), pageHi=Object.create(null);
for(const k in LINES){ const [e,...h]=LINES[k]; EN[low(k)]=e||k; hi[bare(e||k)]=h }
for(const k in PAGE){ const [e,h]=PAGE[k]; EP[k]=e||k; pageHi[e||k]=h }
let mode='kid'; const memo=new Map(), missing=new Set();
// Kid line in, Grown-up line out. Emoji and punctuation around the words stay.
function tone(s){
  if(mode!=='adult') return s; s=String(s); if(!/[a-z]/i.test(s)) return s;
  const hit=memo.get(s); if(hit!=null) return hit;
  const m=s.match(/^([^\p{L}\p{N}+<"]*)(.*?)([^\p{L}\p{N}.!?…)>%"]*)$/su); let r=core(m[2]); if(/[A-Z]{2}/.test(m[2])&&m[2]===m[2].toUpperCase()) r=r.toUpperCase();
  r=m[1]+r+m[3]; if(memo.size>900) memo.clear(); memo.set(s,r); return r }
function core(s){
  const e=EN[low(s)]??EN[bare(s)]; if(e!=null) return /[.!…]$/.test(s)&&/\. /.test(e)?e+'.':e;   // longer lines keep their full stop
  for(const [re,f] of P){ const m=s.match(re); if(m) return f(m,tone) }
  const parts=s.split(/(?<=[.!?])\s+/); if(parts.length>1) return parts.map(p=>{ const t=tone(p); return /[.!?…]$/.test(t)?t:t+'.' }).join(' ');
  missing.add(s); return s }

const done=[];
// Put the Grown-up page blocks in place, or take them out again. hinglish.js calls this before it translates the page.
function page(){
  for(const [el,html] of done) el.innerHTML=html; done.length=0; document.documentElement.dataset.mode=mode;
  if(mode!=='adult') return;
  (function walk(el){ if(/^(SCRIPT|STYLE|SELECT|CANVAS|SVG)$/i.test(el.tagName)) return;
    const h=EP[norm(el.innerHTML)]; if(h!=null){ done.push([el,el.innerHTML]); el.innerHTML=h } else for(const c of [...el.children]) walk(c) })(document.body) }

/* ---------- the Grown-up look inside the games: the same drawings in calmer colors ---------- */
const PAL={'#2b1d6b':'#12343b','#1d1450':'#0d2a2e','#3a1f7a':'#16454a','#4b33b8':'#1f6266','#7a4dd8':'#2f7a78','#ffd23f':'#f4c65a','#ff5d8f':'#e2765a','#c2185b':'#b8553b','#3ce0b4':'#4cc9ad','#59c3ff':'#7db9cf','#b28cff':'#93a5cf','#ff9a3d':'#e39a56','#ff7ac8':'#d99a8f','#ffb3c7':'#a9cfc6','#ffe59a':'#e3efe9'};
const tint=c=>mode==='adult'&&typeof c==='string'?(PAL[c.slice(0,7)]?PAL[c.slice(0,7)]+c.slice(7):c):c;
const font=f=>mode==='adult'?f.replace('"Baloo 2"','Manrope'):f;

window.FMMode={ get adult(){ return mode==='adult' }, get mode(){ return mode }, set(m){ mode=m==='adult'?'adult':'kid'; memo.clear() }, tone, page, tint, font, hi, HP, pageHi, missing, tag:k=>GAME[k]?.tag||'Full Body', cue:k=>GAME[k]?.cue||'', LINES, PAGE, GAME };
})();
