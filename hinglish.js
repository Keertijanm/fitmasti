/* FitMasti language switch: English (as written in the pages) or Hinglish.
   The pages stay in English. In Hinglish mode every line is looked up here just before it is shown or spoken.
   W: 'English line': ['Hinglish shown on screen', 'same line in Hindi script, for a Hindi voice']
   H: bigger blocks of page HTML, shown only.  P: lines with names or numbers in them.
   Keys ignore capitals and a final . ! or … (it is added back). */
(()=>{
const W={
/* games */
'POW':'DHISHUM','BAM':'DHAAM','WHAM':'DHAPPAK','BOOM':'DHADAAM','KAPOW':'DHISHKIYAAON','POP':'PHATAK',
'Masti Run':['Masti Run','मस्ती रन'],'New game':'Naya game','Only on FitMasti':'Sirf FitMasti par','90 seconds':'90 second',
'Run, jump and dodge down the road':'Road par daudo, koodo aur bacho','Run on the spot. Jump the hurdles and step sideways to dodge':['Apni jagah par daudo. Hurdle aaye toh koodo, aur side mein hatkar bacho','अपनी जगह पर दौड़ो। हर्डल आए तो कूदो, और साइड में हटकर बचो'],
'Run on the spot. The faster your feet, the faster you go':'Apni jagah par daudo. Pair jitne tez, speed utni zyada','Jump over the hurdles with both feet':'Hurdle aaye toh dono pairon se koodo','Step or lean to the side to change lane. Come back to the middle after':'Lane badalne ke liye side mein ek kadam lo ya jhuko. Phir beech mein wapas aao','Duck under the banners, and sprint when the road is clear':'Banner ke neeche jhuko, aur road khaali ho toh full speed mein bhaago',
'Step left':['Left mein hato','लेफ़्ट में हटो'],'Step right':['Right mein hato','राइट में हटो'],'⬅ Step left':'⬅ Left mein','Step right ➜':'Right mein ➜','Get ready to jump':'Koodne ke liye ready','Get ready to duck':'Jhukne ke liye ready','Good! Stay there':'Badhiya! Yahin raho',
'Sprint':['Full speed','फ़ुल स्पीड'],'Sprint! Run as fast as you can':['Full speed! Jitna tez ho sake bhaago','फ़ुल स्पीड! जितना तेज़ हो सके भागो'],'New place! Keep running':['Nayi jagah! Bhaagte raho','नई जगह! भागते रहो'],'Run on the spot':'Apni jagah par daudo','Run on the spot! Lift your knees':['Apni jagah par daudo! Ghutne upar','अपनी जगह पर दौड़ो! घुटने ऊपर'],
'Green Valley':['Green Valley','ग्रीन वैली'],'Sunny Beach':['Sunny Beach','सनी बीच'],'Night City':['Night City','नाइट सिटी'],'Star Land':['Star Land','स्टार लैंड'],'Meters':'Meter','Dodged':'Kitne bache',
'Bunny Bounce':['Bunny Bounce','बनी बाउंस'],'Rope Skip':['Rope Skip','रोप स्किप'],'Turbo Feet':['Turbo Feet','टर्बो फ़ीट'],'Rocket Squat':['Rocket Squat','रॉकेट स्क्वॉट'],
'Puddle Hop':['Puddle Hop','पडल हॉप'],'Magic Gates':['Magic Gates','मैजिक गेट्स'],'Bubble Pop':['Bubble Pop','बबल पॉप'],'Ninja Spots':['Ninja Spots','निंजा स्पॉट्स'],
'Window Wash':['Window Wash','विंडो वॉश'],'Kite Flyer':['Kite Flyer','काइट फ़्लायर'],'Tilt Garden':['Tilt Garden','टिल्ट गार्डन'],'Pose Party':['Pose Party','पोज़ पार्टी'],
'Rock Paper Scissors':['Stone Paper Scissors','स्टोन पेपर सिज़र्स'],'Kiwi Says':['Kiwi Bole','कीवी बोले'],'Warm-up with Coach':['Coach ke saath Warm-up','कोच के साथ वॉर्म अप'],
'Power Moves':['Power Moves','पावर मूव्स'],'Desk Stretch':['Desk Stretch','डेस्क स्ट्रेच'],
'Jump to bounce the bunny':'Koodo aur bunny ko uchhaalo','Skip the swinging rope':'Rassi aaye toh kood jao','Run fast, win the race':'Tez bhaago, race jeeto',
'Squat to fuel the rocket':'Squat karke rocket mein fuel bharo','Hop side to side':'Idhar koodo, udhar koodo','Make the shape in time':'Time par shape banao',
'Pop pop pop':'Bubbles phodo, phat phat phat','Hit the glowing spots':'Chamakte spots ko touch karo','Wipe the window clean':'Khidki chamka do',
'Hands up, kite up':'Haath upar, patang upar','Tilt your head to water':'Sir jhukao, paani daalo','Copy the cartoon poses':'Cartoon jaisa pose banao',
'Fist, open hand or two fingers':'Mutthi, khula haath ya do ungliyan','Only move when Kiwi says':'Kiwi bole tabhi hilna','Copy Coach Kiwi, 5 easy moves':'Coach Kiwi ko copy karo, 5 easy moves',
'Jacks, rope jumps and a star':'Jumping jacks, rassi aur ek star','Sit and stretch with Coach':'Baithe baithe Coach ke saath stretch',
/* how to play, spoken before each game */
'Jump! The bunny on your head bounces with you':['Kood jao! Sir par baitha bunny bhi tumhare saath uchhlega','कूद जाओ! सिर पर बैठा बनी भी तुम्हारे साथ उछलेगा'],
'The rope swings round. Jump each time it gets to your feet':['Rassi ghoom rahi hai. Jaise hi pairon ke paas aaye, kood jao','रस्सी घूम रही है। जैसे ही पैरों के पास आए, कूद जाओ'],
'Run on the spot. Beat each friend to the flag':['Apni jagah par daudo aur sabse pehle flag tak pahuncho','अपनी जगह पर दौड़ो और सबसे पहले फ़्लैग तक पहुँचो'],
'Squat down low, then stand up. Fill the rocket':['Neeche baitho, phir khade ho jao. Rocket ka tank full karo','नीचे बैठो, फिर खड़े हो जाओ। रॉकेट का टैंक फ़ुल करो'],
'Move to the glowing lily pad, then jump on it':['Chamakte patte ke paas jao, phir us par kood jao','चमकते पत्ते के पास जाओ, फिर उस पर कूद जाओ'],
'Make your body match the shape before the gate reaches you':['Gate paas aane se pehle body se waisa hi shape banao','गेट पास आने से पहले बॉडी से वैसा ही शेप बनाओ'],
'Pop the bubbles with your hands':['Haathon se bubbles phodo','हाथों से बबल्स फोड़ो'],
'Hit each glowing spot with the body part it shows. Duck the log and dodge the wall':['Spot par jo body part dikhe, usi se touch karo. Log aaye toh jhuko, wall aaye toh bacho','स्पॉट पर जो बॉडी पार्ट दिखे, उसी से टच करो। लट्ठा आए तो झुको, दीवार आए तो बचो'],
'Your hands are sponges! Wipe the messy window until it is spotless. Start at the top, the goo drips down':['Tumhare haath hain sponge! Gandi khidki ko ragad ragad kar chamka do. Upar se shuru karo, gandagi neeche tapakti hai','तुम्हारे हाथ हैं स्पंज! गंदी खिड़की को रगड़ रगड़ कर चमका दो। ऊपर से शुरू करो, गंदगी नीचे टपकती है'],
'Raise your hands to fly up, lower them to fly down. Grab the stars':['Haath upar toh patang upar, haath neeche toh patang neeche. Stars pakdo','हाथ ऊपर तो पतंग ऊपर, हाथ नीचे तो पतंग नीचे। स्टार्स पकड़ो'],
'Tilt your head slowly left and right to move the watering can':['Sir ko dheere dheere left aur right jhukao, paani ka can chalega','सिर को धीरे धीरे लेफ़्ट और राइट झुकाओ, पानी का कैन चलेगा'],
'A cartoon friend strikes a pose. Copy it before time runs out':['Cartoon dost ek pose banayega. Time khatam hone se pehle copy karo','कार्टून दोस्त एक पोज़ बनाएगा। टाइम ख़त्म होने से पहले कॉपी करो'],
'Rock: make a fist. Paper: open your hand. Scissors: hold up two fingers. First to 3 wins':['Stone: mutthi banao. Paper: haath kholo. Scissors: do ungliyan dikhao. Jo pehle 3 jeete, wahi winner','स्टोन, मुट्ठी बनाओ। पेपर, हाथ खोलो। सिज़र्स, दो उँगलियाँ दिखाओ। जो पहले तीन जीते, वही विनर'],
'Do the move only if you hear "Kiwi says". If not, stay still':['"Kiwi bole" suno, tabhi move karo. Nahi suna? Toh statue ban jao','कीवी बोले सुनो, तभी मूव करो। नहीं सुना? तो स्टैचू बन जाओ'],
'Watch Coach Kiwi on one side and copy the move':['Ek side Coach Kiwi ko dekho aur waisa hi karo','एक साइड कोच कीवी को देखो और वैसा ही करो'],
'Copy Coach Kiwi. Bigger moves, more stars':['Coach Kiwi ko copy karo. Jitne bade moves, utne zyada stars','कोच कीवी को कॉपी करो। जितने बड़े मूव्स, उतने ज़्यादा स्टार्स'],
'Sit tall and copy Coach Kiwi, nice and slow':['Seedhe baitho aur aaram se Coach Kiwi ko copy karo','सीधे बैठो और आराम से कोच कीवी को कॉपी करो'],
/* big screen */
'Raise both hands to play again':['Phir se khelne ke liye dono haath upar karo','फिर से खेलने के लिए दोनों हाथ ऊपर करो'],
/* speed */
'Slow':'Dheere','Medium':'Medium','Normal':'Normal',
/* dance party */
'Dance Party':['Dance Party','डांस पार्टी'],'Dance with Coach Kiwi in neon lights':'Neon lights mein Coach Kiwi ke saath naacho',
'Dance with Coach Kiwi! Copy each move on the beat and light up':['Coach Kiwi ke saath naacho! Beat par har step copy karo aur chamak jao','कोच कीवी के साथ नाचो! बीट पर हर स्टेप कॉपी करो और चमक जाओ'],
'Stand where the camera sees your head, arms and hips':'Aise khade ho ki sir, haath aur kamar camera mein dikhein','Coach Kiwi dances on one side. Copy each move on the beat':'Ek side Coach Kiwi naachegi. Beat par har step copy karo','Your body lights up in neon colors. Stay on the beat for a big streak':'Tumhari body neon rangon mein chamkegi. Beat par raho aur badi streak banao','About 1 min':'Lagbhag 1 min',
'Clap and Open':['Taali aur Khol','ताली और खोल'],'Butterfly':['Titli','तितली'],'Disco Point':['Disco Point','डिस्को पॉइंट'],'Ocean Wave':['Samundar ki Lehar','समुंदर की लहर'],'Robot Rock':['Robot Dance','रोबोट डांस'],'Bhangra Bounce':['Bhangra','भांगड़ा'],'Twist':['Twist','ट्विस्ट'],'Muscle Groove':['Muscle Dance','मसल डांस'],'Sky Punch':['Sky Punch','स्काई पंच'],'Superstar':['Superstar','सुपरस्टार'],
'Open wide, then clap':['Haath kholo, phir taali','हाथ खोलो, फिर ताली'],'Flap your wings':['Pankh hilao','पंख हिलाओ'],'Point up, then across':['Upar point, phir saamne','ऊपर पॉइंट, फिर सामने'],'Sway your arms up high':['Haath upar karke jhoomo','हाथ ऊपर करके झूमो'],'One arm up, one arm down':['Ek haath upar, ek neeche','एक हाथ ऊपर, एक नीचे'],'Hands up, lift your knees':['Haath upar, ghutne uthao','हाथ ऊपर, घुटने उठाओ'],'Swing your arms side to side':['Haath idhar udhar jhulao','हाथ इधर उधर झुलाओ'],'Flex, then open wide':['Muscles dikhao, phir haath kholo','मसल्स दिखाओ, फिर हाथ खोलो'],'Punch up high, swap arms':['Upar punch, haath badlo','ऊपर पंच, हाथ बदलो'],'Clap, open, up high, clap':['Taali, kholo, upar, taali','ताली, खोलो, ऊपर, ताली'],
'Five, six, seven, eight':['Paanch, chhe, saat, aath','पाँच, छह, सात, आठ'],'Next':'Ab aage','Super dancing':['Kya dance hai','क्या डांस है'],'You have got the moves':['Kya moves hain','क्या मूव्स हैं'],'Love that groove':['Mast naach rahe ho','मस्त नाच रहे हो'],'Watch me and copy':['Mujhe dekho aur copy karo','मुझे देखो और कॉपी करो'],'What a dance':['Kya zabardast dance','क्या ज़बरदस्त डांस'],'On the beat':'Beat par',
/* cheers and shouts */
'Boing':['Boing','बोइंग'],'Yay':['Yay','याय'],'Higher':['Aur upar','और ऊपर'],'Skip skip':['Kood kood','कूद कूद'],'So fast':['Kya speed hai','क्या स्पीड है'],'Wow':['Waah','वाह'],
'Keep going':['Lage raho','लगे रहो'],'Oops':['Arre','अरे'],'Trip':['Atak gaye','अटक गए'],'Try again':['Phir se try karo','फिर से ट्राई करो'],
'You win':['Jeet tumhari','जीत तुम्हारी'],'wins':['jeet gaya','जीत गया'],'Blast off':['Rocket udd gaya','रॉकेट उड़ गया'],'Up':['Upar','ऊपर'],'Good':['Badhiya','बढ़िया'],'Yes':['Haan, aise hi','हाँ, ऐसे ही'],'Strong':['Kya power hai','क्या पावर है'],
'Splash':['Chhapaak','छपाक'],'Hop':['Kood','कूद'],'Ribbit':['Tarr tarr','टर्र टर्र'],'Perfect':['Ekdum perfect','एकदम परफ़ेक्ट'],'Whoosh':['Whoosh','वूश'],'Magic':['Jaadu','जादू'],'Bonk':['Dhadaam','धड़ाम'],
'+3 Rainbow':['+3 Rainbow','रेनबो! तीन पॉइंट'],'Elbows join in':['Ab elbows bhi','अब एल्बो भी'],'Knees join in':['Ab knees bhi','अब नीज़ भी'],'Kicks join in':['Ab kicks bhi','अब किक्स भी'],
'Great duck':['Mast jhuke','मस्त झुके'],'Super dodge':['Kya bache','क्या बचे'],'Missed a spot':['Ek jagah reh gayi','एक जगह रह गई'],'Bump':['Takkar','टक्कर'],'Wheee':['Wheee','व्ही'],'So high':['Kitna upar','कितना ऊपर'],'Star power':['Star power','स्टार पावर'],
'Bloom':['Phool khil gaya','फूल खिल गया'],'So pretty':['Kitna sundar','कितना सुंदर'],'Perfect pose':['Perfect pose','परफ़ेक्ट पोज़'],'You nailed it':['Kamaal kar diya','कमाल कर दिया'],'So cool':['Bahut cool','बहुत कूल'],'Wow, super':['Waah, super','वाह, सुपर'],
'Too slow':['Thoda late ho gaya','थोड़ा लेट हो गया'],'Great':['Shabaash','शाबाश'],'Super':['Super','सुपर'],"Kiwi didn't say":['Kiwi ne bola hi nahi','कीवी ने बोला ही नहीं'],'Good listening':['Kya dhyaan se suna','क्या ध्यान से सुना'],
'Nice':['Mast','मस्त'],'Target hit':['Target poora','टारगेट पूरा'],'Well done':['Bahut badhiya','बहुत बढ़िया'],'Good work':['Achhi mehnat','अच्छी मेहनत'],
/* in-game words */
'Get ready':'Taiyaar ho jao','Jump':['Koodo','कूदो'],'Skip':'Koodo','Super fast':'Super fast','Fast':'Tez','Go go go':'Bhaago bhaago','Run':'Daudo','Now UP':'Ab UPAR','Squat DOWN':'Neeche BAITHO',
'Go this way':'Is taraf jao','Hop left':['Left mein koodo','लेफ़्ट में कूदो'],'Hop to the middle':['Beech mein koodo','बीच में कूदो'],'Hop right':['Right mein koodo','राइट में कूदो'],
'Rest a little before the next race':['Agli race se pehle thoda aaram kar lo','अगली रेस से पहले थोड़ा आराम कर लो'],
'Arms UP':['haath upar','हाथ ऊपर'],'DUCK down':['Neeche JHUKO','नीचे झुको'],'STAR jump':['STAR jump','स्टार जंप'],
'Hand':['Haath','हाथ'],'Head':['Sir','सिर'],'Elbow':['Elbow','एल्बो'],'Knee up':['Knee upar','नी ऊपर'],'Kick':['Kick','किक'],
'Duck':['Jhuko','झुको'],'Lean to the left':['Left mein jhuko','लेफ़्ट में झुको'],'Lean to the right':['Right mein jhuko','राइट में झुको'],'Lean left':'Left jhuko','Lean right':'Right jhuko',
'Oh no, a muddy window':['Oho, khidki par keechad','ओहो, खिड़की पर कीचड़'],'Brrr, a frosty window':['Brrr, khidki par barf jam gayi','ब्रर्र, खिड़की पर बर्फ़ जम गई'],'Eww, green slime':['Chhee, hara hara slime','छी, हरा हरा स्लाइम'],'Who splashed paint here?':['Yahan paint kisne phenka?','यहाँ पेंट किसने फेंका?'],'Wipe it clean':['Isse chamka do','इसे चमका दो'],
'at the top':['upar','ऊपर'],'at the bottom':['neeche','नीचे'],'on the left':['left mein','लेफ़्ट में'],'on the right':['right mein','राइट में'],'in the middle':['beech mein','बीच में'],
'Tilt your head':'Sir jhukao',
/* pose party characters */
'Captain Zoom':'Captain Zoom','Mighty Max':'Mighty Max','Ninja Kiko':'Ninja Kiko','Twirly Tia':'Twirly Tia','Robo Bop':'Robo Bop','Treeny':'Treeny','Starry':'Starry','Jet Jojo':'Jet Jojo','Froggo':'Froggo','Coach Kiwi':'Coach Kiwi',
'Fly like a superhero! One arm up high':['Superhero jaise udo! Ek haath ekdum upar','सुपरहीरो जैसे उड़ो! एक हाथ एकदम ऊपर'],'Fly like a superhero':'Superhero jaise udo',
'Strong arms! Show your muscles':['Apni body dikhao! Muscles tight','अपनी बॉडी दिखाओ! मसल्स टाइट'],'Strong arms':'Muscles dikhao',
'Ninja kick! Lift one knee up':['Ninja kick! Ek knee upar uthao','निंजा किक! एक नी ऊपर उठाओ'],'Ninja kick':'Ninja kick',
'Ballerina! Hands together over your head':['Ballerina! Dono haath sir ke upar jodo','बैलेरीना! दोनों हाथ सिर के ऊपर जोड़ो'],'Ballerina':'Ballerina',
'Be a robot! Elbows down, hands out front':['Robot ban jao! Elbows neeche, haath aage','रोबोट बन जाओ! एल्बो नीचे, हाथ आगे'],'Be a robot':'Robot ban jao',
'Be a tree! Hands up together and one foot up':['Ped ban jao! Haath jod kar upar, aur ek pair uthao','पेड़ बन जाओ! हाथ जोड़ कर ऊपर, और एक पैर उठाओ'],'Be a tree':'Ped ban jao',
'Star jump! Arms and legs out wide':['Star ban jao! Haath aur pair poore failao','स्टार बन जाओ! हाथ और पैर पूरे फैलाओ'],'Star jump':['Star ban jao','स्टार बन जाओ'],
'Airplane! Arms out wide and fly':['Aeroplane! Haath failao aur ud jao','एरोप्लेन! हाथ फैलाओ और उड़ जाओ'],'Airplane':'Aeroplane',
'Frog squat! Get down low':['Mendhak ban jao! Ekdum neeche baitho','मेंढक बन जाओ! एकदम नीचे बैठो'],'Frog squat':'Mendhak ban jao',
/* stone paper scissors */
'Rock':['Stone','स्टोन'],'Paper':['Paper','पेपर'],'Scissors':['Scissors','सिज़र्स'],'Shoot':['Shoot','शूट'],'You':'Tum','Kiwi':'Kiwi','Tie':'Barabar','Kiwi wins':'Kiwi jeeti','Show a hand sign':'Haath ka sign dikhao','fist':'mutthi','open hand':'khula haath','two fingers':'do ungliyan',
'Oops, show me your hand sign! Let us try again':['Arre, haath ka sign toh dikhao! Chalo phir se','अरे, हाथ का साइन तो दिखाओ! चलो फिर से'],'Oops, tap a hand sign! Let us try again':['Arre, ek sign par tap karo! Chalo phir se','अरे, एक साइन पर टैप करो! चलो फिर से'],'squat':'baitho','arms out':['haath failao','हाथ फैलाओ'],
/* kiwi says */
'hands up high':['dono haath upar','दोनों हाथ ऊपर'],'arms out wide':['haath side mein failao','हाथ साइड में फैलाओ'],'squat down low':['neeche baith jao','नीचे बैठ जाओ'],'one hand up':['ek haath upar','एक हाथ ऊपर'],'make a star':['star ban jao','स्टार बन जाओ'],
'You stayed still':'Kya statue bane',
/* follow the coach */
'Rope jump':['Rassi kood','रस्सी कूद'],'March':['March','मार्च'],'Jumping jacks':['Jumping jacks','जंपिंग जैक्स'],'Squats':['Squats','स्क्वॉट्स'],'Reach up':['Haath upar','हाथ ऊपर'],'Airplane arms':['Aeroplane haath','एरोप्लेन हाथ'],'Star hold':['Star hold','स्टार होल्ड'],'Side reach':['Side stretch','साइड स्ट्रेच'],'Head tilts':['Sir jhukana','सिर झुकाना'],'Shoulder shrugs':['Kandhe uchkana','कंधे उचकाना'],
'Hands by your hips':['Haath kamar ke paas','हाथ कमर के पास'],'Small jumps':['Chhote jumps','छोटे जंप्स'],'Land soft, again':['Aaram se utro','आराम से उतरो'],
'Stand tall':['Seedhe khade','सीधे खड़े'],'Lift one knee':['Ek knee upar','एक नी ऊपर'],'Swap legs':['Pair badlo','पैर बदलो'],
'Jump feet out':['Pair khol kar koodo','पैर खोल कर कूदो'],'Jump back in':['Wapas andar','वापस अंदर'],'Feet wide':['Pair khole','पैर खोलो'],'Sit back low':['Kursi jaise baitho','कुर्सी जैसे बैठो'],'Stand up tall':['Phir seedhe khade','फिर सीधे खड़े'],
'Arms down':['Haath neeche','हाथ नीचे'],'Reach to the sky':['Aasmaan chhoo lo','आसमान छू लो'],'Slowly down':['Dheere neeche','धीरे नीचे'],'Keep them flat':['Ekdum seedhe rakho','एकदम सीधे रखो'],'Hold it':['Ruke raho','रुके रहो'],
'Arms up in a V':['Haath upar V mein','हाथ ऊपर वी में'],'Shine and hold':['Chamko aur ruko','चमको और रुको'],'One arm up':['Ek haath upar','एक हाथ ऊपर'],'Lean over':['Side mein jhuko','साइड में झुको'],'Swap sides':['Side badlo','साइड बदलो'],
'Sit tall':['Seedhe baitho','सीधे बैठो'],'Ear to shoulder':['Kaan kandhe tak','कान कंधे तक'],'Slowly swap':['Dheere se badlo','धीरे से बदलो'],'Arms relaxed':['Haath dheele','हाथ ढीले'],'Shoulders to ears':['Kandhe kaan tak','कंधे कान तक'],'Drop them down':['Ab chhod do','अब छोड़ दो'],
'Down':['Neeche','नीचे'],'Left hand up':['Left haath upar','लेफ़्ट हाथ ऊपर'],'Right hand up':['Right haath upar','राइट हाथ ऊपर'],'Tilt left':['Left mein jhukao','लेफ़्ट में झुकाओ'],'Tilt right':['Right mein jhukao','राइट में झुकाओ'],
'First up':['Sabse pehle','सबसे पहले'],'Next up':['Ab aage','अब आगे'],'Watch Coach Kiwi, then copy':'Coach Kiwi ko dekho, phir copy karo','In sync':'Ekdum saath mein','Almost':'Bas thoda aur','Copy the coach':'Coach ko copy karo',
'Copy Coach Kiwi! You can do it':['Coach Kiwi ko copy karo! Tum kar sakte ho','कोच कीवी को कॉपी करो! तुम कर सकते हो'],
'Great job! Rest time. Breathe in, and breathe out':['Shabaash! Ab thoda aaram. Saans andar lo, aur bahar chhodo','शाबाश! अब थोड़ा आराम। साँस अंदर लो, और बाहर छोड़ो'],
'Half time! Take a little rest. Breathe in, and breathe out':['Half time! Thoda aaram kar lo. Saans andar lo, aur bahar chhodo','हाफ़ टाइम! थोड़ा आराम कर लो। साँस अंदर लो, और बाहर छोड़ो'],
'Breathe in':'Saans andar','Breathe out':'Saans bahar','Rest time':'Aaram ka time','Tap to skip':'Skip karne ke liye tap karo',"Let's go":['Chalo shuru','चलो शुरू'],'Go':['Shuru','शुरू'],
/* camera check */
'Turning on the camera':['Camera on ho raha hai','कैमरा ऑन हो रहा है'],
'Fit your head, hips and feet in the lines':['Sir, kamar aur pair lines ke andar laao','सिर, कमर और पैर लाइन्स के अंदर लाओ'],'Fit your head and hips in the lines':['Sir aur kamar lines ke andar laao','सिर और कमर लाइन्स के अंदर लाओ'],'Fit your head and shoulders in the lines':['Sir aur kandhe lines ke andar laao','सिर और कंधे लाइन्स के अंदर लाओ'],
'Hold up one hand to the camera':['Camera ko ek haath dikhao','कैमरा को एक हाथ दिखाओ'],'Hold up one hand so I can see your fingers':['Ek haath upar karo, taaki ungliyan dikhein','एक हाथ ऊपर करो, ताकि उँगलियाँ दिखें'],'Great! I can see your hand':['Badhiya! Tumhara haath dikh gaya','बढ़िया! तुम्हारा हाथ दिख गया'],
"Oops! I can't see your hand. Hold it up":['Arre! Haath dikh nahi raha. Upar karo','अरे! हाथ दिख नहीं रहा। ऊपर करो'],"Oops, we can't see your hand! Hold it up and the game goes on":'Arre, haath dikh nahi raha! Upar karo, game wahin se chalega','Hand':'Haath',
'Shoulders':'Kandhe','Hips':'Kamar','Feet':'Pair','Skip this check':'Yeh check skip karo','Small room? Play from here':'Chhota kamra? Yahin se khelo',
"Small room? No problem! Let's play right here":['Chhota kamra? Koi baat nahi! Yahin se khelte hain','छोटा कमरा? कोई बात नहीं! यहीं से खेलते हैं'],'Small room?':'Chhota kamra?','Head and shoulders is okay too':'Sir aur kandhe dikhein toh bhi chalega',
'The camera is blocked. Ask a grown-up to allow it in the browser settings, then try again':['Camera block hai. Kisi bade se bolo browser settings mein allow kar dein, phir try karo','कैमरा ब्लॉक है। किसी बड़े से बोलो ब्राउज़र सेटिंग्स में अलाउ कर दें, फिर ट्राई करो'],
'The camera did not start. Close other apps using it, then try again':['Camera start nahi hua. Camera wali doosri apps band karo, phir try karo','कैमरा स्टार्ट नहीं हुआ। कैमरा वाली दूसरी ऐप्स बंद करो, फिर ट्राई करो'],
"It's too dark. Turn on a light or face a window":['Bahut andhera hai. Light on karo ya khidki ki taraf muh karo','बहुत अंधेरा है। लाइट ऑन करो या खिड़की की तरफ़ मुँह करो'],
"We can't see you yet. Stand in front of the camera":['Tum abhi dikh nahi rahe. Camera ke saamne aa jao','तुम अभी दिख नहीं रहे। कैमरा के सामने आ जाओ'],
'Move so we can see your whole head':['Thoda hilo, taaki poora sir dikhe','थोड़ा हिलो, ताकि पूरा सिर दिखे'],
'Step back a bit more so we can see your feet':['Thoda aur peeche jao, taaki pair dikhein','थोड़ा और पीछे जाओ, ताकि पैर दिखें'],
'Sit back so we can see your shoulders':['Thoda peeche baitho, taaki kandhe dikhein','थोड़ा पीछे बैठो, ताकि कंधे दिखें'],
'Step back so we can see your hips':['Thoda peeche jao, taaki kamar dikhe','थोड़ा पीछे जाओ, ताकि कमर दिखे'],
'Great! Stay still':['Badhiya! Ab hilna mat','बढ़िया! अब हिलना मत'],
'Sit so the camera sees your head and arms':'Aise baitho ki sir aur haath camera mein dikhein','Step back so the camera sees you from head to feet':'Peeche jao, taaki sir se pair tak dikho','Sit back a little so I can see you':'Thoda peeche baitho, taaki tum dikho','Step back so I can see all of you':'Thoda peeche jao, taaki poore dikho',
"Oops! I can't see you. Step back in":['Arre! Tum dikh nahi rahe. Wapas saamne aa jao','अरे! तुम दिख नहीं रहे। वापस सामने आ जाओ'],
"Oops, we can't see you! Step back in and the game goes on":'Arre, tum dikh nahi rahe! Saamne aa jao, game wahin se chalega',"Take a little break. Tap Resume when you're ready":'Thoda break le lo. Ready ho toh Resume dabao',
'Play without camera':'Bina camera khelo','Use the camera':'Camera use karo',
/* game page */
'Follow the coach':'Coach ke saath karo','Sit & play':'Baith kar khelo','Get up & play':'Utho aur khelo','Play sitting down':'Baith kar khelo','Seated version':'Baith kar bhi khel sakte ho','Easy on your body':'Body ke liye easy',
'legs and heart':'pairon aur dil','legs and bottom':'pairon aur hips','legs and balance':'pairon aur balance','whole body':'poori body','arms and shoulders':'haathon aur kandhon','neck':'gardan','hands and fingers':'haathon aur ungliyon','neck, shoulders and arms':'gardan, kandhon aur haathon',
'45 seconds':'45 second','1 minute':'1 minute','3 short races':'3 chhoti races','Until 3 bonks':'3 takkar tak','First to 3 wins':'Pehle 3 jeeto','Until 3 hearts are gone':'3 hearts khatam hone tak','About 2 min':'Lagbhag 2 min','About 3 min':'Lagbhag 3 min',
'Stand where the camera sees you from head to feet':'Aise khade ho ki camera mein sir se pair tak dikho',
'Jump again quickly to build a combo':'Jaldi jaldi koodo aur combo banao','Run on the spot. Faster feet make you run faster':'Apni jagah par daudo. Pair jitne tez, speed utni zyada','Beat the turtle, the bunny and the cheetah to the flag':'Kachhua, khargosh aur cheetah, teeno se pehle flag tak pahuncho',
'Squat down low, then stand up tall':'Neeche baitho, phir seedhe khade ho jao','Six squats fill the rocket. Blast off to a new planet':'6 squats mein rocket ka tank full. Phir seedha naye planet par',
'Step sideways to the glowing lily pad':'Side mein chal kar chamakte patte ke paas jao','Jump on it to make the frog hop':'Us par koodo, mendhak bhi koodega',
'A magic gate flies at you with a shape inside':'Ek jaadui gate tumhari taraf aayega, uske andar ek shape hoga','Make that shape with your body before it reaches you':'Gate ke pahunchne se pehle body se wahi shape banao',
'Stand where the camera sees you. Step back to unlock more moves':'Camera ke saamne khade ho. Peeche jaoge toh naye moves unlock honge','Glowing spots pop up. Hit each one with the body part it shows: hand, head, elbow, knee or foot':'Chamakte spots aayenge. Jo dikhe usi se touch karo: haath, sir, elbow, knee ya pair','Duck under the log and lean away from the wall. Hit spots in a row for a big combo':'Log ke neeche jhuko aur wall se bacho. Lagataar spots touch karo aur bada combo banao',
'Stand or sit where the camera sees your head and arms':'Khade ho ya baitho, bas sir aur haath camera mein dikhein','A messy window covers you. Your hands are sponges: wipe, wipe, wipe':'Saamne ek gandi khidki hai. Tumhare haath hain sponge: ragdo, ragdo, ragdo','Clean from the top because the goo drips down. Make it spotless for bonus points':'Upar se saaf karo, kyunki gandagi neeche tapakti hai. Poori chamka do aur bonus points lo',
'Bubbles float up around you':'Tumhare aas paas bubbles udenge','Touch them with your hands to pop them':'Haath lagao aur phod do',
'Sit where the camera sees your head and arms':'Aise baitho ki sir aur haath camera mein dikhein','Raise your hands to fly the kite up. Lower them to bring it down':'Haath upar karo toh patang upar jayegi. Haath neeche toh patang neeche','Catch stars and dodge the grumpy clouds':'Stars pakdo aur gusse wale baadalon se bacho',
'Sit tall where the camera sees your face':'Seedhe baitho, chehra camera mein dikhna chahiye','Water each sleepy flower until it blooms':'Har sote hue phool ko paani do, jab tak woh khil na jaye',
'A jump rope swings around you. Your hands hold it':'Tumhare chaaron taraf rassi ghoomegi. Pakdi tumne hi hai',"Jump each time the rope gets to your feet. Don't trip":'Rassi pairon ke paas aaye toh kood jao. Atakna mat',
'A cartoon friend strikes a pose: superhero, ninja, robot, ballerina and more':'Cartoon dost pose banayega: superhero, ninja, robot, ballerina aur bhi bahut','Copy it fast! Quicker copies get more points':'Jaldi copy karo! Jitna tez, utne zyada points',
'Sit where the camera sees your hand':'Aise baitho ki haath camera mein dikhe','Rock: make a fist. Paper: open your hand. Scissors: hold up two fingers':'Stone: mutthi banao. Paper: haath kholo. Scissors: do ungliyan dikhao','Make your hand sign when Kiwi says "Shoot!" and see who wins':'Kiwi "Shoot!" bole tab haath ka sign banao, phir dekho kaun jeeta',
'Kiwi tells you a move. Listen carefully':'Kiwi ek move batayegi. Dhyaan se suno','Only do it if Kiwi says "Kiwi says". If not, stay still':'"Kiwi bole" suno tabhi karo. Nahi toh statue ban jao',
'Coach Kiwi shows each move on one side of the screen':'Coach Kiwi screen ki ek side har move dikhayegi','Copy the coach. Stay in sync for more stars':'Coach ko copy karo. Saath saath karoge toh zyada stars','Copy the coach. Big moves, more stars':'Coach ko copy karo. Bade moves, zyada stars',
'Sit tall where the camera sees your head and shoulders':'Seedhe baitho, sir aur kandhe camera mein dikhein','Coach Kiwi shows each stretch':'Coach Kiwi har stretch dikhayegi','Copy slowly and stay in sync':'Aaram se, saath saath copy karo',
/* results and score words */
'Good try':['Achhi koshish','अच्छी कोशिश'],'Great job':['Bahut badhiya','बहुत बढ़िया'],'Super star':['Tum toh super star ho','तुम तो सुपर स्टार हो'],'That is your best ever':['Yeh tumhara ab tak ka best hai','यह तुम्हारा अब तक का बेस्ट है'],
'Jumps':'Jumps','Best combo':'Best combo','Per minute':'Har minute','Skips':'Skips','Best in a row':'Lagataar best','Trips':'Kitni baar atke','Races won':'Races jeeti','Steps':'Steps','Time':'Time','Planets':'Planets','Hops':'Hops','Gates':'Gates','Speed':'Speed','Points':'Points','Bubbles':'Bubbles',
'Spots hit':'Spots touch kiye','Windows cleaned':'Khidkiyan chamkayi','Spots wiped':'Kitna saaf kiya','Stars':'Stars','Cloud bumps':'Baadal se takkar','Flowers':'Phool','Neck moves':'Gardan ke moves','lots':'bahut saare','Poses':'Poses','Best streak':'Best streak','Rounds':'Rounds','Right':'Sahi','Hearts left':'Bache hearts','Reps':'Reps','Moves':'Moves','Games':'Games','Minutes':'Minutes',
/* home, players, sound */
'Hi! Ready to move?':'Hi! Khelne ke liye ready ho?','Pick a game. Your camera sees you move':'Game chuno. Camera tumhare moves dekhega','Add player':'Naam add karo','Player':'Player','My week':'Mera hafta','Game':'Game','No games yet. Pick one above':'Abhi tak koi game nahi khela. Upar se ek chuno',
'Sounds: on':'Sounds: on','Sounds: off':'Sounds: off','Music: on':'Music: on','Music: off':'Music: off','Coach voice: on':'Coach ki awaaz: on','Coach voice: off':'Coach ki awaaz: off','Turn sound off':'Awaaz band karo','Turn sound on':'Awaaz chalu karo',
'Hi! I am Coach Kiwi':['Hi! Main hoon Coach Kiwi','हाय! मैं हूँ कोच कीवी'],'friend':['dost','दोस्त'],
"Welcome to FitMasti! Pick a game and let's move":['FitMasti mein welcome! Game chuno aur masti shuru karo','फ़िट मस्ती में वेलकम! गेम चुनो और मस्ती शुरू करो'],'Yay! FitMasti is on your home screen':['Yay! FitMasti ab tumhari home screen par hai','याय! फ़िट मस्ती अब तुम्हारी होम स्क्रीन पर है'],
'Scroll down and tap <b>Add to Home Screen</b>':'Neeche scroll karo aur <b>Add to Home Screen</b> dabao','Tap <b>Add</b>. Now find FitMasti on your home screen':'<b>Add</b> dabao. Ab FitMasti tumhari home screen par milega',
'Tap the browser menu <b>⋮</b> at the top right':'Upar right mein browser menu <b>⋮</b> dabao','Tap <b>Install app</b> or <b>Add to Home screen</b>':'<b>Install app</b> ya <b>Add to Home screen</b> dabao','Tap <b>Install</b> or <b>Add</b>. Now find FitMasti on your home screen':'<b>Install</b> ya <b>Add</b> dabao. Ab FitMasti tumhari home screen par milega',
/* about page: film, stats, buttons */
'FUN FITNESS GAMES':'FITNESS BHI, MASTI BHI','Your body is':'Tumhari body hi','the controller':'controller hai','Real-time motion tracking':'Real-time motion tracking','with just your camera':'bas ek camera chahiye','Dance':'Naacho','Pose':'Pose',
'15+ fun motion games':'15+ mazedaar motion games','Follow the Coach':'Coach ke saath karo','Coach':'Coach','For kids, families & schools':'Bachche, family aur school, sabke liye','Works on mobile, tablet and laptop':'Mobile, tablet aur laptop par chalta hai','Install it like an app':'App ki tarah install karo','No equipment needed':'Koi saamaan nahi chahiye','Camera video stays on your device':'Camera ka video device par hi rehta hai','100% free for everyone':'Sabke liye 100% free',
'Fun fitness games you play with your body':'Fitness bhi, masti bhi','Play free: keertijanm.github.io/fitmasti':'Free khelo: keertijanm.github.io/fitmasti',
/* how-to-play videos */
'Watch how to play':'Video mein dekho kaise khelna hai','New here? Watch how it works':'Naye ho? Dekho yeh kaise chalta hai','How to play FitMasti':'FitMasti kaise khelna hai',
'Coming soon':'Jald aa raha hai','Watch again':'Phir se dekho','Watch the FitMasti film (35 sec)':'FitMasti film dekho (35 sec)','Pause':'Pause','Play':'Chalao','Sound on':'Awaaz on','Sound off':'Awaaz off',
'FitMasti has just launched! The top games will show here once more kids have played':'FitMasti abhi abhi launch hua hai! Thode aur bachche khel lein, phir top games yahan dikhenge',
/* labels for screen readers and boxes */
'Your name':'Tumhara naam','New player name':'Naye player ka naam','Sound':'Awaaz','Close':'Band karo','Back':'Wapas',"Today's active minutes":'Aaj ke active minutes','Language':'Bhasha',
/* routines */
'Chair Stretch':['Kursi Stretch','कुर्सी स्ट्रेच'],'Zoom Zoom':['Zoom Zoom','ज़ूम ज़ूम'],'Big Adventure':['Bada Adventure','बड़ा एडवेंचर'],'Neck, shoulders and arms, sitting down':'Baithe baithe gardan, kandhe aur haath','Squats, skips and quick feet':'Squats, rassi kood aur tez pair','Warm-up, jumps, dance and a cool-down':'Warm-up, jumps, dance aur cool-down',
'Warm-up':['Warm-up','वॉर्म अप'],'Cool-down':['Cool-down','कूल डाउन'],'Routine':'Routine','min':'min','Play standing up':'Khade hokar khelo','Short rests in between':'Beech beech mein aaram','Active time':'Active time',
'Breathe in, and breathe out':['Saans andar lo, aur bahar chhodo','साँस अंदर लो, और बाहर छोड़ो'],'Routine complete':['Routine poora ho gaya','रूटीन पूरा हो गया'],'You did it all':['Tumne sab kar dikhaya','तुमने सब कर दिखाया'],'Now drink some water':['Ab thoda paani pi lo','अब थोड़ा पानी पी लो'],
'Kid':'Bachche','Grown-up':'Bade','Choose a mode':'Mode chuno'
};

const P=[
 [/^Part (\d+) of (\d+)$/i,m=>[`Part ${m[1]} / ${m[2]}`]],[/^About (\d+) min$/i,m=>[`Lagbhag ${m[1]} min`]],
 [/^Hi (.+?)! Let's play (.+?)\. First, (.+?)\.?$/i,(m,t)=>[`Hi ${pal(m[1],t)}! Chalo ${t(m[2])} khelte hain. Pehle, ${t(m[3])}.`,`हाय ${pal(m[1],t)}! चलो ${t(m[2])} खेलते हैं। पहले, ${t(m[3])}।`]],
 [/^Hi (.+?)! Let's play (.+?)\. (.+)$/i,(m,t)=>[`Hi ${pal(m[1],t)}! Chalo ${t(m[2])} khelte hain. ${t(m[3])}`,`हाय ${pal(m[1],t)}! चलो ${t(m[2])} खेलते हैं। ${t(m[3])}`]],
 [/^Hi (.+?)! Ready to move\?$/i,m=>[`Hi ${m[1]}! Khelne ke liye ready ho?`]],
 [/^(First up|Next up): (.+?)! (.+)$/i,(m,t)=>[`${t(m[1])}: ${t(m[2])}! ${t(m[3])}`,`${t(m[1])}, ${t(m[2])}! ${t(m[3])}`]],
 [/^Next: (.+?)!$/i,(m,t)=>[`Ab aage: ${t(m[1])}!`,`अब आगे, ${NM[m[1]]||t(m[1])}!`]],
 [/^Next: (.+)$/i,(m,t)=>[`Ab aage: ${t(m[1])}`]],
 [/^Kiwi says, (.+)!$/i,(m,t)=>[`Kiwi bole, ${t(m[1])}!`,`कीवी बोले, ${t(m[1])}!`]],
 [/^Kiwi says: (.+)!$/i,(m,t)=>[`Kiwi bole: ${t(m[1])}!`]],
 [/^(\w+) beats (\w+)! You win!$/i,(m,t)=>[`${t(m[1])} ne ${t(m[2])} ko haraya! Jeet tumhari!`,`${t(m[1])} ने ${t(m[2])} को हराया! जीत तुम्हारी!`]],
 [/^(\w+) beats (\w+)! Kiwi wins this one\.$/i,(m,t)=>[`${t(m[1])} ne ${t(m[2])} ko haraya! Is baar Kiwi jeeti.`,`${t(m[1])} ने ${t(m[2])} को हराया! इस बार कीवी जीती।`]],
 [/^Both (\w+)! It's a tie!$/i,(m,t)=>[`Dono ${t(m[1])}! Barabar!`,`दोनों ${t(m[1])}! बराबर!`]],
 [/^You missed a spot (.+)!$/i,(m,t)=>[`Arre, ${t(m[1])} thoda reh gaya!`,`अरे, ${t(m[1])} थोड़ा रह गया!`]],
 [/^(\d+) streak$/i,m=>[`${m[1]} lagataar`]],
 [/^\d+ m$/,m=>[m[0]]],
 [/^(\d+) in a row!$/i,m=>[`Lagataar ${m[1]}!`,`लगातार ${m[1]}!`]],
 [/^(\d+) bubbles!$/i,m=>[`${m[1]} bubbles!`,`${m[1]} बबल्स!`]],
 [/^Combo x(\d+)!$/i,m=>[`Combo x${m[1]}!`,`कॉम्बो ${m[1]} गुना!`]],
 [/^x(\d+) combo$/i,m=>[`x${m[1]} combo`]],
 [/^Sparkly clean! \+(\d+)$/i,m=>[`Ekdum chaka chak! +${m[1]}`,`एकदम चकाचक! ${m[1]} पॉइंट!`]],
 [/^You got (\d+) points!$/i,m=>[`Tumhe mile ${m[1]} points!`,`तुम्हें मिले ${m[1]} पॉइंट्स!`]],
 [/^New best, (.+)! About (\d+) calories\.$/i,m=>[`Naya best score, ${m[1]}! Lagbhag ${m[2]} calories.`]],
 [/^Your best: (\d+)\. About (\d+) calories\.$/i,m=>[`Tumhara best: ${m[1]}. Lagbhag ${m[2]} calories.`]],
 [/^Race (\d+) of (\d+)$/i,m=>[`Race ${m[1]} / ${m[2]}`]],[/^Race (\d+)$/i,m=>[`Race ${m[1]}`]],
 [/^Move (\d+) of (\d+)$/i,m=>[`Move ${m[1]} / ${m[2]}`]],[/^Level (\d+) of (\d+)$/i,m=>[`Level ${m[1]} / ${m[2]}`]],
 [/^Window (\d+)$/i,m=>[`Khidki ${m[1]}`]],[/^You (\d+) · Kiwi (\d+)$/i,m=>[`Tum ${m[1]} · Kiwi ${m[2]}`]],
 [/^Trips: (\d+)$/i,m=>[`Trips: ${m[1]}`]],[/^(\d+)% clean$/i,m=>[`${m[1]}% saaf`]],[/^goal (.+)$/i,m=>[`target ${m[1]}`]],[/^Best (\S+)$/i,m=>[`Best ${m[1]}`]],
 [/^of (\d+) min$/i,m=>[`/ ${m[1]} min`]],[/^(\d+) days in a row! Keep it going\.$/i,m=>[`Lagataar ${m[1]} din! Aise hi lage raho.`]],
 [/^Works your (.+)$/i,(m,t)=>[`${cap(t(m[1]))} ke liye`]],
 [/^Tap again to remove (.+)$/i,m=>[`${m[1]} ko hatane ke liye phir se dabao`]],[/^Remove (.+)$/i,m=>[`${m[1]} ko hatao`]],
 [/^(.+)'s week$/i,m=>[`${m[1]} ka hafta`]],
 [/^(\S+) visits so far\. Thank you for playing!$/i,m=>[`Ab tak ${m[1]} visits. Khelne ke liye thank you!`]],[/^(\S+) plays$/i,m=>[`${m[1]} baar khela`]],
 [/^Tap the Share button (.+) at the bottom \(or top\) of Safari\.$/i,m=>[`Safari mein neeche (ya upar) Share button ${m[1]} dabao.`]],
 [/^Developed by Keerti Gupta · Sponsored by (.+)$/i,m=>[`Developed by Keerti Gupta · Sponsored by ${m[1]}`]]
];
const pal=(n,t)=>n==='friend'?t(n):n; // names stay as typed
const NM={Hop:'हॉप',Zoom:'ज़ूम'}; // the friends you race

/* page HTML (index.html and about.html) */
const H={
'ℹ️ About':'ℹ️ About',
'<b>Install FitMasti on your device</b><small>It works like an app. One tap and you are playing!</small>':'<b>FitMasti ko apne device par install karo</b><small>Bilkul app jaisa chalta hai. Ek tap, aur khel shuru!</small>',
'📱💻 Works on mobile, tablet and laptop':'📱💻 Mobile, tablet aur laptop, sab par chalta hai',
'Your body is the controller!':'Tumhari body hi controller hai!',
'Fun fitness games you play with your body!':'Fitness bhi, masti bhi! Body se khelo.',
'Your body is the controller. Just you and your camera.':'Tumhari body hi controller hai. Bas tum aur tumhara camera.',
'Jump, squat, dodge and dance: your camera sees your moves in real time and the game moves with you. Free exercise games for kids and quick home workouts for grown-ups.':'Koodo, baitho, bacho, naacho: camera tumhare moves turant dekhta hai aur game tumhare saath chalta hai. Bachon ke liye free exercise games, badon ke liye chhote home workouts.',
'Exercise games for kids':'Bacchon ke exercise games','Workout games for adults':'Badon ke workout games','Desk stretches':'Desk stretches','Play on TV or projector':'TV ya projector par khelo','📺 Play on TV or projector':'📺 TV ya projector par khelo',
'<b>📺 Big screen is on</b><span>Pick a routine and the games play one after another, so you can stay in your spot.</span>':'<b>📺 Badi screen on hai</b><span>Routine chuno, games ek ke baad ek chalenge. Baar baar phone chhoone ki zaroorat nahi.</span>',
'Turn off':'Band karo','🙌 Raise both hands to play again':'🙌 Phir se khelne ke liye dono haath upar karo','Turn your phone sideways':'Phone ko side se ghumao (landscape)','Then the game fills the whole TV.':'Phir game poore TV par dikhega.','Turn the picture for me':'Picture khud ghuma do','Keep it upright':'Seedha hi rehne do',
'🧒 Kid mode':'🧒 Bachche','🧑 Grown-up mode':'🧑 Bade',
'▶ Start playing':'▶ Khelna shuru karo',
'🎬 Watch the FitMasti film &amp; meet the developer':'🎬 FitMasti ki film dekho aur developer se milo',
'<b>👨‍👩‍👧</b><h4>One game, the whole family</h4><p>Kid mode or Grown-up mode: same games, your own style. Switch any time!</p>':'<b>👨‍👩‍👧</b><h4>Ek game, poori family</h4><p>Bachon ka mode ya badon ka mode: games wahi, style apna apna. Jab chaho badlo!</p>',
'<b>💪</b><h4>Fit with masti</h4><p>Short, silly games that work your heart, legs and arms.</p>':'<b>💪</b><h4>Fitness bhi, masti bhi</h4><p>Chhote, mazedaar games jo dil, pair aur haath ko strong banate hain.</p>',
'<b>🔒</b><h4>Safe and private</h4><p>Camera video stays on your device. It is never recorded or sent.</p>':'<b>🔒</b><h4>Safe aur private</h4><p>Camera ka video tumhare device par hi rehta hai. Na record hota hai, na kahin jaata hai.</p>',
'Tap a game to see how to play.':'Kisi bhi game par tap karo aur dekho kaise khelna hai.',
'<h3>Follow the coach</h3><span>copy the moves, side by side</span>':'<h3>Coach ke saath karo</h3><span>saath saath moves copy karo</span>',
'<h3>Party games</h3><span>quick, silly and super fun</span>':'<h3>Party games</h3><span>chhote, funny aur full masti</span>',
'<h3>Get up &amp; play</h3><span>stand where the camera sees you</span>':'<h3>Utho aur khelo</h3><span>camera ke saamne khade ho jao</span>',
'<h3>Sit &amp; play</h3><span>at your desk or on the sofa</span>':'<h3>Baith kar khelo</h3><span>desk par ya sofa par</span>',
'My last games':'Mere pichhle games',
'Motion games that make fitness fun, for kids and grown-ups':'Motion games jo fitness ko masti bana dein, bachon aur badon ke liye',
'FitMasti turns any phone, tablet or laptop into a <b>motion game console</b>. Using <b>real-time body tracking</b> through the camera, kids skip a virtual rope, copy a coach, strike superhero poses and play <b>Rock Paper Scissors with real hand signs</b>. It is free and needs no equipment. Looking for <b>exercise games for kids at home</b>, <b>workout games for adults</b>, a <b>home workout with no equipment</b> or <b>PE games for school</b>? You are in the right place!':'FitMasti kisi bhi phone, tablet ya laptop ko <b>motion game console</b> bana deta hai. Camera <b>real-time mein body track</b> karta hai, aur bachche virtual rassi koodte hain, coach ko copy karte hain, superhero pose banate hain aur <b>haath ke asli signs se Stone Paper Scissors</b> khelte hain. Yeh free hai aur koi saamaan nahi chahiye. <b>Bacchon ki exercise</b> ke liye games, <b>ghar par workout</b> ya <b>school ke PE games</b> dhoondh rahe ho? Bilkul sahi jagah aaye ho!',
'<h3>🧒 For kids (classes 2–8)</h3><p>Short, silly <b>fitness games for kids</b> with a cheerful coach voice, stars and high scores. Exercise feels like play!</p>':'<h3>🧒 Bachon ke liye (class 2 se 8)</h3><p>Chhote, funny <b>fitness games</b>, saath mein coach ki mast awaaz, stars aur high scores. Exercise lagegi hi nahi, khel lagega!</p>',
'<h3>👪 For parents</h3><p>Healthy <b>indoor games and home workouts for kids</b> that swap screen-sitting for screen-moving. Safe, private, no sign-up.</p>':'<h3>👪 Parents ke liye</h3><p>Healthy <b>indoor games aur home workouts</b>. Ab bachche screen ke saamne baithenge nahi, koodenge! Safe, private, koi sign-up nahi.</p>',
'<h3>🏫 For schools &amp; PE teachers</h3><p>Ready-made <b>PE games and brain breaks</b> for the classroom screen. Great for rainy days and small spaces.</p>':'<h3>🏫 Schools aur PE teachers ke liye</h3><p>Classroom screen ke liye ready-made <b>PE games aur brain breaks</b>. Baarish ho ya jagah kam ho, sab chalega.</p>',
'<h3>💪 For grown-ups</h3><p>Fun <b>workout games for adults</b>: home workouts, dance and desk stretches. Start with just a few minutes.</p>':'<h3>💪 Badon ke liye</h3><p>Mazedaar <b>home workout games</b>, dance aur desk stretches. Bas kuch minute se shuru karo.</p>',
'Questions parents and teachers ask':'Parents aur teachers ke sawaal',
'<summary>What is FitMasti?</summary><p>FitMasti (some people write it as Fit Masti) is a free website of fun fitness games: exercise games for kids and home workouts for grown-ups. It uses your phone, tablet or laptop camera to track your body movements in real time, so you play by jumping, squatting, dancing and posing instead of pressing buttons.</p>':'<summary>FitMasti kya hai?</summary><p>FitMasti (kuch log ise Fit Masti likhte hain) fun fitness games ki free website hai: bachon ke liye exercise games aur badon ke liye home workouts. Phone, tablet ya laptop ka camera aapke moves real time mein dekhta hai. Toh button dabane ki jagah kood kar, naach kar aur pose bana kar khelte hain.</p>',
'<summary>How does the real-time motion tracking work?</summary><p>When a game starts, FitMasti turns on your camera and an on-device AI model finds your head, arms and legs many times a second. The game reacts to your moves instantly. The video is processed only on your device and is never recorded or uploaded.</p>':'<summary>Real-time motion tracking kaise kaam karta hai?</summary><p>Game shuru hote hi camera on hota hai, aur aapke device par hi chalne wala AI har second kai baar sir, haath aur pair pehchaanta hai. Aap hile, aur game ne turant react kiya. Video sirf aapke device par rehta hai, na record hota hai, na upload.</p>',
'<summary>What do I need to play?</summary><p>A phone, tablet or laptop with a camera, and a little space to move. You do not need any equipment. You can also add FitMasti to your home screen to open it in one tap.</p>':'<summary>Khelne ke liye kya chahiye?</summary><p>Camera wala phone, tablet ya laptop, aur hilne ki thodi jagah. Koi saamaan nahi chahiye. Chaho toh FitMasti ko home screen par lagao aur ek tap mein kholo.</p>',
'<summary>Which age is FitMasti for?</summary><p>Children in classes 2 to 8 (about 7 to 14 years old) and grown-ups. Each player picks Kid mode or Grown-up mode: the games are the same, and the look, words and coach voice change to suit. There are standing games, sit-and-play desk stretches and follow-the-coach workouts.</p>':'<summary>FitMasti kis age ke liye hai?</summary><p>Class 2 se 8 ke bachon (lagbhag 7 se 14 saal) aur badon, dono ke liye. Har player apna mode chunta hai, bachon ka ya badon ka: games wahi rehte hain, bas look, baatein aur coach ki awaaz badal jaati hai. Khade hokar khelne wale games hain, baith kar stretch wale bhi, aur coach ke saath workout bhi.</p>',
'<summary>Can schools and teachers use FitMasti in PE class?</summary><p>Yes. Teachers can put FitMasti on a classroom screen or laptop for PE periods, brain breaks and rainy-day indoor activity. It is free, needs no sign-up and keeps the camera video private.</p>':'<summary>Kya school mein PE class ke liye use kar sakte hain?</summary><p>Haan, bilkul. Teachers PE period, brain break ya baarish wale din ke liye ise classroom screen ya laptop par chala sakte hain. Free hai, sign-up nahi chahiye, aur camera ka video private rehta hai.</p>',
"<summary>Is my child's camera video safe?</summary><p>Yes. The camera turns on only inside a game, and the video stays on the device: it is never recorded or sent anywhere. No account or personal details are needed. We only count visits and plays, without names.</p>":'<summary>Kya mere bachche ka camera video safe hai?</summary><p>Haan. Camera sirf game ke andar on hota hai aur video device par hi rehta hai: na record hota hai, na kahin bheja jaata hai. Account ya personal details bhi nahi chahiye. Hum bas visits aur plays ginte hain, bina naam ke.</p>',
'Made with ❤️ to help children and families stay fit and happy by moving and playing.':'❤️ se banaya, taaki bachche aur family khelte koodte fit aur khush rahein.',
'📍 Find the school on Google Maps':'📍 School ko Google Maps par dekho',
'Free to play. The camera only turns on inside a game, and its video is never recorded or sent. We only count visits and plays, without names.':'Khelna bilkul free hai. Camera sirf game ke andar on hota hai, aur uska video na record hota hai, na kahin jaata hai. Hum bas visits aur plays ginte hain, bina naam ke.',
'Score':'Score','Time':'Time','Paused':'Game ruka hai','Take a breather.':'Thoda saans le lo.','Resume':'Resume','Check my spot':'Meri jagah check karo','Leave game':'Game chhodo',
'Leave this game?':'Game chhodna hai?',"Your points from this game won't be saved.":'Is game ke points save nahi honge.','Keep playing':'Khelte raho','Leave':'Chhodo',
'How to play':'Kaise khelna hai','What is in it':'Isme kya kya hai',
'<h3>New game</h3><span>only on FitMasti</span>':'<h3>Naya game</h3><span>sirf FitMasti par</span>',
'<h3>Play a routine</h3><span>a few games in a row, the coach leads the way</span>':'<h3>Routine khelo</h3><span>ek ke baad ek games, coach saath rahega</span>','▶ PLAY':'▶ KHELO','No camera? Play with taps':'Camera nahi hai? Tap karke khelo',
'Add to Home screen':'Home screen par lagao','Got it!':'Samajh gaye!',
'Let the camera see you move':'Camera ko tumhare moves dekhne do','The video stays on this device. It is never saved or sent anywhere. Your browser will ask you next.':'Video isi device par rehta hai. Na save hota hai, na kahin jaata hai. Ab browser tumse permission maangega.',"Okay, let's go!":'Theek hai, chalo!','Back':'Wapas',
'Who is playing?':'Kaun khel raha hai?','Add':'Add karo','Saved only on this phone or computer.':'Sirf isi phone ya computer mein save hota hai.','Remove this player':'Is player ko hatao','Close':'Band karo',
'Play again':'Phir se khelo','More games':'Aur games',
/* about.html */
'How to play: watch and learn':'Kaise khelna hai: dekho aur seekho','No buttons, no remote. You move, and the game moves! Watch a short video, then try it yourself.':'Na button, na remote. Tum hilo, toh game hile! Chhota sa video dekho, phir khud khelo.',
'Meet Grown-up mode':'Grown-up mode se milo','The coaches, Warm-up, Power Moves and all 18 games in 1 minute':'Dono coach, Warm-up, Power Moves aur saare 18 games, 1 minute mein','New here? Start with this one':'Naye ho? Yahan se shuru karo','From opening the website to your first game':'Website kholne se lekar pehle game tak',
'💃 Dance Party':'💃 Dance Party','🦸 Pose Party':'🦸 Pose Party','🪢 Rope Skip':'🪢 Rope Skip','✊ Rock Paper Scissors':'✊ Stone Paper Scissors','🥷 Ninja Spots':'🥷 Ninja Spots','🏁 Turbo Feet':'🏁 Turbo Feet','🧢 Warm-up with Coach':'🧢 Coach ke saath Warm-up',
'Touch the spots, duck and dodge':'Spots ko touch karo, jhuko aur bacho','Run on the spot and win the race':'Ek jagah daudo aur race jeeto','For grown-ups: warm up with 5 easy moves':'Badon ke liye: 5 easy moves se warm-up','Copy Coach Kiwi, 5 easy moves':'Coach Kiwi ko copy karo, 5 easy moves','🪑 Desk Stretch':'🪑 Desk Stretch','💪 Power Moves':'💪 Power Moves',
'Dance and your body lights up':'Dance karo, body light se chamkegi','Copy the pose, win points':'Pose copy karo, points jeeto','Jump and the rope goes under you':'Koodo, aur rassi neeche se nikal jaayegi','Play sitting down with real hand signs':'Baithe baithe asli haath ke signs se khelo',
'For grown-ups: a 2 minute break at your desk':'Badon ke liye: desk par 2 minute ka break','For grown-ups: a workout with no equipment':'Badon ke liye: bina saamaan ka workout',
'▶ Play now':'▶ Abhi khelo','About FitMasti':'FitMasti ke baare mein',
'<b>Fun fitness games you play with your body!</b> FitMasti has free <b>motion games</b> for kids and <b>home workouts</b> for grown-ups. Your camera tracks your body in real time, so you play by jumping, squatting, dancing and posing.':'<b>Fitness bhi, masti bhi! Body se khelo.</b> FitMasti mein bachon ke liye free <b>motion games</b> hain aur badon ke liye <b>home workouts</b>. Camera aapke moves real time mein dekhta hai, toh kood kar, naach kar aur pose bana kar khelo.',
'Watch the FitMasti film (35 sec)':'FitMasti film dekho (35 sec)','⏸ Pause':'⏸ Pause','↺ Replay':'↺ Phir se','🔊 Sound on':'🔊 Awaaz on','⬇ Download MP4':'⬇ MP4 download karo',
'What is FitMasti?':'FitMasti kya hai?',
"FitMasti (“fit” + “masti”, which means fun) is a website full of <b>exercise games for kids</b> and grown-ups. Open it on a phone, tablet or laptop, allow the camera, and start moving. There is no equipment to buy and no sign-up. It's a <b>fun home workout</b>, a set of <b>PE games for school</b>, and a happy break from sitting still.":'FitMasti, yaani “fit” bhi aur “masti” bhi! Yeh website bachon aur badon ke liye <b>exercise wale games</b> se bhari hai. Phone, tablet ya laptop par kholo, camera allow karo aur shuru ho jao. Na kuch kharidna hai, na sign-up. Ghar par <b>mazedaar workout</b>, <b>school ke PE games</b>, aur baithe rehne se ek mast break.',
'How the motion tracking works':'Motion tracking kaise kaam karta hai',
'<h3>Camera on, only in a game</h3><p>FitMasti asks for your camera only when you start a game, and turns it off when you stop.</p>':'<h3>Camera sirf game mein on</h3><p>Camera ki permission tabhi maangi jaati hai jab game shuru ho. Game band, toh camera bhi band.</p>',
'<h3>AI finds your body</h3><p>A small AI model on your device spots your head, arms and legs many times every second.</p>':'<h3>AI aapko pehchaanta hai</h3><p>Device par hi ek chhota AI model har second kai baar sir, haath aur pair dhoondhta hai.</p>',
'<h3>The game moves with you</h3><p>Jump, squat or wave and the game reacts instantly. The video never leaves your device.</p>':'<h3>Game aapke saath chalta hai</h3><p>Koodo, baitho ya haath hilao, game turant react karta hai. Video device se bahar nahi jaata.</p>',
'Features kids and parents love':'Bachon aur parents ke favourite features',
'<b class="e">🎮</b><h3>Body movement games</h3><p>Bunny Bounce, Rope Jump, Ninja Spots, Bubble Pop and more: a jumping game online with no rope needed!</p>':'<b class="e">🎮</b><h3>Hilne dulne wale games</h3><p>Bunny Bounce, Rope Skip, Ninja Spots, Bubble Pop aur bhi bahut. Rassi koodo, bina rassi ke!</p>',
'<b class="e">🧑‍🏫</b><h3>Follow the coach</h3><p>Split-screen workouts and a neon Dance Party: copy Coach Kiwi on one side while you see yourself on the other.</p>':'<b class="e">🧑‍🏫</b><h3>Coach ke saath karo</h3><p>Workouts aur neon Dance Party: ek side Coach Kiwi, doosri side aap. Dekho aur waisa hi karo.</p>',
'<b class="e">🎉</b><h3>Party games</h3><p>Pose Party with cartoon heroes, and Kiwi Says: only move when Kiwi says!</p>':'<b class="e">🎉</b><h3>Party games</h3><p>Cartoon heroes ke saath Pose Party, aur Kiwi Bole: Kiwi bole tabhi hilna!</p>',
'<b class="e">🪑</b><h3>Sit &amp; play</h3><p>Rock Paper Scissors with real hand signs, gentle desk stretches and seated games for classrooms, offices and sofas.</p>':'<b class="e">🪑</b><h3>Baith kar khelo</h3><p>Haath ke asli signs se Stone Paper Scissors, halke stretches aur baith kar khelne wale games. Classroom, office ya sofa, kahin bhi.</p>',
'<b class="e">🗣️</b><h3>Cheerful coach voice</h3><p>Counting, instructions and praise, plus cute sounds and soft background music.</p>':'<b class="e">🗣️</b><h3>Coach ki mast awaaz</h3><p>Ginti, tips aur shabaashi, saath mein cute sounds aur halka music.</p>',
'<b class="e">⭐</b><h3>Kid and Grown-up modes</h3><p>Each player picks a mode, with its own look, words and coach voice. Scores and weekly active minutes are kept too.</p>':'<b class="e">⭐</b><h3>Bachon ka aur badon ka mode</h3><p>Har player apna mode chunta hai, apne look, apni baaton aur apni coach awaaz ke saath. Scores aur hafte ke active minutes bhi save rehte hain.</p>',
'<b class="e">🔒</b><h3>Safe and private</h3><p>Camera video is never recorded or uploaded. No accounts, no ads, free for everyone.</p>':'<b class="e">🔒</b><h3>Safe aur private</h3><p>Camera ka video na record hota hai, na upload. Na account, na ads, sabke liye free.</p>',
'<b class="e">📲</b><h3>Works everywhere</h3><p>Android, iPhone, tablets and laptops. Add it to your home screen and open it in one tap.</p>':'<b class="e">📲</b><h3>Har jagah chalta hai</h3><p>Android, iPhone, tablet aur laptop. Home screen par lagao aur ek tap mein kholo.</p>',
'Who is it for?':'Kiske liye hai?',
'<h3>🧒 Kids, classes 2–8</h3><p>Kids fitness games, free and fun, that make exercise feel like play.</p>':'<h3>🧒 Bachche, class 2 se 8</h3><p>Free aur mazedaar fitness games, jinmein exercise bhi khel lagti hai.</p>',
'<h3>👪 Families</h3><p>Play together after school or on weekends. Grown-ups get a workout too!</p>':'<h3>👪 Family</h3><p>School ke baad ya weekend par sab saath khelo. Mummy papa ka bhi workout ho jayega!</p>',
'<h3>🏫 Schools &amp; teachers</h3><p>Ready-made online PE games and brain breaks on the classroom screen.</p>':'<h3>🏫 Schools aur teachers</h3><p>Classroom screen par ready-made PE games aur brain breaks.</p>',
'<h3>💪 Adults at home</h3><p>A quick camera exercise game when you need to move, no gym required.</p>':'<h3>💪 Ghar par bade log</h3><p>Jab body kholni ho, ek chhota sa camera game khel lo. Gym ki zaroorat nahi.</p>',
'FitMasti in numbers':'Numbers mein FitMasti','visits to FitMasti':'baar log FitMasti par aaye','games started':'games shuru hue','games finished':'games poore hue','motion games to play':'motion games khelne ke liye','Most played games':'Sabse zyada khele gaye games','Loading the latest numbers…':'Naye numbers aa rahe hain…',
'Counted anonymously with GoatCounter: no cookies and no personal details. Numbers update every few hours.':'Ginti GoatCounter se hoti hai, bina naam ke: na cookies, na personal details. Numbers har kuch ghante mein update hote hain.',
'Meet the developer':'Developer se milo','Software Engineer · Creator of FitMasti':'Software Engineer · FitMasti ke creator',
'Keerti is a software engineer with hands-on experience building full-stack web apps, leading QA automation and working on AI/ML-powered systems. Keerti built FitMasti to help children and families stay fit and happy by moving and playing, with nothing more than a camera.':'Keerti software engineer hain. Full-stack web apps banana, QA automation lead karna aur AI/ML systems par kaam karna unka hands-on experience hai. Unhone FitMasti isliye banaya, taaki bachche aur family bas ek camera ke saath khelte koodte fit aur khush rahein.',
'Visit Keerti on GitHub':'Keerti ko GitHub par dekho',
'Ready to move?':'Khelne ke liye ready ho?','Free, with no equipment. Just you!':'Free hai, koi saamaan nahi chahiye. Bas aap!','▶ Play FitMasti now':'▶ FitMasti abhi khelo'
};

const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const KEY='moveArcade.lang', q=new URLSearchParams(location.search).get('lang');
let lang='en'; try{ lang=JSON.parse(localStorage.getItem(KEY))==='hinglish'?'hinglish':'en' }catch{}
if(q==='hinglish'||q==='en'){ lang=q; try{ localStorage.setItem(KEY,JSON.stringify(q)) }catch{} }
const DW=Object.create(null); for(const k in W) DW[k.toLowerCase()]=[].concat(W[k]);
const grown=()=>window.FMMode?.adult?window.FMMode:null;   // modes.js: Grown-up mode has its own Hinglish lines (aap, not tum)
const missing=new Set(), memo=[new Map(),new Map()];

// v: 0 = shown (Roman letters), 1 = spoken by a Hindi voice (Hindi script)
function look(s,v){ const k=s.toLowerCase(), e=grown()?.hi[k]||DW[k]; return e?e[v]??e[0]:null }
function core(s,v){
  let r=look(s,v); if(r!=null) return r;
  const end=s.match(/[.!…]+$/)?.[0]||''; if(end&&(r=look(s.slice(0,-end.length),v))!=null) return r+(end.startsWith('!')?'!':v&&end==='.'?'।':end);
  for(const [re,f] of [...(grown()?.HP||[]),...P]){ const m=s.match(re); if(m){ const o=f(m,x=>tr(x,v)); return o[v]??o[0] } }
  const parts=s.split(/(?<=[.!?])\s+/); if(parts.length>1) return parts.map(p=>tr(p,v)).join(' ');
  if(/[a-z]{2}/i.test(s)) missing.add(s);
  return s }
function tr(s,v){
  s=String(s); if(!/[a-z]/i.test(s)) return s;
  const hit=memo[v].get(s); if(hit!=null) return hit;
  const m=s.match(/^([^\p{L}\p{N}+<"]*)(.*?)([^\p{L}\p{N}.!?…)>%"]*)$/su); let r=core(m[2],v); if(!v&&/^[A-Z]/.test(m[2])) r=cap(r);
  if(!v&&/[A-Z]{2}/.test(m[2])&&m[2]===m[2].toUpperCase()) r=r.toUpperCase();
  r=m[1]+r+m[3]; if(memo[v].size>900) memo[v].clear(); memo[v].set(s,r); return r }

const norm=s=>s.replace(/\s+/g,' ').trim(), done=[], attrs=[], subs=[];
function apply(){
  for(const [el,html] of done) el.innerHTML=html; for(const [el,a,val] of attrs) el.setAttribute(a,val); done.length=attrs.length=0;
  memo.forEach(m=>m.clear()); window.FMMode?.page();
  document.documentElement.lang=lang==='en'?'en-IN':'hi-Latn';
  document.querySelectorAll('select.langSel').forEach(s=>s.value=lang);
  if(lang==='en') return;
  (function walk(el){ if(/^(SCRIPT|STYLE|SELECT|CANVAS|SVG)$/i.test(el.tagName)) return;
    const n=norm(el.innerHTML), h=grown()?.pageHi[n]??H[n]; if(h!=null){ done.push([el,el.innerHTML]); el.innerHTML=h } else for(const c of [...el.children]) walk(c) })(document.body);
  document.querySelectorAll('[placeholder],[aria-label]').forEach(el=>{ for(const a of ['placeholder','aria-label']){ const val=el.getAttribute(a); if(val&&DW[val.toLowerCase()]){ attrs.push([el,a,val]); el.setAttribute(a,tr(val,0)) } } }) }
function set(l){ lang=l==='hinglish'?'hinglish':'en'; try{ localStorage.setItem(KEY,JSON.stringify(lang)) }catch{} apply(); subs.forEach(f=>f(lang)) }
document.addEventListener('change',e=>{ if(e.target.matches?.('select.langSel')) set(e.target.value) });

window.FMLang={ get on(){ return lang==='hinglish' }, T:s=>lang==='en'?s:tr(s,0), S:(s,hindi)=>tr(s,hindi?1:0), set, apply, onChange:f=>subs.push(f), missing, W, H };
})();
