/* FitMasti player modes: Kid (as written in the pages) or Grown-up.
   The games are the same in both. Only the wording, the coach voice and the look change.
   ALL the Grown-up wording lives in this file, for English and Hinglish together:
   LINES: 'Kid line': ['Grown-up line, or '' to keep the English as it is', 'Hinglish on screen', 'same line in Hindi script, for a Hindi voice']
   PAGE: the same for blocks of page HTML (shown only).   GAME: the body-area tag on each card and a form cue for each timed game.
   Grown-up Hinglish mixes everyday English and Hindi and says "karo", like a trainer.
   Keys ignore capitals and a final . ! or … */
(()=>{
const GAME={
 bunny:{tag:'Legs & Cardio',cue:'Land softly'}, rope:{tag:'Legs & Cardio',cue:'Stay light on your feet'}, race:{tag:'Legs & Cardio'},
 rocket:{tag:'Legs & Glutes',cue:'Keep your chest up'}, puddle:{tag:'Legs & Balance',cue:'Bend your knees as you land'}, gates:{tag:'Full Body'},
 bubbles:{tag:'Arms & Shoulders',cue:'Reach with both arms'}, ninja:{tag:'Full Body & Reflexes',cue:'Stay light on your feet'}, wash:{tag:'Arms & Shoulders',cue:'Use your whole arm'},
 kite:{tag:'Arms & Shoulders',cue:'Relax your shoulders'}, garden:{tag:'Neck',cue:'Slow and easy'}, posep:{tag:'Full Body & Balance',cue:'Stand tall'},
 rps:{tag:'Hands & Fingers'}, says:{tag:'Full Body & Focus'}, dance:{tag:'Full Body & Cardio'}, run:{tag:'Full Body & Cardio',cue:'Land softly'},
 coachWarm:{tag:'Full Body Warm-up'}, coachPower:{tag:'Full Body & Cardio'}, coachDesk:{tag:'Neck & Shoulders'}
};
const LINES={
/* body-area tags and form cues */
'Legs & Cardio':['','Legs aur Cardio'],'Legs & Glutes':['','Legs aur Glutes'],'Legs & Balance':['','Legs aur Balance'],'Full Body':['','Full Body'],'Arms & Shoulders':['','Arms aur Shoulders'],
'Full Body & Reflexes':['','Full Body aur Reflexes'],'Neck':['','Neck'],'Full Body & Balance':['','Full Body aur Balance'],'Hands & Fingers':['','Hands aur Fingers'],'Full Body & Focus':['','Full Body aur Focus'],
'Full Body & Cardio':['','Full Body aur Cardio'],'Full Body Warm-up':['','Full Body ka Warm-up'],'Neck & Shoulders':['','Neck aur Shoulders'],
'Land softly':['','Soft landing karo','आराम से उतरो'],'Stay light on your feet':['','Feet light rakho','पैर हल्के रखो'],'Keep your chest up':['','Chest up rakho','सीना ऊपर रखो'],
'Bend your knees as you land':['','Land karte time knees bend karo','उतरते वक़्त घुटने मोड़ो'],'Reach with both arms':['','Dono haath full stretch karo','दोनों हाथ बढ़ाओ'],'Use your whole arm':['','Poora arm use karo','पूरा हाथ चलाओ'],
'Relax your shoulders':['','Shoulders relax rakho','कंधे ढीले रखो'],'Slow and easy':['','Slow aur aaram se','धीरे और आराम से'],
/* Masti Run */
'Masti Run':['','Masti Run'],'New game':['','Naya game'],'Only on FitMasti':['','Sirf FitMasti par'],
'Run, jump and dodge down the road':['Run, jump, sidestep and duck in one workout','Run, jump, sidestep aur duck, ek hi workout mein'],
'Run on the spot. Jump the hurdles and step sideways to dodge':['Run on the spot. Jump over the hurdles, step sideways past the blocks','Apni jagah par run karo. Hurdles par jump, blocks se side step','अपनी जगह पर रन करो। हर्डल पर जंप, ब्लॉक से साइड स्टेप'],
'Run on the spot. The faster your feet, the faster you go':['Run on the spot. Quicker steps mean more speed','Apni jagah par run karo. Feet jitne fast, speed utni zyada'],
'Jump over the hurdles with both feet':['Jump over the hurdles. Take off and land with both feet','Hurdles par dono feet se jump karo, soft landing'],
'Step or lean to the side to change lane. Come back to the middle after':['Take one step to the side to change lane, then come back to the middle','Lane change ke liye ek side step lo, phir center mein wapas aao'],
'Duck under the banners, and sprint when the road is clear':['Squat under the banners, and sprint when the road is clear','Banner aaye toh squat karo. Road clear ho toh sprint'],
'Step left':['','Left step','लेफ़्ट स्टेप'],'Step right':['','Right step','राइट स्टेप'],'⬅ Step left':['','⬅ Left step'],'Step right ➜':['','Right step ➜'],'Get ready to jump':['','Jump ke liye ready'],'Get ready to duck':['','Duck ke liye ready'],'Good! Stay there':['Good. Stay there','Good. Yahin raho'],
'Sprint':['','Sprint'],'Sprint! Run as fast as you can':['Sprint. Top speed','Sprint. Full speed','स्प्रिंट। फ़ुल स्पीड'],'New place! Keep running':['Next stretch. Keep running','Naya road. Run karte raho','नया रोड। रन करते रहो'],
'Run on the spot':['','Apni jagah par run karo'],'Run on the spot! Lift your knees':['Run on the spot. Lift your knees','Apni jagah par run karo. Knees up','अपनी जगह पर रन करो। नीज़ अप'],
'Green Valley':['','Green Valley'],'Sunny Beach':['','Sunny Beach'],'Night City':['','Night City'],'Star Land':['Hill Road','Hill Road'],'Meters':['','Meter'],'Dodged':['Cleared','Clear kiye'],
/* cards */
'Jump to bounce the bunny':['Steady jumps for 45 seconds','45 second non-stop jumps'],'Skip the swinging rope':['Jump rope, no rope needed','Jump rope, bina rope ke'],
'Run fast, win the race':['Three short sprints on the spot','Ek hi jagah par 3 chhoti sprints'],'Squat to fuel the rocket':['One minute of counted squats','1 minute squats, ginti ke saath'],
'Hop side to side':['Side-to-side hops','Left-right hops'],'Make the shape in time':['Match each shape in time','Time par har shape banao'],
'Pop pop pop':['Reach and tap in every direction','Har direction mein stretch aur touch'],'Hit the glowing spots':['Quick reactions, head to toe','Head to toe, quick reaction'],
'Wipe the window clean':['Big arm sweeps, top to bottom','Top se bottom, bade arm sweeps'],'Hands up, kite up':['Raise and lower your arms','Arms up, arms down'],
'Tilt your head to water':['Slow neck tilts, side to side','Slow neck tilts, left aur right'],'Copy the cartoon poses':['Hold each pose before time runs out','Time rehte har pose banao'],
'Fist, open hand or two fingers':['A quick hand break, first to 3','Quick hand break, first to 3'],'Only move when Kiwi says':['Listen first, then move','Pehle suno, phir move karo'],'Kiwi Says':['','Kiwi Says'],"Kiwi didn't say":['','Kiwi ne bola hi nahi','कीवी ने बोला ही नहीं'],
'Copy Coach Kiwi, 5 easy moves':['Five easy moves to loosen up','Body kholne ke 5 easy moves'],'Jacks, rope jumps and a star':['Jacks, squats and rope jumps','Jacks, squats aur rope jumps'],
'Sit and stretch with Coach':['Seated stretches for a desk break','Desk break ke liye seated stretch'],'Dance with Coach Kiwi in neon lights':['Follow the coach, on the beat','Beat par coach ke saath dance'],
/* what to do, spoken before each game */
'Jump! The bunny on your head bounces with you':['Jump at a steady pace. The bunny shows how high you go','Steady pace mein jump karo. Bunny dikhayega aap kitna high gaye','एक पेस में जंप करो। बनी दिखाएगा आप कितना ऊपर गए'],
'The rope swings round. Jump each time it gets to your feet':['Jump each time the rope reaches your feet. Small jumps are enough','Rope feet ke paas aaye toh jump karo. Small jumps bhi chalenge','रस्सी पैरों तक आए तो जंप करो। छोटे जंप्स काफ़ी हैं'],
'Run on the spot. Beat each friend to the flag':['Run on the spot. Three short sprints, with a rest in between','Apni jagah par run karo. 3 chhoti sprints, beech mein break','अपनी जगह पर दौड़ो। तीन छोटी स्प्रिंट्स, बीच में आराम'],
'Squat down low, then stand up. Fill the rocket':['Feet shoulder-width apart. Squat down, then stand tall. Six squats make a set','Feet shoulder-width open. Down jao, phir straight khade ho jao. 6 squats ka ek set','पैर कंधों जितने खुले रखो। नीचे जाओ, फिर सीधे खड़े हो जाओ। छह स्क्वॉट्स का एक सेट'],
'Move to the glowing lily pad, then jump on it':['Step across to the glowing pad, then jump on it','Glowing pad tak jao, phir us par jump karo','चमकते पैड तक जाओ, फिर उस पर जंप करो'],
'Make your body match the shape before the gate reaches you':['Match the shape with your body before the gate reaches you','Gate pahunchne se pehle body se wahi shape banao','गेट पहुँचने से पहले बॉडी से वही शेप बनाओ'],
'Pop the bubbles with your hands':['Reach out and touch each bubble with your hands','Haath stretch karke har bubble ko touch karo','हाथ बढ़ाकर हर बबल को छुओ'],
'Hit each glowing spot with the body part it shows. Duck the log and dodge the wall':['Touch each spot with the body part it shows. Duck and lean when you are told','Jo body part dikhe, usi se spot touch karo. Coach duck bole toh down jao','हर स्पॉट को दिखाए गए बॉडी पार्ट से टच करो। कहा जाए तो झुको'],
'Your hands are sponges! Wipe the messy window until it is spotless. Start at the top, the goo drips down':['Wipe the window with wide arm sweeps. Start at the top and work down','Poora arm use karke window clean karo. Top se start karo','हाथ पूरा घुमाकर खिड़की साफ़ करो। ऊपर से शुरू करके नीचे आओ'],
'Raise your hands to fly up, lower them to fly down. Grab the stars':['Raise your arms to fly up and lower them to come down. Collect the stars','Haath up toh kite up, haath down toh kite down. Stars collect karo','हाथ उठाओ तो पतंग ऊपर, नीचे लाओ तो पतंग नीचे। स्टार्स पकड़ो'],
'Tilt your head slowly left and right to move the watering can':['Drop your shoulders. Tilt your head slowly from side to side','Shoulders relax karo. Neck ko slowly left aur right tilt karo','कंधे ढीले छोड़ो। सिर को धीरे धीरे लेफ़्ट और राइट झुकाओ'],
'A cartoon friend strikes a pose. Copy it before time runs out':['Copy the pose on the card and hold it before time runs out','Card wala pose banao aur time over hone se pehle hold karo','कार्ड पर दिखाया पोज़ बनाओ और टाइम ख़त्म होने से पहले होल्ड करो'],
'Rock: make a fist. Paper: open your hand. Scissors: hold up two fingers. First to 3 wins':['','Rock: fist banao. Paper: hand open. Scissors: 2 fingers. Jo pehle 3 jeete, wahi winner','स्टोन, मुट्ठी बनाओ। पेपर, हाथ खोलो। सिज़र्स, दो उँगलियाँ दिखाओ। जो पहले तीन जीते, वही विनर'],
'Do the move only if you hear "Kiwi says". If not, stay still':['Move only when you hear "Kiwi says". Otherwise, stay still','"Kiwi says" sunein tabhi move karo. Nahi toh freeze','कीवी बोले सुनें तभी मूव करो। वरना हिलो मत'],
'Watch Coach Kiwi on one side and copy the move':['Follow the coach on one side of the screen, at your own pace','Screen ki ek side coach ko dekho aur apne pace par follow karo','स्क्रीन की एक साइड कोच को देखो और अपने पेस पर फ़ॉलो करो'],
'Copy Coach Kiwi. Bigger moves, more stars':['Follow the coach. Full range, good form','Coach ko follow karo. Har move full range aur good form mein','कोच को फ़ॉलो करो। हर मूव पूरा और सही फ़ॉर्म में'],
'Sit tall and copy Coach Kiwi, nice and slow':['Sit tall and follow the coach, slowly','Straight baitho aur coach ko slowly follow karo','सीधे बैठो और आराम से कोच को फ़ॉलो करो'],
'Dance with Coach Kiwi! Copy each move on the beat and light up':['Follow each move on the beat','Beat par har step follow karo','बीट पर हर स्टेप फ़ॉलो करो'],
/* cheers */
'Boing':['Good height','Achhi height','अच्छी हाइट'],'Yay':['Nice','Badhiya','बढ़िया'],'Skip skip':['Good rhythm','Achhi rhythm','अच्छी रिदम'],'So fast':['Good pace','Badhiya speed','बढ़िया स्पीड'],'Wow':['Strong','Bahut badhiya','बहुत बढ़िया'],
'Keep going':['','Lage raho','लगे रहो'],'Oops':['Missed it','Chhoot gaya','छूट गया'],'Trip':['Missed it','Chhoot gaya','छूट गया'],'Try again':['Go again','Phir se karo','फिर से करो'],
'You win':['','Aap jeete','आप जीते'],'wins':['finished first','pehle pahuncha','पहले पहुँचा'],'Blast off':['Set complete','Set complete','एक सेट पूरा'],
'Splash':['Good landing','Achhi landing','अच्छी लैंडिंग'],'Hop':['Good','Badhiya','बढ़िया'],'Ribbit':['Nice','Badhiya','बढ़िया'],'Whoosh':['Clean','Ekdum sahi','एकदम सही'],'Magic':['Good match','Sahi shape','सही शेप'],'Bonk':['Missed','Chhoot gaya','छूट गया'],
'+3 Rainbow':['+3 bonus','+3 bonus','बोनस! तीन पॉइंट'],'Elbows join in':['Elbows added','Ab elbows bhi','अब एल्बो भी'],'Knees join in':['Knees added','Ab knees bhi','अब नीज़ भी'],'Kicks join in':['Kicks added','Ab kicks bhi','अब किक्स भी'],
'Great duck':['Good duck','Badhiya','बढ़िया'],'Super dodge':['Good dodge','Badhiya','बढ़िया'],'Bump':['Cloud hit','Cloud hit','बादल से टक्कर'],'Wheee':['Smooth','Badhiya','बढ़िया'],'So high':['Good reach','Achha stretch','अच्छा स्ट्रेच'],'Star power':['Well done','Bahut badhiya','बहुत बढ़िया'],
'Bloom':['Good','Badhiya','बढ़िया'],'So pretty':['Nice and slow','Aise hi, aaram se','ऐसे ही, आराम से'],'You nailed it':['Well held','Achha hold','अच्छा होल्ड'],'So cool':['Good balance','Achha balance','अच्छा बैलेंस'],'Wow, super':['Good control','Achha control','अच्छा कंट्रोल'],
'Too slow':['Time is up','Time over','टाइम ख़त्म'],'Great':['Good','Badhiya','बढ़िया'],'Super':['Well done','Bahut badhiya','बहुत बढ़िया'],'Good listening':['Good focus','Achha focus','अच्छा फ़ोकस'],'Target hit':['Target reached','Target complete','टारगेट पूरा'],
/* in-game words */
'Get ready':['','Taiyaar ho jao'],'Jump':['','Jump','जंप'],'Skip':['Jump','Jump'],'Super fast':['Top pace','Top speed'],'Go go go':['Pick up the pace','Thoda aur tez'],'Run':['Start running','Run karo'],'Squat DOWN':['','Squat DOWN'],
'Go this way':['','Is taraf jao'],'Hop left':['','Left mein jump','लेफ़्ट में जंप'],'Hop to the middle':['','Beech mein jump','बीच में जंप'],'Hop right':['','Right mein jump','राइट में जंप'],
'Rest a little before the next race':['Rest before the next sprint','Next sprint se pehle thoda rest karo','अगली स्प्रिंट से पहले थोड़ा आराम करो'],
'arms out':['','arms out','हाथ फैलाओ'],'DUCK down':['','DUCK down','नीचे झुको'],'Duck':['','Duck','झुको'],
'Lean to the left':['','Left mein jhuko','लेफ़्ट में झुको'],'Lean to the right':['','Right mein jhuko','राइट में झुको'],'Lean left':['','Left jhuko'],'Lean right':['','Right jhuko'],
'Oh no, a muddy window':['A muddy window','Window par keechad hai','खिड़की पर कीचड़ है'],'Brrr, a frosty window':['A frosted window','Is window par barf hai','इस खिड़की पर बर्फ़ है'],'Eww, green slime':['A slimy window','Is window par slime hai','इस खिड़की पर स्लाइम है'],'Who splashed paint here?':['A window with paint on it.','Is window par paint hai.','इस खिड़की पर पेंट है।'],
'Wipe it clean':['','Ise saaf karo','इसे साफ़ करो'],'Tilt your head':['','Head tilt karo'],
/* pose cards: plain names in place of the cartoon characters */
'Captain Zoom':['One arm up','Ek haath up'],'Mighty Max':['Arm flex','Arm flex'],'Ninja Kiko':['Knee lift','Knee lift'],'Twirly Tia':['Overhead reach','Overhead reach'],'Robo Bop':['Elbows bent','Elbows mude hue'],'Treeny':['Tree pose','Tree pose'],'Starry':['Wide star','Star pose'],'Jet Jojo':['Arms out','Arms out'],'Froggo':['Squat','Squat'],
'Fly like a superhero! One arm up high':['One arm straight up, the other down','Ek haath straight up, doosra down','एक हाथ सीधा ऊपर, दूसरा नीचे'],'Fly like a superhero':['One arm straight up','Ek haath straight up'],
'Strong arms! Show your muscles':['Flex both arms, elbows at shoulder height','Dono arms flex karo, elbows shoulder height par','दोनों हाथ फ़्लेक्स करो, एल्बो कंधे की हाइट पर'],'Strong arms':['Flex both arms','Dono arms flex karo'],
'Ninja kick! Lift one knee up':['Lift one knee and balance','Ek knee uthao aur balance karo','एक नी उठाओ और बैलेंस करो'],'Ninja kick':['Lift one knee','Ek knee uthao'],
'Ballerina! Hands together over your head':['Hands together above your head','Dono haath head ke upar jodo','दोनों हाथ सिर के ऊपर जोड़ो'],'Ballerina':['Hands together, overhead','Haath head ke upar jodo'],
'Be a robot! Elbows down, hands out front':['Elbows by your sides, forearms forward','Elbows body ke paas, hands front mein','एल्बो नीचे, हाथ आगे'],'Be a robot':['Forearms forward','Hands front mein'],
'Be a tree! Hands up together and one foot up':['Tree pose. Hands together above, one foot up','Tree pose. Haath upar jodo, ek foot up','ट्री पोज़। हाथ जोड़कर ऊपर, एक पैर उठाओ'],'Be a tree':['Tree pose','Tree pose'],
'Star jump! Arms and legs out wide':['Arms and legs out wide','Arms aur legs full open','हाथ और पैर पूरे फैलाओ'],'Star jump':['','Star jump','स्टार जंप'],
'Airplane! Arms out wide and fly':['Both arms out at shoulder height','Dono arms side mein, shoulder height par','दोनों हाथ साइड में, कंधे की हाइट पर'],'Airplane':['Both arms out','Dono arms side mein'],
'Frog squat! Get down low':['Squat down low and hold','Squat mein down jao aur hold karo','नीचे स्क्वॉट में जाओ और रुको'],'Frog squat':['Squat down low','Squat mein down jao'],
/* stone paper scissors, kiwi says */
'You':['','Aap'],'Show a hand sign':['','Hand sign dikhao'],'Oops, show me your hand sign! Let us try again':['I did not catch your hand sign. Let us go again','Hand sign clear nahi dikha. Phir se dikhao','हाथ का साइन दिखा नहीं। फिर से दिखाओ'],'Oops, tap a hand sign! Let us try again':['Tap a hand sign. Let us go again','Ek sign par tap karo. Chalo phir se','एक साइन पर टैप करो। चलो फिर से'],
'START':['','SHURU KARO'],'arms out wide':['','arms out wide','हाथ साइड में फैलाओ'],'squat down low':['','squat mein down jao','नीचे स्क्वॉट में जाओ'],'make a star':['','star pose banao','स्टार पोज़ बनाओ'],'You stayed still':['Good focus','Achha focus'],
/* follow the coach */
'Airplane arms':['Arms-out hold','Arms-out hold','हाथ साइड में होल्ड'],'Head tilts':['Neck tilts','Neck tilts','नेक टिल्ट्स'],'Shoulder shrugs':['','Shoulder shrugs','शोल्डर श्रग्स'],
'Land soft, again':['Land softly','Soft landing karo','आराम से उतरो'],'Swap legs':['','Legs switch karo','पैर बदलो'],'Jump feet out':['','Feet out karke jump','पैर खोलकर जंप'],'Feet wide':['','Feet wide','पैर खुले'],'Sit back low':['','Hips back, phir down','हिप्स पीछे, नीचे'],
'Reach to the sky':['Reach overhead','Full overhead stretch','हाथ पूरे ऊपर'],'Keep them flat':['Keep them level','Ekdum straight rakho','एकदम सीधे रखो'],'Hold it':['','Ruke raho','रुके रहो'],'Shine and hold':['Hold steady','Hold karo','होल्ड करो'],'Lean over':['','Side mein bend karo','साइड में झुको'],'Swap sides':['','Side badlo','साइड बदलो'],
'Sit tall':['','Straight baitho','सीधे बैठो'],'Slowly swap':['','Slowly change karo','धीरे से बदलो'],'Drop them down':['Let them drop','Ab dheela chhodo','अब ढीला छोड़ो'],'Tilt left':['','Left mein tilt','लेफ़्ट में झुकाओ'],'Tilt right':['','Right mein tilt','राइट में झुकाओ'],
'Watch Coach Kiwi, then copy':['Watch first, then follow','Pehle dekho, phir follow karo'],'Copy the coach':['Follow the coach','Coach ko follow karo'],'Almost':['Nearly there','Bas thoda aur'],
'Copy Coach Kiwi! You can do it':['Follow the coach. Take your time','Coach ko follow karo. Apni speed se','कोच को फ़ॉलो करो। आराम से करो'],
'Great job! Rest time. Breathe in, and breathe out':['Rest for a moment. Breathe in, and breathe out','Thoda rest karo. Breathe in, aur breathe out','थोड़ा आराम करो। साँस अंदर लो, और बाहर छोड़ो'],
'Half time! Take a little rest. Breathe in, and breathe out':['Halfway there. Short rest. Breathe in, and breathe out','Half time! Thoda rest karo. Breathe in, aur breathe out','आधा हो गया। थोड़ा आराम करो। साँस अंदर लो, और बाहर छोड़ो'],
'Rest time':['Rest','Rest'],'Tap to skip':['','Skip karne ke liye tap karo'],"Let's go":['','Chalo, start karte hain','चलो शुरू करते हैं'],
/* dance */
'Open wide, then clap':['','Arms open, phir clap','हाथ खोलो, फिर ताली'],'Flap your wings':['Arms out, then down','Arms up, phir down','हाथ ऊपर, फिर नीचे'],'Sway your arms up high':['','Arms up, aur wave karo','हाथ ऊपर करके झूमो'],'Hands up, lift your knees':['','Hands up, knees up','हाथ ऊपर, घुटने उठाओ'],
'Swing your arms side to side':['','Arms side to side swing karo','हाथ साइड टू साइड घुमाओ'],'Flex, then open wide':['','Flex karo, phir arms open','फ़्लेक्स करो, फिर हाथ खोलो'],'Punch up high, swap arms':['','Punch up, phir haath change','ऊपर पंच, हाथ बदलो'],'Clap, open, up high, clap':['','Clap, open, up, clap','ताली, खोलो, ऊपर, ताली'],
'Super dancing':['Good rhythm','Achhi rhythm','अच्छी रिदम'],'You have got the moves':['Smooth moves','Badhiya moves','बढ़िया मूव्स'],'Love that groove':['Right on the beat','Ekdum beat par','एकदम बीट पर'],'Watch me and copy':['Watch the coach and follow','Coach ko dekho aur follow karo','कोच को देखो और फ़ॉलो करो'],'What a dance':['Well danced','Bahut badhiya dance','बहुत बढ़िया डांस'],
/* camera check */
'Fit your head, hips and feet in the lines':['','Head, hips aur feet lines ke andar lao','सिर, कमर और पैर लाइन्स के अंदर लाओ'],'Fit your head and hips in the lines':['','Head aur hips lines ke andar lao','सिर और कमर लाइन्स के अंदर लाओ'],'Fit your head and shoulders in the lines':['','Head aur shoulders lines ke andar lao','सिर और कंधे लाइन्स के अंदर लाओ'],
'Hold up one hand to the camera':['','Camera ko ek hand dikhao','कैमरा को एक हाथ दिखाओ'],'Hold up one hand so I can see your fingers':['','Ek hand up karo, taaki fingers dikhein','एक हाथ ऊपर करो, ताकि उँगलियाँ दिखें'],'Great! I can see your hand':['Good. I can see your hand','Perfect. Aapka hand dikh gaya','बढ़िया। आपका हाथ दिख गया'],
"Oops! I can't see your hand. Hold it up":["I can't see your hand. Please hold it up",'Hand dikh nahi raha. Thoda up karo','हाथ दिख नहीं रहा। ऊपर करो'],"Oops, we can't see your hand! Hold it up and the game goes on":["We can't see your hand. Hold it up to continue",'Hand dikh nahi raha. Up karo, game wahin se continue hoga'],
'Skip this check':['','Yeh check skip karo'],'Small room? Play from here':['Small room? Start from here','Small room? Yahin se start karo'],"Small room? No problem! Let's play right here":['Small room? No problem. We can do this right here','Chhota kamra? Koi baat nahi. Yahin se karte hain','छोटा कमरा? कोई बात नहीं। यहीं से करते हैं'],
'The camera is blocked. Ask a grown-up to allow it in the browser settings, then try again':['The camera is blocked. Allow it in your browser settings, then try again','Camera block hai. Browser settings mein allow karo, phir try karo','कैमरा ब्लॉक है। ब्राउज़र सेटिंग्स में अलाउ करो, फिर ट्राई करो'],
'The camera did not start. Close other apps using it, then try again':['','Camera start nahi hua. Camera wali doosri apps band karo, phir try karo','कैमरा स्टार्ट नहीं हुआ। कैमरा वाली दूसरी ऐप्स बंद करो, फिर ट्राई करो'],
"It's too dark. Turn on a light or face a window":['','Room mein light kam hai. Light on karo ya window ki taraf face karo','अंधेरा ज़्यादा है। लाइट ऑन करो या खिड़की की तरफ़ मुँह करो'],"We can't see you yet. Stand in front of the camera":['','Aap abhi dikh nahi rahe. Camera ke saamne aao','आप अभी दिख नहीं रहे। कैमरा के सामने आओ'],
'Move so we can see your whole head':['','Thoda move karo, taaki poora head dikhe','थोड़ा हिलो, ताकि पूरा सिर दिखे'],'Step back a bit more so we can see your feet':['','Thoda aur peeche jao, taaki feet dikhein','थोड़ा और पीछे जाओ, ताकि पैर दिखें'],'Sit back so we can see your shoulders':['','Thoda peeche baitho, taaki shoulders dikhein','थोड़ा पीछे बैठो, ताकि कंधे दिखें'],'Step back so we can see your hips':['','Thoda peeche jao, taaki hips dikhein','थोड़ा पीछे जाओ, ताकि कमर दिखे'],
'Great! Stay still':['Good. Hold still','Perfect. Ab move mat karo','बढ़िया। अब स्थिर रहो'],'Sit so the camera sees your head and arms':['','Aise baitho ki head aur arms camera mein dikhein'],'Step back so the camera sees you from head to feet':['','Peeche jao, taaki head to feet dikhein'],'Sit back a little so I can see you':['','Thoda peeche baitho, taaki aap dikhein'],'Step back so I can see all of you':['','Thoda peeche jao, taaki aap poore dikhein'],
"Oops! I can't see you. Step back in":["I can't see you. Please step back in",'Aap dikh nahi rahe. Frame mein wapas aao','आप दिख नहीं रहे। वापस सामने आओ'],"Oops, we can't see you! Step back in and the game goes on":["We can't see you. Step back in to continue",'Aap dikh nahi rahe. Frame mein aao, game wahin se continue hoga'],"Take a little break. Tap Resume when you're ready":["Take a moment. Tap Resume when you're ready",'Thoda break lo. Ready hon toh Resume tap karo'],
'Play without camera':['','Bina camera khelo'],'Use the camera':['','Camera use karo'],
/* game page */
'Follow the coach':['Guided movement','Guided movement'],'Sit & play':['Desk & chair','Desk aur chair'],'Get up & play':['Standing','Khade hokar'],'Play sitting down':['Seated','Seated'],'Seated version':['Works seated too','Seated bhi kar sakte hain'],'Easy on your body':['Low impact','Low impact'],
'Until 3 bonks':['Until 3 misses','3 miss hone tak'],'First to 3 wins':['','Pehle 3 jeeto'],'Until 3 hearts are gone':['Until 3 misses','3 miss hone tak'],
'Stand where the camera sees you from head to feet':['','Aise khade raho ki camera mein head to feet dikhein'],
'Jump again quickly to build a combo':['Keep a steady rhythm to build a combo','Rhythm banaye rakho, combo badhega'],'Run on the spot. Faster feet make you run faster':['Run on the spot. Quicker steps mean more speed','Apni jagah par run karo. Feet jitne fast, speed utni zyada'],'Beat the turtle, the bunny and the cheetah to the flag':['Each sprint is a little faster than the last. Rest in between','Har sprint pehle se thodi fast hai. Beech mein rest karo'],
'Squat down low, then stand up tall':['Sit back and down, chest up, then stand tall','Hips back, chest up, down jao, phir straight khade ho jao'],'Six squats fill the rocket. Blast off to a new planet':['Six squats make a set and launch the rocket','6 squats ka ek set, aur rocket launch'],
'Step sideways to the glowing lily pad':['Step sideways to the glowing pad','Side step karke glowing pad tak jao'],'Jump on it to make the frog hop':['Jump, land softly and go to the next one','Jump karo, soft landing, phir next pad par jao'],
'A magic gate flies at you with a shape inside':['A gate comes towards you with a shape inside','Ek gate aapki taraf aayega, uske andar ek shape hoga'],'Make that shape with your body before it reaches you':['Make that shape before it reaches you','Gate pahunchne se pehle wahi shape banao'],
'Stand where the camera sees you. Step back to unlock more moves':['Stand where the camera sees you. Step back to add knees and kicks','Camera ke saamne khade raho. Peeche jaane par knees aur kicks bhi add honge'],'Glowing spots pop up. Hit each one with the body part it shows: hand, head, elbow, knee or foot':['Touch each spot with the body part it shows: hand, head, elbow, knee or foot','Jo body part dikhe, usi se spot touch karo: hand, head, elbow, knee ya foot'],'Duck under the log and lean away from the wall. Hit spots in a row for a big combo':['Duck or lean when you are told. Hits in a row build your score','Coach bole toh duck ya lean karo. Hits in a row se score badhega'],
'Stand or sit where the camera sees your head and arms':['','Standing ya seated, bas head aur arms camera mein dikhein'],'A messy window covers you. Your hands are sponges: wipe, wipe, wipe':['A window covers the screen. Your hands wipe it clean','Screen par ek window hai. Haathon se clean karo'],'Clean from the top because the goo drips down. Make it spotless for bonus points':['Work from the top down, with wide sweeps of the arm','Top se bottom, poora arm use karke clean karo'],
'Bubbles float up around you':['','Aapke aas paas bubbles aayenge'],'Touch them with your hands to pop them':['Reach out and touch them, using both arms','Dono arms stretch karke unhein touch karo'],
'Sit where the camera sees your head and arms':['','Aise baitho ki head aur arms camera mein dikhein'],'Raise your hands to fly the kite up. Lower them to bring it down':['Raise your arms to fly the kite up. Lower them to bring it down','Arms up toh kite up. Arms down toh kite down'],'Catch stars and dodge the grumpy clouds':['Collect the stars and avoid the clouds','Stars collect karo aur clouds se bacho'],
'Sit tall where the camera sees your face':['','Straight baitho, face camera mein dikhna chahiye'],'Water each sleepy flower until it blooms':['Hold each tilt until the flower opens','Phool khilne tak har tilt mein ruko'],
'A jump rope swings around you. Your hands hold it':['A virtual rope swings around you','Aapke around ek virtual rope ghoomegi'],"Jump each time the rope gets to your feet. Don't trip":['Jump each time it reaches your feet. Small, light jumps','Feet ke paas aaye toh jump karo. Small, light jumps'],
'A cartoon friend strikes a pose: superhero, ninja, robot, ballerina and more':['A card shows the next pose: tree, squat, star, arm flex and more','Card par agla pose dikhega: tree, squat, star, arm flex aur bhi'],'Copy it fast! Quicker copies get more points':['Copy it and hold. Quicker copies score more','Copy karo aur hold karo. Jitna jaldi, utna zyada score'],
'Sit where the camera sees your hand':['','Aise baitho ki hand camera mein dikhe'],'Rock: make a fist. Paper: open your hand. Scissors: hold up two fingers':['','Rock: fist banao. Paper: hand open. Scissors: 2 fingers'],'Make your hand sign when Kiwi says "Shoot!" and see who wins':['','Kiwi "Shoot!" bole tab hand sign banao, phir dekho kaun jeeta'],
'Kiwi tells you a move. Listen carefully':['The coach calls a move. Listen carefully','Coach ek move batayenge. Dhyaan se suno'],'Only do it if Kiwi says "Kiwi says". If not, stay still':['Do it only if you hear "Kiwi says". Otherwise, stay still','"Kiwi says" sunein tabhi karo. Nahi toh freeze'],
'Stand where the camera sees your head, arms and hips':['','Aise khade raho ki head, arms aur hips camera mein dikhein'],'Coach Kiwi dances on one side. Copy each move on the beat':['The coach dances on one side. Follow each move on the beat','Ek side coach dance karenge. Beat par har step follow karo'],'Your body lights up in neon colors. Stay on the beat for a big streak':['Your outline lights up. Stay on the beat to build a streak','Aapki outline chamkegi. Beat par raho, streak badhegi'],
'Coach Kiwi shows each move on one side of the screen':['The coach shows each move on one side of the screen','Coach screen ki ek side har move dikhayenge'],'Copy the coach. Stay in sync for more stars':['Follow at your own pace and stay in sync','Apne pace par follow karo aur saath bane raho'],'Copy the coach. Big moves, more stars':['Follow with full range and good form','Har move full range aur good form mein karo'],
'Sit tall where the camera sees your head and shoulders':['','Straight baitho, head aur shoulders camera mein dikhein'],'Coach Kiwi shows each stretch':['The coach shows each stretch','Coach har stretch dikhayenge'],'Copy slowly and stay in sync':['Move slowly. Stop if anything hurts','Slowly karo. Pain ho toh stop karo'],
'Watch how to play':['Watch how it works','Video mein dekho'],'New here? Watch how it works':['','Naye hain? Dekho yeh kaise chalta hai'],'How to play FitMasti':['How FitMasti works','FitMasti kaise chalta hai'],
/* results */
'Good try':['Session complete','Session complete','सेशन पूरा हुआ'],'Great job':['Good session','Achha session','अच्छा सेशन'],'Super star':['Excellent session','Shaandaar session','शानदार सेशन'],'That is your best ever':['New personal best','Yeh aapka naya personal best hai','यह आपका नया पर्सनल बेस्ट है'],
'Trips':['Misses','Kitni baar chhoota'],'Planets':['Sets','Sets'],'Windows cleaned':['Windows','Windows'],'Spots wiped':['Area covered','Kitna area'],'Neck moves':['Pace','Pace'],'lots':['steady','aaram se'],'Hearts left':['Chances left','Bache chances'],
/* home, players, sound */
'Hi! Ready to move?':['Ready to move?','Ready to move?'],'Pick a game. Your camera sees you move':['Pick a game or a stretch. Your camera counts the reps','Game ya stretch select karo. Reps camera count karega'],'Add player':['Add your name','Naam add karo'],'My week':['Your week','Aapka hafta'],'Games':['Sessions','Sessions'],
'No games yet. Pick one above':['No sessions yet. Pick one above','Abhi koi session nahi. Upar se ek select karo'],'Turn sound off':['','Awaaz band karo'],'Turn sound on':['','Awaaz chalu karo'],
"Welcome to FitMasti! Pick a game and let's move":['Welcome to FitMasti. Pick a session to begin','Welcome to FitMasti. Session select karo aur start ho jao','फ़िट मस्ती में आपका स्वागत है। सेशन चुनो और शुरू करो'],'Yay! FitMasti is on your home screen':['FitMasti is on your home screen','FitMasti ab aapki home screen par hai','फ़िट मस्ती अब आपकी होम स्क्रीन पर है'],
'Scroll down and tap <b>Add to Home Screen</b>':['','Neeche scroll karke <b>Add to Home Screen</b> tap karo'],'Tap <b>Add</b>. Now find FitMasti on your home screen':['','<b>Add</b> tap karo. Ab FitMasti aapki home screen par milega'],
'Tap the browser menu <b>⋮</b> at the top right':['','Upar right mein browser menu <b>⋮</b> tap karo'],'Tap <b>Install app</b> or <b>Add to Home screen</b>':['','<b>Install app</b> ya <b>Add to Home screen</b> tap karo'],'Tap <b>Install</b> or <b>Add</b>. Now find FitMasti on your home screen':['','<b>Install</b> ya <b>Add</b> tap karo. Ab FitMasti aapki home screen par milega'],
'Your name':['','Aapka naam'],'Active minutes':['','Active minutes'],'Day streak':['','Day streak'],'Choose a mode':['','Mode select karo'],'Choose your coach':['','Apna coach select karo'],
/* routines */
'Chair Stretch':['Desk Reset','Desk Reset','डेस्क रीसेट'],'Zoom Zoom':['Express Cardio & Legs','Express Cardio aur Legs','एक्सप्रेस कार्डियो और लेग्स'],'Big Adventure':['Full-Body Session','Full-Body Session','फ़ुल बॉडी सेशन'],
'Neck, shoulders and arms, sitting down':['All five Desk Stretch moves, from your chair','Desk Stretch ke paanchon moves, chair se hi'],'Squats, skips and quick feet':['The full warm-up, then all the Power Moves','Poora warm-up, phir saare Power Moves'],'Warm-up, jumps, dance and a cool-down':['Warm-up, Power Moves, squats, dance and Desk Stretch','Warm-up, Power Moves, squats, dance aur Desk Stretch'],
'Play standing up':['Standing','Khade hokar'],'Breathe in, and breathe out':['','Breathe in, aur breathe out','साँस अंदर लो, और बाहर छोड़ो'],'You did it all':['Good work today','Aaj achhi mehnat ki','आज अच्छी मेहनत की'],'Now drink some water':['Take a sip of water','Thoda paani pi lo','थोड़ा पानी पी लो']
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
 [/^(\d+) in a row!$/i,m=>`${m[1]} in a row`],[/^\d+ m$/,m=>m[0]],
 [/^(\d+) days in a row! Keep it going\.$/i,m=>`${m[1]}-day streak. Keep it going.`]
];
// Grown-up line -> Hinglish [shown, spoken]
const HP=[
 [/^Kiwi says: (.+)!$/i,(m,t)=>[`Kiwi says: ${t(m[1])}!`]],
 [/^Hi (.+?)! Let's start (.+?)\. First, (.+?)\.?$/i,(m,t)=>[`Hi ${pal(m[1],t)}! ${t(m[2])} start karte hain. Pehle, ${t(m[3])}.`,`हाय ${pal(m[1],t)}! ${t(m[2])} शुरू करते हैं। पहले, ${t(m[3])}।`]],
 [/^Hi (.+?)! Let's start (.+?)\. (.+)$/i,(m,t)=>[`Hi ${pal(m[1],t)}! ${t(m[2])} start karte hain. ${t(m[3])}`,`हाय ${pal(m[1],t)}! ${t(m[2])} शुरू करते हैं। ${t(m[3])}`]],
 [/^Hi (.+?)! Ready to move\?$/i,m=>[`Hi ${m[1]}! Ready to move?`]],
 [/^Next sprint$/i,()=>['Next sprint','अगली स्प्रिंट']],[/^Sprint (\d+)(?: of (\d+))?$/i,m=>[`Sprint ${m[1]}${m[2]?' / '+m[2]:''}`]],[/^Sets: (\d+)$/i,m=>[`Sets: ${m[1]}`]],
 [/^Window clear\. \+(\d+)$/i,m=>[`Window clean. +${m[1]}`,`खिड़की साफ़। ${m[1]} पॉइंट।`]],
 [/^(\d+) done$/i,m=>[`${m[1]} done`,`${m[1]} पूरे`]],[/^(\d+) in a row$/i,m=>[`${m[1]} in a row`,`लगातार ${m[1]}`]],
 [/^Your score is (\d+)\.$/i,m=>[`Aapka score hai ${m[1]}.`,`आपका स्कोर है ${m[1]}।`]],
 [/^(\d+) seconds left\.$/i,m=>[`Bas ${m[1]} second aur.`,`बस ${m[1]} सेकंड और।`]],
 [/^(\d+)-day streak\.( Keep it going\.)?$/i,m=>[`${m[1]} din ki streak.${m[2]?' Aise hi lage raho.':''}`]],
 [/^New personal best, ([^.]+)\.$/i,m=>[`${m[1]}, yeh aapka naya personal best hai.`]],[/^Your best: (\S+)\.$/i,m=>[`Aapka best: ${m[1]}.`]],[/^(\d+:\d\d) of active time\.$/i,m=>[`Active time ${m[1]}.`]],
 [/^(\w+) beats (\w+)! You win[.!]$/i,(m,t)=>[`${t(m[1])} ne ${t(m[2])} ko haraya! You win!`,`${t(m[1])} ने ${t(m[2])} को हराया! आप जीते!`]],
 [/^You (\d+) · Kiwi (\d+)$/i,m=>[`Aap ${m[1]} · Kiwi ${m[2]}`]],
 [/^Tap again to remove (.+)$/i,m=>[`${m[1]} ko remove karne ke liye phir se tap karo`]],[/^Remove (.+)$/i,m=>[`${m[1]} ko hatao`]],
 [/^Tap the Share button (.+) at the bottom \(or top\) of Safari\.$/i,m=>[`Safari mein neeche (ya upar) Share button ${m[1]} tap karo.`]]
];
const pal=(n,t)=>n==='friend'?t(n):n;

/* page HTML of index.html: 'Kid block': ['Grown-up block, or '' to keep it', 'Hinglish'] */
const PAGE={
'<b>Install FitMasti on your device</b><small>It works like an app. One tap and you are playing!</small>':['<b>Install FitMasti on your device</b><small>It works like an app. One tap to your next break.</small>','<b>FitMasti ko apne device par install karein</b><small>Bilkul app jaisa chalta hai. Agla break bas ek tap door.</small>'],
'📱💻 Works on mobile, tablet and laptop':['','📱💻 Mobile, tablet aur laptop, sab par chalta hai'],
'Your body is the controller!':['Your body is the controller.','Aapki body hi controller hai.'],
'Fun fitness games you play with your body!':['Fun fitness games you play with your body.','Fitness bhi, masti bhi. Body se kheliye.'],
'Your body is the controller. Just you and your camera.':['Home workouts with no equipment. Just you and your camera.','Bina equipment ka home workout. Bas aap aur aapka camera.'],
'Jump, squat, dodge and dance: your camera sees your moves in real time and the game moves with you. Free exercise games for kids and quick home workouts for grown-ups.':['Short, camera-tracked workouts and desk stretches that play like a game. Your camera counts the reps in real time. Free, with no sign-up.','Short workouts aur desk stretches, bilkul game jaise. Camera real time mein aapke reps count karta hai. Free hai, no sign-up.'],
'Motion games that make fitness fun, for kids and grown-ups':['Home workouts and desk stretches that play like a game','Home workouts aur desk stretches, bilkul game jaise'],
'FitMasti turns any phone, tablet or laptop into a <b>motion game console</b>. Using <b>real-time body tracking</b> through the camera, kids skip a virtual rope, copy a coach, strike superhero poses and play <b>Rock Paper Scissors with real hand signs</b>. It is free and needs no equipment. Looking for <b>exercise games for kids at home</b>, <b>workout games for adults</b>, a <b>home workout with no equipment</b> or <b>PE games for school</b>? You are in the right place!':['FitMasti turns any phone, tablet or laptop into a <b>motion game console</b>. The camera follows your movement in real time and counts squats, jumps, skips and stretches. Use it for a quick <b>home workout</b>, a <b>dance workout</b> or a stretch break at your desk. It is free and needs no equipment.','FitMasti kisi bhi phone, tablet ya laptop ko <b>motion game console</b> bana deta hai. Camera real time mein aapke moves dekhta hai aur squats, jumps, skips aur stretches count karta hai. Quick <b>home workout</b>, <b>dance workout</b> ya desk par stretch break, sab ho jaata hai. Free hai aur koi equipment nahi chahiye.'],
'▶ Start playing':['▶ Start a session','▶ Session start karo'],
'🎬 Watch the FitMasti film &amp; meet the developer':['','🎬 FitMasti ki film dekho aur developer se milo'],
'<b>👨‍👩‍👧</b><h4>One game, the whole family</h4><p>Kid mode or Grown-up mode: same games, your own style. Switch any time!</p>':['<b>👨‍👩‍👧</b><h4>One device, the whole family</h4><p>Each player keeps their own mode, scores and progress. Switch any time.</p>','<b>👨‍👩‍👧</b><h4>Ek device, poori family</h4><p>Har player ka apna mode, score aur progress. Jab chahein badlo.</p>'],
'<b>💪</b><h4>Fit with masti</h4><p>Short, silly games that work your heart, legs and arms.</p>':['<b>⏱️</b><h4>Fits into your day</h4><p>Most sessions take a minute or two, standing or at your desk.</p>','<b>⏱️</b><h4>Daily routine mein easily fit</h4><p>Zyadatar sessions 1-2 minute ke hain, standing ya desk par.</p>'],
'<b>🔒</b><h4>Safe and private</h4><p>Camera video stays on your device. It is never recorded or sent.</p>':['<b>🔒</b><h4>Private by design</h4><p>Camera video stays on your device. It is never recorded or sent.</p>','<b>🔒</b><h4>100% private</h4><p>Camera ka video aapke device par hi rehta hai. Na record hota hai, na kahin jaata hai.</p>'],
'<h3>New game</h3><span>only on FitMasti</span>':['','<h3>Naya game</h3><span>sirf FitMasti par</span>'],
'<h3>Play a routine</h3><span>a few games in a row, the coach leads the way</span>':['<h3>Guided routines</h3><span>pick the time you have</span>','<h3>Guided routines</h3><span>jitna time ho, utna chuno</span>'],'What is in it':['The plan','Plan'],
'Tap a game to see how to play.':['The tag on each card shows the body area it works.','Har card ka tag batata hai ki kis body area ke liye hai.'],
'<h3>Follow the coach</h3><span>copy the moves, side by side</span>':['<h3>Coach workouts</h3><span>every move shown by your coach, side by side</span>','<h3>Coach workouts</h3><span>har move coach dikhayega, saath mein karo</span>'],
'<h3>Party games</h3><span>quick, silly and super fun</span>':['<h3>Reflex &amp; family play</h3><span>quick reactions, best with company</span>','<h3>Reflex aur family play</h3><span>quick reactions, sabke saath aur mazedaar</span>'],
'<h3>Get up &amp; play</h3><span>stand where the camera sees you</span>':['<h3>Full-body cardio &amp; legs</h3><span>stand where the camera sees you</span>','<h3>Full-body cardio aur legs</h3><span>camera ke saamne khade ho jao</span>'],
'<h3>Sit &amp; play</h3><span>at your desk or on the sofa</span>':['<h3>Desk &amp; chair reset</h3><span>from your chair or sofa</span>','<h3>Desk aur chair reset</h3><span>chair ya sofa se hi</span>'],
'My last games':['Recent sessions','Pichhle sessions'],
'Take a breather.':['','Thoda saans lo.'],'Check my spot':['Check my position','Position check karo'],'Leave game':['End session','Session end karo'],
'Leave this game?':['End this session?','Session end karna hai?'],"Your points from this game won't be saved.":["This session won't be saved.",'Yeh session save nahi hoga.'],'Keep playing':['Keep going','Jaari rakho'],'Leave':['End','End karo'],
'How to play':['How it works','Kaise karna hai'],'▶ PLAY':['▶ START','▶ SHURU KIJIYE'],
'Add to Home screen':['','Home screen par lagao'],'Got it!':['Got it','Theek hai'],
'Let the camera see you move':['Allow the camera to begin','Start karne ke liye camera allow karo'],'The video stays on this device. It is never saved or sent anywhere. Your browser will ask you next.':['','Video isi device par rehta hai. Na save hota hai, na kahin jaata hai. Ab browser aapse permission maangega.'],"Okay, let's go!":['Continue','Aage badho'],
'Who is playing?':['Who is moving today?','Aaj kaun play kar raha hai?'],'Add':['','Jodo'],'Remove this player':['','Is player ko hatao'],
'Play again':['Go again','Phir se karo'],'More games':['Back to home','Home par jao']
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
