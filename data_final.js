const database = {
            tenses: {
                title: "1. Tenses (All)",
                type: "grammar",
                summary: `
                <h3>⏱️ Quick Summary</h3>
                <ul>
                    <li><strong>Present Simple:</strong> Habits/Facts (<em>"Water boils at 100°C"</em>).</li>
                    <li><strong>Present Continuous:</strong> Now/Future Plans (<em>"I am meeting him tomorrow"</em>).</li>
                    <li><strong>Past Simple:</strong> Finished time (<em>"I went yesterday"</em>).</li>
                    <li><strong>Past Continuous:</strong> Actions in progress (<em>"I was sleeping when..."</em>).</li>
                    <li><strong>Present Perfect:</strong> Experience/Result (<em>"I have lost my keys"</em>).</li>
                    <li><strong>Future:</strong> <strong>Will</strong> (prediction), <strong>Going to</strong> (evidence).</li>
                </ul>
                <div class="example-box">
                    <strong>Tip:</strong> Stative Verbs (want, know, like) NEVER take -ing!<br>
                    Correct: "I want water." (Not "I am wanting")
                </div>
            `,
                questions: [
                    { q: "The train ______ at 9:00 PM tonight.", options: ["leaves", "is leaving", "will leave", "leave"], ans: 0, expl: "[Exam 2024] Timetables use Present Simple." },
                    { q: "Look at that eagle! It ______ away in a few moments!", options: ["is going to fly", "will have flown", "is flying", "flies"], ans: 0, expl: "[Exam 2024] Prediction based on visible evidence -> Going to." },
                    { q: "According to the weather forecast, there ______ a rainstorm.", options: ["is about to be", "will be", "is predicted to be", "was going to be"], ans: 1, expl: "[Exam 2024] Forecasts use Will." },
                    { q: "Mmm! The cake in the oven ______ great!", options: ["is smelling", "smells", "has been smelling", "was smelling"], ans: 1, expl: "[Exam 2024] Stative verb 'Smell'." },
                    { q: "When we lived near the beach, we ______ swim every day.", options: ["can", "should", "would", "have to"], ans: 2, expl: "[Exam 2024] Past habit -> Would." },
                    { q: "Recently, I ______ of trying out this new app.", options: ["have been thinking", "am thinking", "thought", "had thought"], ans: 0, expl: "[Exam 2024] 'Recently' -> Pres. Perfect Continuous." },
                    { q: "Peter ______ for the tournament for over a year.", options: ["had been training", "was training", "has been training", "has been trained"], ans: 2, expl: "[Exam 2024] Duration -> Pres. Perfect Continuous." },
                    { q: "Beatrice came home and ______ tired because she ______ camping.", options: ["goes / was going", "felt / was gone", "fell / has gone", "went / had gone"], ans: 3, expl: "[Exam 2024] Past Perf happened before Past Simple." },
                    { q: "She ______ to the supermarket. (She is not here)", options: ["has been", "had been", "has gone", "had gone"], ans: 2, expl: "[Exam 2023] Has gone = Went and hasn't returned." },
                    { q: "What ______ at 8 o'clock last night?", options: ["did you do", "were you doing", "you did", "had you done"], ans: 1, expl: "[Exam 2023] Specific past time -> Past Continuous." },
                    { q: "When Jane was three, she ______ play computer games.", options: ["didn't use to", "used to", "never used", "wasn't used to"], ans: 0, expl: "[Exam 2023] Negative past habit -> Didn't use to." },
                    { q: "How long ______ you ______ Peter?", options: ["are knowing", "do... know", "did... know", "have... known"], ans: 3, expl: "[Exam 2021] 'Know' is stative + Duration." },
                    { q: "______ you ______ that sound?", options: ["Are ... hearing", "Do... hear", "Did ... listen", "Do... listen"], ans: 1, expl: "[Exam 2021] Stative verb 'Hear'." },
                    { q: "Quiet please! I ______ to listen to the news.", options: ["try", "am trying", "tried", "have tried"], ans: 1, expl: "Action happening NOW -> Present Continuous." },
                    { q: "Water ______ at 100 degrees Celsius.", options: ["boils", "is boiling", "boil", "boiled"], ans: 0, expl: "Scientific fact -> Present Simple." },
                    { q: "He usually ______ to school by bus.", options: ["goes", "is going", "go", "gone"], ans: 0, expl: "Habit (usually) -> Present Simple." },
                    { q: "Look! The bus ______.", options: ["comes", "is coming", "came", "has come"], ans: 1, expl: "Action happening now (Look!) -> Present Continuous." },
                    { q: "I ______ what you mean.", options: ["am understanding", "understand", "understood", "have understood"], ans: 1, expl: "Stative verb 'Understand' -> Simple Present." },
                    { q: "She ______ tennis every Sunday.", options: ["plays", "is playing", "play", "played"], ans: 0, expl: "Regular habit -> Present Simple." },
                    { q: "We ______ for a new house at the moment.", options: ["look", "are looking", "looked", "have looked"], ans: 1, expl: "Temporary action (at the moment) -> Present Continuous." },
                    { q: "They ______ TV right now.", options: ["watch", "are watching", "watched", "have watched"], ans: 1, expl: "Action right now -> Present Continuous." },
                    { q: "My father ______ in a bank.", options: ["works", "is working", "work", "worked"], ans: 0, expl: "Permanent state -> Present Simple." },
                    { q: "It ______ when I woke up this morning.", options: ["rained", "was raining", "rains", "had rained"], ans: 1, expl: "Background action in progress -> Past Continuous." },
                    { q: "We ______ football yesterday afternoon.", options: ["played", "were playing", "play", "have played"], ans: 0, expl: "Finished action at specific time -> Past Simple." },
                    { q: "While I ______ down the street, I saw an old friend.", options: ["walked", "was walking", "walk", "am walking"], ans: 1, expl: "Long action interrupted -> Past Continuous." },
                    { q: "He ______ his leg while he was skiing.", options: ["broke", "was breaking", "break", "broken"], ans: 0, expl: "Short action interrupting long action -> Past Simple." },
                    { q: "What ______ you ______ at 6pm yesterday?", options: ["did / do", "were / doing", "do / do", "have / done"], ans: 1, expl: "Action in progress at specific past time -> Past Continuous." },
                    { q: "I ______ my homework and then I went to bed.", options: ["finished", "was finishing", "finish", "had finished"], ans: 0, expl: "Sequence of events -> Past Simple." },
                    { q: "She ______ when the phone rang.", options: ["slept", "was sleeping", "sleeps", "has slept"], ans: 1, expl: "Interrupted action -> Past Continuous." },
                    { q: "Did you ______ the match last night?", options: ["watch", "watched", "watching", "watches"], ans: 0, expl: "Did + Base Verb." },
                    { q: "We ______ to the cinema last weekend.", options: ["go", "went", "were going", "gone"], ans: 1, expl: "Finished past action -> Went." },
                    { q: "I ______ my keys. I can't find them.", options: ["lost", "have lost", "lose", "am losing"], ans: 1, expl: "Result is important now -> Present Perfect." },
                    { q: "She ______ to Paris in 2019.", options: ["went", "has gone", "goes", "was going"], ans: 0, expl: "Specific past time (2019) -> Past Simple." },
                    { q: "______ you ever ______ sushi?", options: ["Did / eat", "Have / eaten", "Do / eat", "Are / eating"], ans: 1, expl: "Experience (ever) -> Present Perfect." },
                    { q: "I ______ him for ten years.", options: ["know", "have known", "am knowing", "knew"], ans: 1, expl: "State continuing from past to now -> Present Perfect." },
                    { q: "He ______ three books last year.", options: ["wrote", "has written", "writes", "was writing"], ans: 0, expl: "Finished time period (last year) -> Past Simple." },
                    { q: "I ______ three books this week.", options: ["read", "have read", "reading", "am reading"], ans: 1, expl: "Unfinished time period (this week) -> Present Perfect." },
                    { q: "I think it ______ rain later.", options: ["will", "is going to", "is raining", "rains"], ans: 0, expl: "Prediction/Opinion -> Will." },
                    { q: "Look at those clouds! It ______ rain.", options: ["will", "is going to", "rains", "raining"], ans: 1, expl: "Evidence -> Going to." },
                    { q: "I promise I ______ help you.", options: ["am going to", "will", "am helping", "help"], ans: 1, expl: "Promise -> Will." },
                    { q: "When I arrived, the train ______ already left.", options: ["has", "had", "was", "did"], ans: 1, expl: "Past Perfect (Before past action)." },
                    { q: "She was tired because she ______ all day.", options: ["worked", "had been working", "has worked", "works"], ans: 1, expl: "Cause of past feeling -> Past Perfect Continuous." },
                    { q: "I ______ play tennis, but now I play football.", options: ["used to", "use to", "was used to", "would"], ans: 0, expl: "Past habit that changed -> Used to." },
                    { q: "She ______ never ______ sushi before that night.", options: ["has / eaten", "had / eaten", "did / eat", "was / eating"], ans: 1, expl: "Past Perfect (Before that night)." },
                    { q: "He ______ be fat, but now he is thin.", options: ["used to", "would", "uses to", "was"], ans: 0, expl: "Past state -> Used to (Would cannot be used for states)." }
                ]
            },
            modals: {
                title: "2. Modals & Conditionals",
                type: "grammar",
                summary: `
                <h3>📝 Rules Breakdown</h3>
                <p><strong>Must vs Have to:</strong> 'Must' is for strong feelings/laws. 'Have to' is for external rules (school).</p>
                <p><strong>Can't vs Mustn't:</strong> 'Can't' means impossible. 'Mustn't' means forbidden.</p>
                <p><strong>Conditionals:</strong></p>
                <ul>
                    <li><strong>0:</strong> Fact (If + Pres, Pres).</li>
                    <li><strong>1st:</strong> Future (If + Pres, Will).</li>
                    <li><strong>2nd:</strong> Imaginary (If + Past, Would).</li>
                </ul>
                <div class="example-box">
                    <strong>Trick:</strong> "Unless" means "If... not".
                </div>
            `,
                questions: [
                    { q: "Linda ______ away on holiday. I haven't seen her car.", options: ["must be", "can't be", "shouldn't be", "might not be"], ans: 0, expl: "[Exam 2024] Deduction (Sure it's true)." },
                    { q: "The doctor told me I ______ eat less meat.", options: ["shouldn't", "ought to", "need", "won't"], ans: 1, expl: "[Exam 2024] Advice -> Ought to." },
                    { q: "Let's go to the cinema, ______ we?", options: ["could", "will", "wouldn't", "shall"], ans: 3, expl: "[Exam 2024] Tag for 'Let's' -> Shall we?" },
                    { q: "If I ______ a good student, I would want to become an astronaut.", options: ["were", "am", "have been", "had been"], ans: 0, expl: "[Exam 2024] 2nd Conditional -> If I were." },
                    { q: "Will you buy me the bicycle if I ______ really well?", options: ["do", "had done", "will do", "have done"], ans: 0, expl: "[Exam 2024] 1st Conditional." },
                    { q: "It's too early! He ______ be awake yet.", options: ["mustn't be", "couldn't be", "can't be", "may not be"], ans: 3, expl: "[Exam 2023] Possibility -> May not be." },
                    { q: "I won't help you ______ you tell me the truth.", options: ["if", "unless", "provided", "when"], ans: 1, expl: "[Exam 2023] Unless = If not." },
                    { q: "What ______ if you had the power?", options: ["will you do", "would you do", "do you do", "did you do"], ans: 1, expl: "[Exam 2023] 2nd Conditional." },
                    { q: "We ______ wake up early on Sundays; no school.", options: ["mustn't", "didn't have to", "needn't", "shouldn't"], ans: 2, expl: "[Exam 2022] Lack of obligation -> Needn't." },
                    { q: "You ______ touch that! It's dangerous.", options: ["don't have to", "mustn't", "shouldn't", "needn't"], ans: 1, expl: "[Exam] Prohibition -> Mustn't." },
                    { q: "I ______ ride a bike when I was four.", options: ["can", "could", "should", "might"], ans: 1, expl: "Past ability -> Could." },
                    { q: "We ______ buy bread; we have plenty.", options: ["mustn't", "don't have to", "can't", "shouldn't"], ans: 1, expl: "Don't have to = Not necessary." },
                    { q: "______ I use your phone?", options: ["Must", "May", "Should", "Have"], ans: 1, expl: "Permission -> May/Can." },
                    { q: "He ______ be rich. He owns three Ferraris.", options: ["must", "can", "should", "needs"], ans: 0, expl: "Logical deduction -> Must." },
                    { q: "You ______ see a dentist about that tooth.", options: ["ought", "should", "must", "have"], ans: 1, expl: "Advice -> Should." },
                    { q: "Drivers ______ stop at red lights.", options: ["could", "must", "may", "might"], ans: 1, expl: "Law/Rule -> Must." },
                    { q: "______ we go to the cinema?", options: ["Will", "Shall", "Must", "Ought"], ans: 1, expl: "Suggestion -> Shall we?" },
                    { q: "If it rains tomorrow, we ______ inside.", options: ["stay", "will stay", "stayed", "would stay"], ans: 1, expl: "1st Conditional -> Will." },
                    { q: "If I ______ you, I would study harder.", options: ["was", "am", "were", "be"], ans: 2, expl: "2nd Conditional -> If I were." },
                    { q: "She ______ speak three languages.", options: ["can", "may", "must", "should"], ans: 0, expl: "Ability -> Can." },
                    { q: "I ______ find my keys anywhere.", options: ["can't", "mustn't", "shouldn't", "needn't"], ans: 0, expl: "Inability -> Can't." },
                    { q: "You ______ tell anyone. It's a secret.", options: ["don't have to", "mustn't", "needn't", "might not"], ans: 1, expl: "Prohibition -> Mustn't." },
                    { q: "If you heat ice, it ______.", options: ["melt", "melts", "will melt", "melted"], ans: 1, expl: "0 Conditional -> Present." },
                    { q: "I ______ help you if you want.", options: ["will", "would", "did", "am"], ans: 0, expl: "Offer/1st Conditional." },
                    { q: "If I had money, I ______ a car.", options: ["will buy", "bought", "would buy", "buy"], ans: 2, expl: "2nd Conditional." },
                    { q: "You ______ smoke in the hospital.", options: ["mustn't", "don't have to", "needn't", "shouldn't"], ans: 0, expl: "Prohibition -> Mustn't." },
                    { q: "She ______ come to the party. She is busy.", options: ["might not", "must not", "can't", "shouldn't"], ans: 0, expl: "Possibility -> Might not." },
                    { q: "______ I help you with those bags?", options: ["Will", "Shall", "Must", "Would"], ans: 1, expl: "Offer -> Shall." },
                    { q: "If it is sunny, we ______ to the beach.", options: ["go", "will go", "went", "would go"], ans: 1, expl: "1st Conditional." },
                    { q: "If I lived in London, I ______ learn English fast.", options: ["will", "would", "can", "may"], ans: 1, expl: "2nd Conditional." }
                ]
            },
            essentials: {
                title: "3. Grammar Essentials",
                type: "grammar",
                summary: `
                <h3>📚 Essential Rules</h3>
                <p><strong>Quantifiers:</strong> <strong>Some</strong> (positive), <strong>Any</strong> (negative/question). <strong>Much</strong> (uncountable), <strong>Many</strong> (countable).</p>
                <p><strong>Relatives:</strong> <strong>Who</strong> (people), <strong>Which</strong> (things), <strong>Whose</strong> (possession).</p>
                <div class="example-box">
                    <strong>Mistake:</strong> "I have a few money." ❌<br>
                    <strong>Correct:</strong> "I have a little money." ✅
                </div>
            `,
                questions: [
                    { q: "Helen, ______ father is a dentist, is my friend.", options: ["whose", "that her", "who is", "of whom"], ans: 0, expl: "[Exam 2024] Possession -> Whose." },
                    { q: "The news ______ good today.", options: ["are", "is", "would be", "were"], ans: 1, expl: "[Exam 2024] News is singular." },
                    { q: "He stopped ______ when the teacher looked.", options: ["to talk", "talking", "the talk", "be talkative"], ans: 1, expl: "[Exam 2024] Stop + ing." },
                    { q: "My parents let me ______ out late.", options: ["going", "to go", "go", "gone"], ans: 2, expl: "[Exam 2024] Let + Base Verb." },
                    { q: "Wow! You have a new PlayStation, ______?", options: ["have you", "haven't you", "do you", "don't you"], ans: 3, expl: "[Exam 2023] Tag for 'Have'." },
                    { q: "The photos ______ I am proud of are from Kenya.", options: ["of which", "who", "whose", "which"], ans: 3, expl: "[Exam 2023] Things -> Which." },
                    { q: "Bill went to stores ______ he could compare prices.", options: ["because", "and", "so that", "that"], ans: 2, expl: "[Exam 2023] So that + could." },
                    { q: "Your mom works as a doctor, ______?", options: ["doesn't she", "didn't she", "isn't she", "hasn't she"], ans: 0, expl: "[Exam 2022] Works -> Doesn't she." },
                    { q: "Our teacher, ______ name is Ms. Brown, is nice.", options: ["whom", "which", "whose", "that"], ans: 2, expl: "[Exam 2022] Possession -> Whose." },
                    { q: "Would you like ______ cake? No, I've had ______.", options: ["some... enough", "some... any", "any... some", "much... more"], ans: 0, expl: "[Exam 2022] Offer -> Some. Stop -> Enough." },
                    { q: "I have ______ friends.", options: ["a few", "a little", "much", "any"], ans: 0, expl: "Countable + Positive -> A few." },
                    { q: "There is very ______ water left.", options: ["few", "little", "many", "some"], ans: 1, expl: "Uncountable + Negative -> Little." },
                    { q: "How ______ money do you need?", options: ["many", "much", "few", "lot"], ans: 1, expl: "Money (Uncountable) -> Much." },
                    { q: "I don't have ______ time.", options: ["some", "any", "no", "many"], ans: 1, expl: "Negative -> Any." },
                    { q: "Would you like ______ coffee?", options: ["some", "any", "no", "few"], ans: 0, expl: "Offer -> Some." },
                    { q: "There are ______ apples on the table.", options: ["much", "many", "a little", "any"], ans: 1, expl: "Countable -> Many." },
                    { q: "I have ______ idea what to do.", options: ["no", "any", "some", "none"], ans: 0, expl: "I have NO idea." },
                    { q: "We have ______ of time.", options: ["many", "plenty", "much", "some"], ans: 1, expl: "Plenty of = A lot of." },
                    { q: "There are too ______ people here.", options: ["much", "many", "few", "little"], ans: 1, expl: "Countable -> Many." },
                    { q: "He has ______ patience.", options: ["few", "little", "many", "a few"], ans: 1, expl: "Uncountable -> Little." },
                    { q: "This is the man ______ helped me.", options: ["who", "which", "whose", "where"], ans: 0, expl: "Person -> Who." },
                    { q: "The book ______ is on the table is mine.", options: ["who", "which", "whose", "where"], ans: 1, expl: "Thing -> Which." },
                    { q: "That is the house ______ I was born.", options: ["who", "which", "where", "that"], ans: 2, expl: "Place -> Where." },
                    { q: "The girl ______ mother is a teacher is my friend.", options: ["who", "which", "whose", "that"], ans: 2, expl: "Possession -> Whose." },
                    { q: "I met a woman ______ speaks six languages.", options: ["which", "who", "whose", "where"], ans: 1, expl: "Person -> Who." },
                    { q: "The car ______ he bought is fast.", options: ["who", "whose", "where", "that"], ans: 3, expl: "Thing -> That/Which." },
                    { q: "Do you know the boy ______ sits next to me?", options: ["who", "which", "whose", "where"], ans: 0, expl: "Person -> Who." },
                    { q: "This is the shop ______ sells good shoes.", options: ["who", "where", "which", "whose"], ans: 2, expl: "Thing/Place as subject -> Which." },
                    { q: "The man ______ car was stolen is angry.", options: ["who", "which", "whose", "that"], ans: 2, expl: "Possession -> Whose." },
                    { q: "1990 was the year ______ I was born.", options: ["where", "when", "which", "who"], ans: 1, expl: "Time -> When." },
                    { q: "He is ______ than me.", options: ["taller", "tall", "tallest", "more tall"], ans: 0, expl: "Comparative -> Taller." },
                    { q: "This is the ______ book I have ever read.", options: ["good", "better", "best", "goodest"], ans: 2, expl: "Superlative -> Best." },
                    { q: "She is as ______ as her mother.", options: ["beautiful", "more beautiful", "most beautiful", "beautifuler"], ans: 0, expl: "As...as -> Base form." },
                    { q: "It is ______ to run than to walk.", options: ["hard", "harder", "hardest", "more hard"], ans: 1, expl: "Comparative -> Harder." },
                    { q: "The movie was ______ boring.", options: ["very", "too", "enough", "much"], ans: 0, expl: "Emphatic -> Very." },
                    { q: "He is not old ______ to drive.", options: ["too", "enough", "very", "so"], ans: 1, expl: "Adj + Enough." },
                    { q: "The coffee is ______ hot to drink.", options: ["enough", "too", "very", "much"], ans: 1, expl: "Too + Adj = Negative result." },
                    { q: "She sings ______.", options: ["good", "bad", "beautifully", "beautiful"], ans: 2, expl: "Adverb describes verb -> Beautifully." },
                    { q: "He drives ______.", options: ["careful", "carefully", "slow", "bad"], ans: 1, expl: "Adverb -> Carefully." },
                    { q: "This test is ______ than the last one.", options: ["easy", "easier", "easiest", "more easy"], ans: 1, expl: "Comparative -> Easier." },
                    { q: "You are coming, ______?", options: ["are you", "aren't you", "do you", "don't you"], ans: 1, expl: "Positive -> Negative Tag." },
                    { q: "She doesn't like milk, ______?", options: ["does she", "doesn't she", "is she", "isn't she"], ans: 0, expl: "Negative -> Positive Tag." },
                    { q: "They went to the park, ______?", options: ["did they", "didn't they", "do they", "don't they"], ans: 1, expl: "Past Simple -> Didn't they." },
                    { q: "He can swim, ______?", options: ["can he", "can't he", "does he", "is he"], ans: 1, expl: "Modal -> Can't he." },
                    { q: "I am late, ______?", options: ["am not I", "amn't I", "aren't I", "don't I"], ans: 2, expl: "Exception: Aren't I." },
                    { q: "Let's go, ______?", options: ["shall we", "will we", "do we", "should we"], ans: 0, expl: "Let's -> Shall we." },
                    { q: "Open the door, ______?", options: ["will you", "do you", "don't you", "shall you"], ans: 0, expl: "Imperative -> Will you/Won't you." },
                    { q: "She has a car, ______?", options: ["has she", "hasn't she", "doesn't she", "didn't she"], ans: 2, expl: "Have (possession) -> Doesn't she (usually)." },
                    { q: "You haven't seen him, ______?", options: ["have you", "haven't you", "did you", "do you"], ans: 0, expl: "Present Perfect -> Have you." },
                    { q: "He plays football, ______?", options: ["plays he", "doesn't he", "does he", "is he"], ans: 1, expl: "Present Simple -> Doesn't he." },
                    { q: "The police ______ coming.", options: ["is", "are", "was", "has"], ans: 1, expl: "Police is Plural." },
                    { q: "My hair ______ short.", options: ["is", "are", "were", "have"], ans: 0, expl: "Hair is Uncountable (Singular)." },
                    { q: "I need some ______.", options: ["advice", "advices", "piece of advices", "advise"], ans: 0, expl: "Advice is Uncountable." },
                    { q: "Look at the ______ in the field.", options: ["sheeps", "sheep", "sheepes", "ships"], ans: 1, expl: "Sheep -> Sheep (Irregular)." },
                    { q: "The ______ are playing.", options: ["children", "childs", "childrens", "child"], ans: 0, expl: "Child -> Children." },
                    { q: "I lost my ______.", options: ["glasses", "glass", "pair of glass", "glasse"], ans: 0, expl: "Glasses (plural)." },
                    { q: "The meeting is ______ Monday.", options: ["in", "on", "at", "by"], ans: 1, expl: "Day -> On." },
                    { q: "I was born ______ 1990.", options: ["in", "on", "at", "during"], ans: 0, expl: "Year -> In." },
                    { q: "See you ______ 5 o'clock.", options: ["in", "on", "at", "to"], ans: 2, expl: "Time -> At." },
                    { q: "The cat is ______ the table.", options: ["under", "between", "in", "through"], ans: 0, expl: "Position -> Under." }
                ]
            },
            vocab: {
                title: "4. Vocabulary & Collocations",
                type: "vocab",
                summary: `
                <h3>🗣️ Vocabulary Tips</h3>
                <p><strong>Context is King:</strong> Look at the whole sentence (e.g. <em>"garbage"</em> connects to <em>"recycle"</em>).</p>
                <p><strong>Exam Topics:</strong> Environment, Feelings (anxious, creative), Daily Life.</p>
                <p><strong>Prepositions:</strong> <em>Good AT, Afraid OF, Interested IN.</em></p>
            `,
                questions: [
                    { q: "The numbers on the screen were only ______ for one second.", options: ["visible", "blind", "dark", "hidden"], ans: 0, expl: "[Text 2024] Visible = Able to be seen." },
                    { q: "You need to ______ on your homework and stop looking out the window.", options: ["wonder", "focus", "dream", "switch"], ans: 1, expl: "[Text 2024] Focus = Pay attention." },
                    { q: "Daydreaming can actually contain a hidden ______ for your brain.", options: ["danger", "problem", "benefit", "mistake"], ans: 2, expl: "[Text 2024] Benefit = Something good/helpful." },
                    { q: "When you are bored, your mind might start ______.", options: ["wandering", "running", "striking", "pressing"], ans: 0, expl: "[Text 2024] Mind wandering = Daydreaming/Thinking about other things." },
                    { q: "She had a very ______ idea for her art project.", options: ["creative", "boring", "usual", "familiar"], ans: 0, expl: "[Text 2024] Creative = Having new/imaginative ideas." },
                    { q: "The computer will ______ to your answers immediately.", options: ["ask", "respond", "question", "switch"], ans: 1, expl: "[Text 2024] Respond = Answer/React." },
                    { q: "It is an ______ task; everyone knows how to do it.", options: ["impossible", "easy", "complex", "incorrect"], ans: 1, expl: "[Text 2024] Easy = Not difficult." },
                    { q: "The families lived near a ______ where they found old trash.", options: ["park", "landfill", "school", "beach"], ans: 1, expl: "[Text 2023] Landfill = Place where garbage is thrown." },
                    { q: "They ______ the garbage into musical instruments.", options: ["transformed", "destroyed", "bought", "threw"], ans: 0, expl: "[Text 2023] Transform = Change into something else." },
                    { q: "The children now have good ______ for their future.", options: ["prospects", "problems", "fears", "trash"], ans: 0, expl: "[Text 2023] Prospects = Opportunities/Chances." },
                    { q: "We should not ______ things thoughtlessly; we can recycle them.", options: ["keep", "save", "discard", "play"], ans: 2, expl: "[Text 2023] Discard = Throw away." },
                    { q: "The orchestra has ______ in over 40 countries.", options: ["played", "performed", "acted", "done"], ans: 1, expl: "[Text 2023] Perform = Play music/act on stage." },
                    { q: "It was a ______ opportunity; it happens only once in a lifetime.", options: ["common", "boring", "unique", "bad"], ans: 2, expl: "[Text 2023] Unique = One of a kind." },
                    { q: "They sell the recycled items to make a ______.", options: ["life", "living", "live", "alive"], ans: 1, expl: "[Text 2023] Make a living = Earn money to survive." },
                    { q: "If you are sad, you might need some ______.", options: ["encouragement", "punishment", "homework", "silence"], ans: 0, expl: "[Text 2022] Encouragement = Words that give hope/confidence." },
                    { q: "The students faced ______ situations like the pandemic.", options: ["fun", "tough", "easy", "joyful"], ans: 1, expl: "[Text 2022] Tough = Difficult/Hard." },
                    { q: "The hotline gives ______ to people who call it.", options: ["money", "advice", "food", "tests"], ans: 1, expl: "[Text 2022] Advice = Suggestions on what to do." },
                    { q: "The teacher wanted to bring ______ back into their lives.", options: ["joy", "fear", "anger", "work"], ans: 0, expl: "[Text 2022] Joy = Happiness." },
                    { q: "Before the test, I felt very ______ and nervous.", options: ["calm", "anxious", "happy", "brave"], ans: 1, expl: "[Text 2022] Anxious = Worried/Nervous." },
                    { q: "The project was ______ by the art teacher.", options: ["created", "broken", "slept", "eaten"], ans: 0, expl: "[Text 2022] Created = Made/Started." },
                    { q: "The elephants live together in a large ______.", options: ["school", "herd", "flock", "pack"], ans: 1, expl: "[Text 2021] Herd = Group of elephants/cows." },
                    { q: "The young male elephant wants to be ______.", options: ["independent", "baby", "dependent", "weak"], ans: 0, expl: "[Text 2021] Independent = Do things alone/without help." },
                    { q: "He is very ______; he wants to learn about everything.", options: ["curious", "bored", "scared", "lazy"], ans: 0, expl: "[Text 2021] Curious = Wanting to know/learn." },
                    { q: "The older elephants act as ______ to the younger ones.", options: ["enemies", "mentors", "pets", "toys"], ans: 1, expl: "[Text 2021] Mentor = Teacher/Guide." },
                    { q: "Elephants form strong ______ with their family members.", options: ["bonds", "fights", "knots", "games"], ans: 0, expl: "[Text 2021] Bonds = Close relationships." },
                    { q: "It is dangerous to leave the ______ of the family.", options: ["danger", "safety", "risk", "harm"], ans: 1, expl: "[Text 2021] Safety = Being safe." },
                    { q: "Some holidays are very ______ and strange.", options: ["normal", "bizarre", "daily", "boring"], ans: 1, expl: "[Text 2019] Bizarre = Very strange/weird." },
                    { q: "Companies want to spread ______ about their products.", options: ["awareness", "secrets", "lies", "hiding"], ans: 0, expl: "[Text 2019] Awareness = Knowledge/Attention." },
                    { q: "Who ______ the telephone?", options: ["discovered", "invented", "found", "did"], ans: 1, expl: "[Text 2019] Invented = Created something new." },
                    { q: "Christmas is a ______ recognized holiday.", options: ["nationally", "secretly", "rarely", "badly"], ans: 0, expl: "[Text 2019] Nationally = By the whole country." },
                    { q: "We ______ my birthday with a big party.", options: ["celebrated", "forgot", "ignored", "missed"], ans: 0, expl: "[Text 2019] Celebrate = Party for a special day." },
                    { q: "Steven is in the ______ fixing his bike.", options: ["bathroom", "garage", "attic", "study"], ans: 1, expl: "[Exam 2024] Bikes/Tools -> Garage." },
                    { q: "We need fruit. Go to the ______.", options: ["fishmonger's", "confectioner's", "grocer's", "baker's"], ans: 2, expl: "[Exam 2024] Fruit/Veg -> Grocer's." },
                    { q: "I hurt my ______ kicking the ball.", options: ["elbow", "shoulder", "palm", "ankle"], ans: 3, expl: "[Exam 2024] Kicking -> Ankle." },
                    { q: "The heavy rain caused a terrible ______.", options: ["fire", "forecast", "flood", "fog"], ans: 2, expl: "[Exam 2024] Rain -> Flood." },
                    { q: "My ______ subject at school is English!", options: ["favourite", "horrible", "interesting", "scary"], ans: 0, expl: "[Exam 2024] Liked subject -> Favourite." },
                    { q: "We went to the ______ to buy stamps.", options: ["bank", "post office", "library", "police station"], ans: 1, expl: "[Exam 2022] Stamps -> Post Office." },
                    { q: "It was warm so we sat on the ______.", options: ["balcony", "bookshelf", "living room", "baggage"], ans: 0, expl: "[Exam 2022] Outdoor part of house -> Balcony." },
                    { q: "After ______ at the hotel, we slept.", options: ["calling for", "giving up", "checking in", "taking part"], ans: 2, expl: "[Exam 2022] Hotel -> Check in." },
                    { q: "I am afraid ______ spiders.", options: ["of", "by", "for", "with"], ans: 0, expl: "[Exam 2022] Afraid OF." },
                    { q: "The boat sank after hitting a ______.", options: ["wave", "coast", "rock", "beach"], ans: 2, expl: "[Exam 2021] Sinking hazard -> Rock." },
                    { q: "Sarah lives alone; she is ______.", options: ["single", "independent", "dependent", "immature"], ans: 1, expl: "[Exam 2021] Lives alone -> Independent." },
                    { q: "Carry on and ______ the end of the road, turn right.", options: ["in", "at", "around", "by"], ans: 1, expl: "[Gen Vocab] At the end." },
                    { q: "What time shall we meet ______ the cinema?", options: ["at", "on", "in", "to"], ans: 0, expl: "[Gen Vocab] Location -> AT." },
                    { q: "The plane is ______ off.", options: ["taking", "bringing", "calling", "carrying"], ans: 0, expl: "[Gen Vocab] Plane -> Take off." },
                    { q: "She is very fond ______ animals.", options: ["in", "at", "of", "on"], ans: 2, expl: "[Gen Vocab] Fond of = Likes." },
                    { q: "I felt ______ before the test.", options: ["anxious", "guilty", "embarrassed", "confident"], ans: 0, expl: "[Gen Vocab] Test -> Anxious." },
                    { q: "Put the books in the ______.", options: ["office", "library", "bookcase", "desk"], ans: 2, expl: "[Gen Vocab] Furniture -> Bookcase." },
                    { q: "______ the juice into the glass.", options: ["Pour", "Chop", "Slice", "Boil"], ans: 0, expl: "[Gen Vocab] Liquid -> Pour." },
                    { q: "You need a ______ to play tennis.", options: ["bat", "racket", "club", "stick"], ans: 1, expl: "[Gen Vocab] Tennis -> Racket." },
                    { q: "It was ______ cold outside.", options: ["freezing", "boiling", "mild", "humid"], ans: 0, expl: "[Gen Vocab] Very cold -> Freezing." },
                    { q: "My uncle is a ______; he fixes cars.", options: ["mechanic", "plumber", "dentist", "architect"], ans: 0, expl: "[Gen Vocab] Cars -> Mechanic." },
                    { q: "______ your seatbelt.", options: ["Tie", "Fasten", "Do", "Lock"], ans: 1, expl: "[Gen Vocab] Seatbelt -> Fasten." },
                    { q: "A ______ of water.", options: ["slice", "glass", "loaf", "piece"], ans: 1, expl: "[Gen Vocab] Water -> Glass." },
                    { q: "______ off the lights.", options: ["Turn", "Close", "Shut", "Open"], ans: 0, expl: "[Gen Vocab] Lights -> Turn on/off." },
                    { q: "He is ______ to peanuts.", options: ["allergic", "sick", "ill", "infected"], ans: 0, expl: "[Gen Vocab] Medical -> Allergic." },
                    { q: "He puts money in his ______.", options: ["wallet", "purse", "baggage", "ticket"], ans: 0, expl: "[Gen Vocab] Money -> Wallet." },
                    { q: "Can you ______ a secret?", options: ["hold", "keep", "save", "do"], ans: 1, expl: "[Gen Vocab] Collocation: Keep a secret." },
                    { q: "The main language in Holland is ______.", options: ["Italian", "French", "Dutch", "German"], ans: 2, expl: "[Gen Vocab] Holland -> Dutch." },
                    { q: "My trousers are too big around the ______.", options: ["knee", "shoulder", "palm", "waist"], ans: 3, expl: "[Gen Vocab] Waist = Middle." },
                    { q: "We are leaving on the ______ of July.", options: ["sixteenth", "seventeen", "two", "last"], ans: 0, expl: "[Gen Vocab] Dates -> Ordinal numbers." }
                ]
            }
        };
