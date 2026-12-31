/* FitMasti coach for Grown-up mode: a strict but warm trainer. Two voices, one character: Vyomika and Neil.
   ALL the coach's spoken lines live here, in English and Hinglish (in Hindi script, so the voices say it with an Indian accent). tools/coach-voice.py records them into coach/<voice>/<lang>/.
   POOL: 'name': [[English, Hinglish], ...]   the coach picks one and does not repeat it until the others are used.
   SAY: 'kid line' (small letters, no final . ! or …): 'pool', or several pools with spaces, said one after the other.
   {N} is the coach's name. In Hindi, {a|b} is the word for Neil | for Vyomika. After changing a line, run the tool again.
   Write what a trainer would really say out loud: short, everyday words, no jokes translated from the other language.
   Hinglish mixes Hindi and English in the same line (ready, speed, squat, break stay English). It is not pure Hindi.
   The recorded voices can't say ड़ and ढ़ well (pakadiye, thoda, khade), so use another word. A trainer says karo, not kijiye. */
(()=>{
const POOL={
/* ---- hello ---- */
hello:[['Hi, I am Coach {N}. Ready? Let\'s get moving.','हाय, मैं हूँ कोच {N}। रेडी हो? चलो, स्टार्ट करते हैं।'],['I am Coach {N}. Give me your best today.','मैं हूँ कोच {N}। आज फ़ुल एनर्जी चाहिए।'],['Coach {N} here. No excuses today.','हेलो, कोच {N} हियर। आज कोई बहाना नहीं!']],
greet:[['Good, you are here. Let\'s start.','आ गए? वेरी गुड। चलो, स्टार्ट करते हैं।'],['Come on, let\'s get to work.','चलो, आज का वर्कआउट शुरू करते हैं।'],['Ready? Then let\'s begin.','रेडी? तो चलो, स्टार्ट करते हैं।'],['Good to see you. No excuses today.','गुड, टाइम पर आए हो। अब वर्कआउट टाइम!']],
welcome:[['Welcome to FitMasti. Pick a session and let\'s get moving.','वेलकम टू फ़िट मस्ती! कोई भी सेशन सिलेक्ट करो, और स्टार्ट हो जाओ।']],
installed:[['Great. FitMasti is on your home screen. See you every day.','सुपर! फ़िट मस्ती अब होम स्क्रीन पर है। अब डेली मिलेंगे।']],
/* ---- praise, misses, streaks ---- */
praise:[['Good!','वेरी गुड!'],['That\'s it!','हाँ, परफ़ेक्ट!'],['Very good!','शाबाश!'],['Well done!','अरे वाह, सुपर!'],['Keep it like that.','गुड, ऐसे ही कंटिन्यू करो।'],['Now we are talking!','यह हुई ना बात!'],['Perfect!','एकदम परफ़ेक्ट!'],['Good speed!','स्पीड अच्छी है!'],['Come on, one more!','कम ऑन, एक और!'],['Looking strong!','क्या बात है, स्ट्रॉन्ग!']],
power:[['Strong!','स्ट्रॉन्ग!'],['Up! Good.','अप! वेरी गुड!'],['Good, a little lower.','गुड, और डाउन।'],['Back straight. Good.','बैक स्ट्रेट। वेरी गुड।'],['One more! Come on!','वन मोर! कम ऑन!'],['Push! Push!','पुश! और पुश!'],['Very good. Don\'t stop.','वेरी गुड। रुकना नहीं है।']],
calm:[['Good. Slowly.','गुड। स्लोली, आराम से।'],['Nice and easy.','हाँ, ऐसे ही, स्लो स्लो।'],['Shoulders loose.','शोल्डर्स रिलैक्स करो।'],['No hurry.','कोई जल्दी नहीं। आराम से।'],['Very good. Keep breathing.','वेरी गुड। ब्रीदिंग चालू रखो।']],
air:[['Good stretch!','गुड स्ट्रेच!'],['Very nice!','वेरी नाइस!'],['Keep those arms moving.','हाथ मूव करते रहो।'],['That\'s it!','हाँ, परफ़ेक्ट!']],
pose:[['Very good hold!','वेरी गुड होल्ड!'],['Great balance!','बैलेंस एकदम परफ़ेक्ट है!'],['That\'s the pose!','यह हुआ ना पोज़!'],['Steady. Well done.','शाबाश, एकदम स्टेडी।']],
gate:[['Perfect!','परफ़ेक्ट!'],['Clean!','वाह, एकदम क्लीन!'],['That\'s the one!','यस, यही शेप चाहिए था!']],
miss:[['No problem. Go again.','नो प्रॉब्लम। फिर से।'],['Missed it. Next one.','मिस हो गया। नेक्स्ट वाला कैच करो।'],['Focus. Again.','फ़ोकस। वन्स मोर।'],['It\'s okay, keep going.','इट्स ओके, कंटिन्यू करो।'],['Don\'t give up.','गिव अप नहीं करना है।']],
late:[['Too late. Be quick!','टू लेट! ज़रा जल्दी करो!'],['Time\'s up. Faster this time.','टाइम ओवर। इस बार और फ़ास्ट।'],['Come on, quickly!','कम ऑन, क्विक क्विक!']],
streak:[['What a streak! Don\'t stop now.','क्या स्ट्रीक है! अब रुकना नहीं है।'],['You have the rhythm. Keep it.','रिदम बन गई है। ऐसे ही मेंटेन करो।'],['Very good! Keep going.','वेरी गुड! कंटिन्यू करो।']],
more:[['Keep going!','कीप गोइंग! लगे रहो!'],['Don\'t stop!','स्टॉप नहीं करना है!'],['A little more!','बस, और पुश करो!']],
/* ---- start, count, time ---- */
go:[['Go!','गो!'],['Move!','मूव!']], hold:[['Hold it.','होल्ड करो।'],['Hold. Don\'t let go.','होल्ड करो। हिलना नहीं है।']],
up2:[['Rest is over. Let\'s go!','ब्रेक ओवर। चलो, स्टार्ट!'],['Ready? Go again!','रेडी? फिर से गो!'],['Come on, back to it!','कम ऑन, बैक टू वर्कआउट!']],
left15:[['Fifteen seconds left. Full power!','फ़िफ़्टीन सेकंड बाकी। फ़ुल पावर!'],['Last fifteen seconds. Don\'t stop!','लास्ट फ़िफ़्टीन सेकंड्स। रुकना नहीं है!'],['Just fifteen seconds more!','बस, फ़िफ़्टीन सेकंड और!']],
c_land:[['Land softly.','सॉफ़्ट लैंडिंग करो।']],c_light:[['Stay light on your feet.','फ़ीट लाइट रखो।']],c_chest:[['Keep your chest up.','चेस्ट अप रखो।']],c_bend:[['Bend your knees as you land.','लैंड करते टाइम नीज़ बेंड करो।']],
c_reach:[['Reach with both arms.','दोनों हाथ फ़ुल स्ट्रेच करो।']],c_arm:[['Use your whole arm.','पूरा आर्म यूज़ करो।']],c_should:[['Relax your shoulders.','शोल्डर्स रिलैक्स रखो।']],c_slow:[['Slow and easy.','स्लो, और आराम से।']],c_tall:[['Stand tall.','एकदम स्ट्रेट रहो।']],
/* ---- rest ---- */
breathe:[['Breathe in, and breathe out.','ब्रीद इन। और, ब्रीद आउट।']],
rest:[['Okay, take a rest.','ओके, अब रेस्ट करो।'],['Well done. Rest now.','वेल डन। अब रेस्ट टाइम।'],['Take a moment. Loosen your arms.','क्विक ब्रेक। हाथ रिलैक्स करो।']],
half:[['Half done. Short rest.','हाफ़ टाइम! चलो, रेस्ट करो।'],['Halfway there. Well done.','हाफ़ वर्कआउट डन। शाबाश।']],
nextpart:[['Well done. Short rest, then the next one.','वेल डन। क्विक ब्रेक, फिर नेक्स्ट राउंड।'],['That one is done. Take a breath.','यह राउंड कम्प्लीट। अब रेस्ट करो।']],
sprintrest:[['Rest a little. The next one is faster.','रेस्ट करो। नेक्स्ट रेस और फ़ास्ट होगी।'],['Take a breath. Then we run again.','क्विक ब्रेक। फिर रन करेंगे।']],
/* ---- results ---- */
end1:[['Good try. We will do better next time.','गुड ट्राय। नेक्स्ट टाइम और बेटर करेंगे।'],['Good start. Come back tomorrow.','स्टार्ट अच्छा है। कल फिर आना।'],['You did it. Keep at it every day.','वर्कआउट डन! बस, डेली करते रहो।']],
end2:[['Very good work. Now drink some water.','वेरी गुड वर्क। अब पानी पी लो।'],['Well done! You worked hard.','वेल डन! मस्त मेहनत की आज।'],['Great. Next time, three stars.','सुपर। नेक्स्ट टाइम, पूरे थ्री स्टार्स।']],
end3:[['Three stars! Excellent work!','थ्री स्टार्स! कमाल कर दिया!'],['Wow! That is how it\'s done!','वाह! इसे कहते हैं वर्कआउट!'],['Excellent! I am proud of you.','एक्सीलेंट! आज तो मज़ा आ गया!']],
best:[['And that is your new best!','और यह है न्यू बेस्ट स्कोर!'],['Your best score ever. Superb!','अब तक का बेस्ट स्कोर। सुपर!']],
alldone:[['The full routine is done. Well done! Now drink some water.','फ़ुल रूटीन कम्प्लीट! शाबाश! अब पानी पी लो।'],['All done. Very good work. See you tomorrow.','ऑल डन! वेरी गुड वर्क। कल फिर मिलेंगे।']],
/* ---- camera check ---- */
fit3:[['Fit your head, hips and feet in the lines.','हेड, हिप्स और फ़ीट, लाइन्स के अंदर लाओ।']],fit2:[['Fit your head and hips in the lines.','हेड और हिप्स, लाइन्स के अंदर लाओ।']],fits:[['Fit your head and shoulders in the lines.','हेड और शोल्डर्स, लाइन्स के अंदर लाओ।']],
hand1:[['Show me one hand.','कैमरा को एक हैंड दिखाओ।']],hand2:[['Hold up one hand. I need to see your fingers.','एक हैंड अप करो। फ़िंगर्स दिखनी चाहिए।']],handok:[['Good. I can see your hand.','परफ़ेक्ट। हैंड दिख रहा है।']],
blocked:[['The camera is blocked. Allow it in your browser settings, then try again.','कैमरा ब्लॉक है। ब्राउज़र सेटिंग्स में अलाउ करो, फिर ट्राय करो।']],nocam:[['The camera did not start. Close other apps that use it, then try again.','कैमरा स्टार्ट नहीं हुआ। कैमरा वाली दूसरी ऐप्स क्लोज़ करो, फिर ट्राय करो।']],camon:[['Turning on the camera.','कैमरा ऑन हो रहा है।']],
dark:[['It is too dark. Please turn on a light.','रूम में लाइट कम है। प्लीज़ लाइट ऑन करो।']],
nosee:[['I cannot see you yet. Stand in front of the camera.','अभी दिख नहीं रहे हो। कैमरा के सामने आओ।']],head:[['Move a little. I need to see your whole head.','ज़रा मूव करो। पूरा हेड दिखना चाहिए।']],feet:[['Step back a little. I need to see your feet.','एक स्टेप बैक। फ़ीट भी दिखने चाहिए।']],hips:[['Step back, so I can see your hips.','एक स्टेप बैक, ताकि हिप्स दिखें।']],shoulders:[['Sit back, so I can see your shoulders.','ज़रा बैक जाओ, ताकि शोल्डर्स दिखें।']],still:[['Good. Hold still.','परफ़ेक्ट। अब मूव मत करो।']],
lost:[['I can\'t see you. Come back in front.','दिख नहीं रहे हो। कैमरा के सामने आओ।'],['Where did you go? Come back.','कहाँ गए? फ़्रेम में वापस आओ।']],losthand:[['I cannot see your hand. Hold it up.','हैंड दिख नहीं रहा। अप करो।']],
small:[['Small room? No problem. We will do it right here.','स्मॉल रूम है? नो प्रॉब्लम। यहीं से करते हैं।']],
/* ---- what to do in each game ---- */
h_bunny:[['Keep jumping at one steady pace.','एक ही स्पीड में जंप करते रहो।']],
h_rope:[['Jump when the rope reaches your feet. Small jumps are enough.','रोप पैरों के पास आए, तो जंप करो। स्मॉल जंप भी चलेगा।']],
h_race:[['Run on the spot. Three short races, with rest in between.','अपनी जगह पर रन करना है। टोटल थ्री रेस, बीच में ब्रेक मिलेगा।']],
h_run:[['Run on the spot. Jump over the hurdles, and step aside when the road is blocked.','अपनी जगह पर रन करो। हर्डल आए तो जंप, रोड ब्लॉक हो तो साइड स्टेप।']],
h_rocket:[['Feet open. Go down, then stand up straight. Six squats make one set.','फ़ीट ओपन। डाउन जाओ, फिर स्टैंड अप। सिक्स स्क्वॉट्स का एक सेट है।']],
h_puddle:[['Go to the glowing pad, and jump on it.','जो पैड ग्लो कर रहा है, वहाँ जाओ और जंप करो।']],
h_gates:[['A gate will come. Make the same shape before it reaches you.','सामने से गेट आएगा। उससे पहले, बॉडी से वही शेप बनाओ।']],
h_bubbles:[['Stretch your arms and touch every bubble.','हाथ स्ट्रेच करो, और हर बबल को टच करो।']],
h_ninja:[['Touch each spot with the body part it shows. When I say duck, go down.','जो बॉडी पार्ट दिखे, उसी से टच करो। मैं डक बोलूँ, तो डाउन जाओ।']],
h_wash:[['Clean the window with big arm moves. Start from the top.','पूरा आर्म यूज़ करके विंडो क्लीन करो। टॉप से स्टार्ट करो।']],
h_kite:[['Arms up, the kite goes up. Arms down, it comes down. Catch the stars.','हाथ अप, तो काइट अप। हाथ डाउन, तो काइट डाउन। स्टार्स कलेक्ट करते जाओ।']],
h_garden:[['Shoulders loose. Tilt your head slowly, left and right.','शोल्डर्स रिलैक्स। नेक को स्लोली, लेफ़्ट और राइट टिल्ट करो।']],
h_posep:[['Make the pose you see on the card, and hold it.','कार्ड में जो पोज़ दिखे, वही बनाओ, और होल्ड करो।']],
h_rps:[['Rock, close your fist. Paper, open your hand. Scissors, two fingers. First to three wins.','रॉक, फ़िस्ट बनाओ। पेपर, हैंड ओपन। सीज़र्स, टू फ़िंगर्स। जो पहले थ्री पॉइंट जीते, वही विनर।']],
h_says:[['Move only when I say, {N} says. Otherwise, don\'t move.','जब मैं बोलूँ, {N} सेज़, तब ही मूव करना है। नहीं तो, फ़्रीज़!']],
h_warm:[['Watch me and do it with me. Take your time.','मुझे देखो, और साथ में करो। अपनी स्पीड से।']],
h_power:[['Do it with me. Full moves, no shortcuts.','मेरे साथ करो। हर मूव फ़ुल करना है, हाफ़ नहीं।']],
h_desk:[['Sit up straight, and do it slowly with me.','बैक स्ट्रेट रखो, और मेरे साथ स्लोली स्ट्रेच करो।']],
h_dance:[['Watch my steps, and dance on the beat.','मेरे स्टेप्स फ़ॉलो करो, और बीट पर डांस करो।']],
/* ---- moves with the coach ---- */
first:[['Let\'s start with this.','पहले यह वाला।']],next:[['Next one.','नेक्स्ट वन।']],
m_rope:[['Rope jumps. Small jumps, land softly.','रोप जंप्स। स्मॉल जंप, और सॉफ़्ट लैंडिंग।']],
m_march:[['March. Stand straight, and lift your knees one by one.','मार्च। बैक स्ट्रेट, और वन बाय वन नीज़ अप करो।']],
m_jacks:[['Jumping jacks. Feet out, hands up, and back.','जंपिंग जैक्स। फ़ीट आउट, हैंड्स अप, और वापस।']],
m_squat:[['Squats. Feet open, back straight. Go down, then stand up.','स्क्वॉट्स। फ़ीट ओपन, बैक स्ट्रेट। डाउन जाओ, फिर स्टैंड अप।']],
m_reach:[['Arms up. Stretch all the way up, then slowly down.','हैंड्स अप। पूरा ऊपर तक स्ट्रेच करो, फिर स्लोली डाउन।']],
m_plane:[['Arms out to the side. Keep them straight, and hold.','दोनों हाथ साइड में। एकदम स्ट्रेट रखो, और होल्ड करो।']],
m_star:[['Star pose. Feet open, arms up, and hold.','स्टार पोज़। फ़ीट ओपन, हैंड्स अप, और होल्ड।']],
m_side:[['Side stretch. One arm up, bend to the side, then change.','साइड स्ट्रेच। एक हाथ अप, साइड में बेंड करो, फिर चेंज।']],
m_tilt:[['Neck stretch. Sit straight. Bring your ear to your shoulder, slowly.','नेक स्ट्रेच। बैक स्ट्रेट। ईयर को शोल्डर की तरफ़ लाओ, स्लोली।']],
m_shrug:[['Shoulders. Lift them up to your ears, then let go.','शोल्डर श्रग्स। शोल्डर्स ईयर तक अप, फिर रिलैक्स।']],
q_down:[['Down.','डाउन।']],q_reach:[['Reach up.','हैंड्स अप।']],q_lh:[['Left hand up.','लेफ़्ट हैंड अप।']],q_rh:[['Right hand up.','राइट हैंड अप।']],q_tl:[['Tilt left.','टिल्ट लेफ़्ट।']],q_tr:[['Tilt right.','टिल्ट राइट।']],q_up:[['Up.','अप।']],
nudge:[['Come on, do it with me.','कम ऑन, मेरे साथ करो।'],['Don\'t just watch. Move with me!','सिर्फ़ देखना नहीं है। साथ में मूव करो!']],
target:[['Target done! Keep going!','टारगेट कम्प्लीट! कीप गोइंग!'],['That\'s the target. Can you do more?','टारगेट डन। और करेंगे?']],
welldone:[['Very well done!','वेरी वेल डन!'],['Good work!','शाबाश, गुड वर्क!']],
/* ---- dance ---- */
fivesix:[['Five, six, seven, eight!','फ़ाइव, सिक्स, सेवन, एट!']],danceend:[['What a dance! Superb!','वाह! क्या डांस किया!'],['Very good! That was fun.','सुपर! मज़ा आ गया!']],
groove:[['Right on the beat!','एकदम बीट पर!'],['Great rhythm!','क्या रिदम है!'],['Very nice! Keep dancing.','वेरी नाइस! डांस करते रहो।']],watchme:[['Watch me, then do it with me.','पहले मुझे देखो, फिर स्टेप कॉपी करो।']],
d_clap:[['Open wide, then clap.','हाथ ओपन, फिर क्लैप।']],d_fly:[['Arms up, then down.','हैंड्स अप, फिर डाउन।']],d_point:[['Point up, then across.','पॉइंट अप, फिर साइड में।']],d_wave:[['Arms up, and sway.','हैंड्स अप, और वेव करो।']],d_robot:[['One arm up, one arm down.','एक हाथ अप, एक हाथ डाउन।']],
d_bhangra:[['Hands up, lift your knees. Bhangra!','हैंड्स अप, नीज़ अप। भांगरा!']],d_twist:[['Swing your arms, left and right.','हाथ स्विंग करो, लेफ़्ट, राइट।']],d_flex:[['Show your muscles, then open wide.','मसल्स दिखाओ, फिर हाथ ओपन।']],d_punch:[['Punch up high. Swap arms.','पंच अप। अब हाथ चेंज।']],d_star:[['Clap, open, up high, clap.','क्लैप, ओपन, अप, क्लैप।']],
/* ---- games ---- */
sprint:[['Next race!','नेक्स्ट रेस!']],win:[['You win!','यू विन! जीत गए!'],['First place! Well done!','फ़र्स्ट प्लेस! शाबाश!']],raceloss:[['So close! Faster next time.','सो क्लोज़! नेक्स्ट टाइम और फ़ास्ट।'],['No problem. Move your feet faster.','नो प्रॉब्लम। फ़ीट और फ़ास्ट मूव करो।']],
runl:[['Step left!','लेफ़्ट स्टेप!']],runr:[['Step right!','राइट स्टेप!']],runfast:[['Sprint! Top speed!','स्प्रिंट! फ़ुल स्पीड!']],runnew:[['Next stretch. Keep running.','नेक्स्ट रोड। रन करते रहो।']],runlift:[['Run on the spot. Lift your knees.','अपनी जगह पर रन करो। नीज़ अप।']],
set:[['One set done!','वन सेट डन!'],['Set complete. Very good!','सेट कम्प्लीट। वेरी गुड!']],
hopl:[['Hop left.','लेफ़्ट में जंप।']],hopm:[['Middle.','सेंटर में।']],hopr:[['Hop right.','राइट में जंप।']],
g_up:[['Arms up.','हैंड्स अप।']],g_out:[['Arms out.','आर्म्स आउट।']],g_duck:[['Duck down.','डक डाउन।']],g_star:[['Star jump.','स्टार जंप।']],
n_hand:[['Hand.','हैंड।']],n_head:[['Head.','हेड।']],n_elbow:[['Elbow.','एल्बो।']],n_knee:[['Knee up.','नी अप।']],n_kick:[['Kick.','किक।']],n_jump:[['Jump.','जंप।']],
n_l1:[['Now use your elbows too.','अब एल्बो भी यूज़ करो।']],n_l2:[['Now use your knees too.','अब नीज़ भी यूज़ करो।']],n_l3:[['Now kicks too.','अब किक्स भी।']],
duck:[['Duck!','डक!']],leanl:[['Lean left!','लीन लेफ़्ट!']],leanr:[['Lean right!','लीन राइट!']],dodge:[['Nice save!','नाइस सेव!'],['Very quick!','क्या रिफ़्लेक्स है!'],['Well done!','वेल डन!']],
w_mud:[['The window is muddy. Clean it up.','विंडो डर्टी है। क्लीन कर दो।']],w_ice:[['There is ice on the window. Clean it up.','विंडो पर बर्फ़ जमी है। क्लीन कर दो।']],w_slime:[['Now there is green slime. Clean this too.','अब ग्रीन स्लाइम लगा है। इसे भी क्लीन करो।']],w_paint:[['Someone spilled paint here. Clean it up.','किसी ने पेंट गिरा दिया। क्लीन कर दो।']],
w_left:[['You missed a bit on the left.','लेफ़्ट साइड बाकी है।']],w_right:[['You missed a bit on the right.','राइट साइड बाकी है।']],w_mid:[['You missed a bit in the middle.','सेंटर बाकी है।']],w_done:[['All clean! Very good!','एकदम क्लीन! वेरी गुड!'],['It is shining! Well done.','विंडो चमक गई! शाबाश।']],
p_fly:[['One arm straight up, the other down.','एक हाथ स्ट्रेट अप, दूसरा डाउन।']],p_flex:[['Show your muscles, elbows at shoulder height.','मसल्स दिखाओ। एल्बो शोल्डर लेवल पर।']],p_knee:[['Lift one knee, and balance.','एक नी अप, और बैलेंस करो।']],p_over:[['Hands together, above your head.','दोनों हाथ हेड के ऊपर जॉइन करो।']],p_robot:[['Elbows close to your body, hands in front.','एल्बो बॉडी के पास, हैंड्स फ़्रंट में।']],p_tree:[['Tree pose. Hands together above, one foot up.','ट्री पोज़। हाथ ऊपर जॉइन करो, एक फ़ुट अप।']],p_star:[['Arms and legs, out wide.','आर्म्स और लेग्स, फ़ुल ओपन।']],p_plane:[['Both arms out to the side.','दोनों हाथ साइड में ओपन करो।']],p_squat:[['Go down into a squat, and hold.','स्क्वॉट में डाउन जाओ, और होल्ड करो।']],
r_rock:[['Rock.','रॉक।']],r_paper:[['Paper.','पेपर।']],r_sci:[['Scissors.','सीज़र्स।']],r_shoot:[['Show!','शूट!']],
r_win:[['Your point! Very good.','पॉइंट तुम्हारा! वेरी गुड।'],['You win this one!','यह राउंड तुम्हारा!']],r_lose:[['This one is mine!','यह पॉइंट मेरा!'],['I win this time. Go again.','इस बार मैं {जीता|जीती}। वन्स मोर।']],r_tie:[['It\'s a tie. Again.','टाई हो गया। फिर से।'],['Same sign! Once more.','दोनों का सेम साइन! वन्स मोर।']],r_none:[['I couldn\'t see your hand. Show it again.','हैंड साइन क्लियर नहीं दिखा। फिर से दिखाओ।']],r_tap:[['Choose a hand sign. We go again.','कोई एक साइन सिलेक्ट करो। फिर से करते हैं।']],
says:[['{N} says.','{N} सेज़।']],s_up:[['Hands up high.','हैंड्स अप।']],s_out:[['Arms out wide.','आर्म्स आउट।']],s_frog:[['Squat down.','स्क्वॉट में डाउन।']],s_one:[['One hand up.','वन हैंड अप।']],s_star:[['Make a star.','स्टार बनाओ।']],
trick:[['I didn\'t say it!','मैंने तो बोला ही नहीं!'],['Got you! Listen carefully.','गॉट यू! फ़ोकस से सुनो।']],listen:[['Very good. You are listening.','वेरी गुड! लिसनिंग परफ़ेक्ट है।'],['Good focus!','फ़ोकस सुपर है!']]
};
const NUM=['One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen','Twenty','Twenty one','Twenty two','Twenty three','Twenty four','Twenty five','Twenty six','Twenty seven','Twenty eight','Twenty nine','Thirty'],
  GIN=['वन','टू','थ्री','फ़ोर','फ़ाइव','सिक्स','सेवन','एट','नाइन','टेन','इलेवन','ट्वेल्व','थर्टीन','फ़ोर्टीन','फ़िफ़्टीन','सिक्सटीन','सेवंटीन','एटीन','नाइनटीन','ट्वेंटी','ट्वेंटी वन','ट्वेंटी टू','ट्वेंटी थ्री','ट्वेंटी फ़ोर','ट्वेंटी फ़ाइव','ट्वेंटी सिक्स','ट्वेंटी सेवन','ट्वेंटी एट','ट्वेंटी नाइन','थर्टी'];
NUM.forEach((n,i)=>{ POOL['num'+(i+1)]=[[n+'.',GIN[i]+'।']] });

const SAY={
'hi! i am coach kiwi':'hello','yay! fitmasti is on your home screen':'installed',"welcome to fitmasti! pick a game and let's move":'welcome',"small room? no problem! let's play right here":'small',
'go':'go',"let's go":'up2','hold it':'hold','great job! rest time. breathe in, and breathe out':'rest breathe','half time! take a little rest. breathe in, and breathe out':'half breathe','rest a little before the next race':'sprintrest',
'routine complete! you did it all. now drink some water':'alldone',
'boing':'praise','yay':'praise','higher':'power','skip skip':'praise','so fast':'praise','wow':'praise','keep going':'more','oops':'miss','trip':'miss','try again':'miss','you win':'win',
'step left':'runl','step right':'runr','sprint! run as fast as you can':'runfast','new place! keep running':'runnew','run on the spot! lift your knees':'runlift','green valley':'','sunny beach':'','night city':'','star land':'',
'up':'q_up','good':'power','yes':'praise','strong':'power','blast off':'set','splash':'praise','hop':'praise','ribbit':'praise','hop left':'hopl','hop to the middle':'hopm','hop right':'hopr',
'arms up':'g_up','arms out':'g_out','duck down':'g_duck','star jump':'g_star','perfect':'gate','whoosh':'gate','magic':'gate','bonk':'miss','+3 rainbow':'air',
'hand':'n_hand','head':'n_head','elbow':'n_elbow','knee up':'n_knee','kick':'n_kick','jump':'n_jump','elbows join in':'n_l1','knees join in':'n_l2','kicks join in':'n_l3','great duck':'dodge','super dodge':'dodge','duck':'duck','lean to the left':'leanl','lean to the right':'leanr',
'oh no, a muddy window! wipe it clean':'w_mud','brrr, a frosty window! wipe it clean':'w_ice','eww, green slime! wipe it clean':'w_slime','who splashed paint here? wipe it clean':'w_paint','you missed a spot on the left':'w_left','you missed a spot on the right':'w_right','you missed a spot in the middle':'w_mid','missed a spot':'',
'bump':'miss','wheee':'air','so high':'air','star power':'air','bloom':'calm','so pretty':'calm','perfect pose':'pose','you nailed it':'pose','so cool':'pose','wow, super':'pose','too slow':'late',
'fly like a superhero! one arm up high':'p_fly','strong arms! show your muscles':'p_flex','ninja kick! lift one knee up':'p_knee','ballerina! hands together over your head':'p_over','be a robot! elbows down, hands out front':'p_robot','be a tree! hands up together and one foot up':'p_tree','star jump! arms and legs out wide':'p_star','airplane! arms out wide and fly':'p_plane','frog squat! get down low':'p_squat',
'rock':'r_rock','paper':'r_paper','scissors':'r_sci','shoot':'r_shoot','oops, show me your hand sign! let us try again':'r_none','oops, tap a hand sign! let us try again':'r_tap',
'hands up high':'s_up','arms out wide':'s_out','squat down low':'s_frog','one hand up':'s_one','make a star':'s_star','great':'praise','super':'praise',"kiwi didn't say":'trick','good listening':'listen',
'target hit':'target','nice':'praise','well done':'welldone','good work':'welldone','down':'q_down','reach up':'q_reach','left hand up':'q_lh','right hand up':'q_rh','tilt left':'q_tl','tilt right':'q_tr','copy coach kiwi! you can do it':'nudge',
'five, six, seven, eight':'fivesix','what a dance':'danceend','super dancing':'groove','you have got the moves':'groove','love that groove':'groove','watch me and copy':'watchme',
'open wide, then clap':'d_clap','flap your wings':'d_fly','point up, then across':'d_point','sway your arms up high':'d_wave','one arm up, one arm down':'d_robot','hands up, lift your knees':'d_bhangra','swing your arms side to side':'d_twist','flex, then open wide':'d_flex','punch up high, swap arms':'d_punch','clap, open, up high, clap':'d_star',
'clap and open':'d_clap','butterfly':'d_fly','disco point':'d_point','ocean wave':'d_wave','robot rock':'d_robot','bhangra bounce':'d_bhangra','twist':'d_twist','muscle groove':'d_flex','sky punch':'d_punch','superstar':'d_star',
'rope jump':'m_rope','march':'m_march','jumping jacks':'m_jacks','squats':'m_squat','reach up move':'m_reach','airplane arms':'m_plane','star hold':'m_star','side reach':'m_side','head tilts':'m_tilt','shoulder shrugs':'m_shrug',
'fit your head, hips and feet in the lines':'fit3','fit your head and hips in the lines':'fit2','fit your head and shoulders in the lines':'fits','hold up one hand to the camera':'hand1','hold up one hand so i can see your fingers':'hand2','great! i can see your hand':'handok',
'the camera is blocked. ask a grown-up to allow it in the browser settings, then try again':'blocked','the camera did not start. close other apps using it, then try again':'nocam','turning on the camera':'camon',"it's too dark. turn on a light or face a window":'dark',"we can't see you yet. stand in front of the camera":'nosee','move so we can see your whole head':'head','step back a bit more so we can see your feet':'feet','step back so we can see your hips':'hips','sit back so we can see your shoulders':'shoulders','great! stay still':'still',
"oops! i can't see you. step back in":'lost',"oops! i can't see your hand. hold it up":'losthand',
'land softly':'c_land','stay light on your feet':'c_light','keep your chest up':'c_chest','bend your knees as you land':'c_bend','reach with both arms':'c_reach','use your whole arm':'c_arm','relax your shoulders':'c_should','slow and easy':'c_slow','stand tall':'c_tall'
};
// what each game's instructions become
const HOW={bunny:'h_bunny',rope:'h_rope',race:'h_race',run:'h_run',rocket:'h_rocket',puddle:'h_puddle',gates:'h_gates',bubbles:'h_bubbles',ninja:'h_ninja',wash:'h_wash',kite:'h_kite',garden:'h_garden',posep:'h_posep',rps:'h_rps',says:'h_says',dance:'h_dance',coachWarm:'h_warm',coachPower:'h_power',coachDesk:'h_desk'};
const key=s=>s.toLowerCase().replace(/[.!…]+$/,'').trim();
// lines with changing parts
const RX=[
 [/^Hi .+?! Let's play .+?\. (?:First, )?(.+)$/i,m=>'greet '+find(m[1])],
 [/^(First|Next) up: (.+?)! (.+)$/i,m=>m[1].toLowerCase()+' '+(SAY[key(m[2])+' move']||SAY[key(m[2])]||'')],
 [/^Next: (?:Hop|Zoom)!$/i,()=>'sprint'],[/^Next: (.+?)!$/i,m=>'next '+(SAY[key(m[1])]||'')],
 [/^Good work! Next: .+! Breathe in, and breathe out\.$/i,()=>'nextpart breathe'],
 [/^15 seconds left\. (.*?)\.?$/i,m=>'left15 '+(SAY[key(m[1])]||'')],
 [/^(\d+) (?:in a row|bubbles)!$/i,()=>'streak'],[/^Combo x\d+!$/i,()=>'streak'],[/^Sparkly clean!/i,()=>'w_done'],
 [/^(\d+)$/,m=>+m[1]>=1&&+m[1]<=30?'num'+m[1]:null],
 [/^(Good try|Great job|Super star)! You got .+? points! ?(.*)$/i,m=>({'good try':'end1','great job':'end2','super star':'end3'})[m[1].toLowerCase()]+(m[2]?' best':'')],
 [/^\w+ beats \w+! You win!$/i,()=>'r_win'],[/^\w+ beats \w+! Kiwi wins this one\.$/i,()=>'r_lose'],[/^Both \w+! It's a tie!$/i,()=>'r_tie'],
 [/^.+ wins!$/i,()=>'raceloss'],[/^Kiwi says, (.+)!$/i,m=>'says '+(SAY[key(m[1])]||'')]
];
let hows={};
// kid line in, names of the pools to say out ('' = say nothing, null = no recording for this line)
function find(s){ s=String(s).trim(); const k=key(s); if(k in hows) return hows[k]; if(k in SAY) return SAY[k]; for(const [re,f] of RX){ const m=s.match(re); if(m) return f(m) } return null }
const fill=(t,v)=>t.replace(/\{N\}/g,v.dev).replace(/\{([^|}]+)\|([^}]+)\}/g,(m,a,b)=>v.f?b:a);
const VOICES={vyomika:{name:'Vyomika',hi:'व्योमिका',f:true},neil:{name:'Neil',hi:'नील',f:false}};
const line=(id,i,v,hindi)=>fill(POOL[id][i][hindi?1:0],{dev:hindi?VOICES[v].hi:VOICES[v].name,f:VOICES[v].f});
// what to fetch before a game starts, so the coach is never late
const CORE='greet go num1 num2 num3 up2 left15 rest half breathe miss more streak lost nextpart end1 end2 end3 best',
 FIT='fit3 fit2 fits head feet hips shoulders still nosee', NEED={bunny:'praise power c_land',rope:'praise c_light',run:'n_jump duck runl runr runfast runnew runlift miss streak c_land',race:'sprint win raceloss sprintrest',rocket:'power set c_chest',puddle:'praise hopl hopm hopr c_bend',gates:'g_up g_out g_duck g_star gate',
 bubbles:'air c_reach',ninja:'n_hand n_head n_elbow n_knee n_kick n_jump n_l1 n_l2 n_l3 duck leanl leanr dodge c_light',wash:'w_mud w_ice w_slime w_paint w_left w_right w_mid w_done c_arm',kite:'air c_should',garden:'calm c_slow',
 posep:'p_fly p_flex p_knee p_over p_robot p_tree p_star p_plane p_squat pose late c_tall',rps:'hand1 hand2 handok losthand r_rock r_paper r_sci r_shoot r_win r_lose r_tie r_none r_tap',says:'says s_up s_out s_frog s_one s_star trick listen late praise',
 dance:'first next fivesix danceend groove watchme d_clap d_fly d_point d_wave d_robot d_bhangra d_twist d_flex d_punch d_star streak'},
 MOVE='first next hold praise more target welldone nudge '+Array.from({length:30},(_,i)=>'num'+(i+1)).join(' ')+' q_down q_reach q_lh q_rh q_tl q_tr q_up';
const need=(g,moves)=>(HOW[g]+' '+CORE+' '+FIT+' '+(NEED[g]||'')+(moves?' '+MOVE+' '+moves.map(m=>'m_'+m).join(' '):'')).split(' ');
const REC=1;   // raise this after recording lines again
window.FMCoach={POOL,SAY,HOW,VOICES,REC,NEED,CORE,FIT,MOVE,need,find,line,setHows(h){ hows={}; for(const g in h) if(HOW[g]) hows[key(h[g])]=HOW[g] }};
})();
