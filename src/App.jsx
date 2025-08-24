import React, { useState, useEffect } from 'react';

// Data parsing for the timeline and composers
const rawTimelineData = `
1809
Felix Mendelssohn is born in Hamburg, Germany.
1810
Robert Schumann is born in Zwickau, Germany.
1811
Franz Liszt is born in Raiding, Hungary.
1813
Giuseppe Verdi is born in Roncole, Italy.
Richard Wagner is born in Leipzig, Germany.
1819
Clara Schumann is born in Leipzig, Germany.
Franz Schubert composes the "Trout" Quintet in A major.
1831
Robert Schumann publishes an article, "An Opus for Two," introducing "Eusebius" and "Florestan."
1835
Robert Schumann composes "Carnaval, op. 9."
Robert Schumann becomes friends with Felix Mendelssohn.
1837
Felix Mendelssohn marries Cécile Jeanrenaud.
1838
Franz Liszt composes "La Campanella" (revised 1851).
1840
Robert Schumann marries Clara Wieck.
Franz Liszt gives the first solo recital in London.
1841
Clara Schumann publishes "Liebst du um Schönheit, op. 12 no. 4."
1843
Felix Mendelssohn founds the Leipzig Conservatory.
1844
Felix Mendelssohn composes his Violin Concerto in E minor.
1847
Felix Mendelssohn's older sister, Fanny, dies.
Felix Mendelssohn dies from strokes.
1853
Giuseppe Verdi's opera "La traviata" premieres at the Teatro La Fenice in Venice.
1856
Robert Schumann dies in an asylum.
1870
Richard Wagner's opera "Die Walküre" premieres in Munich.
Pyotr Ilyich Tchaikovsky's "Romeo and Juliet Overture" premieres.
1874
Arnold Schoenberg is born in Vienna, Austria.
1875
Maurice Ravel is born in Ciboure, France.
1881
Béla Bartók is born in Nagyszentmiklós, Hungary.
1883
Richard Wagner dies in Venice.
1886
Franz Liszt dies in Bayreuth.
1891
Sergei Prokofiev is born in Sontsovka, Ukraine.
Clara Schumann dies and is buried in Bonn beside her husband.
1899-1901
Gustav Mahler composes Symphony No. 4 in G major.
1900
Aaron Copland is born in New York.
1901
Giuseppe Verdi dies.
1902
Maurice Ravel's "Jeux d’eau" premieres.
1903
Arnold Schoenberg returns to Vienna and attracts private students Alban Berg and Anton Webern.
1912
Arnold Schoenberg composes "Pierrot lunaire."
1925
Alban Berg's opera "Wozzeck" premieres.
1926
Arnold Schoenberg becomes a master-class instructor at the Prussian Academy of Arts.
1928
Anton Webern composes Symphony op. 21.
1936
Sergei Prokofiev composes "Romeo and Juliet Suite No. 2" and resettles permanently in Moscow.
1937
Maurice Ravel dies in Paris.
1940
Béla Bartók moves permanently to the US and works as an Ethnomusicologist at Columbia University.
1941
Olivier Messiaen composes "Quatuor pour la fin du Temps."
1942
Aaron Copland composes "Fanfare for the Common Man."
1945
Béla Bartók dies in New York.
1946
John Cage begins composing "Sonatas and Interludes."
1951
Arnold Schoenberg dies in Los Angeles.
1953
Sergei Prokofiev dies in Moscow.
1961
György Ligeti composes "Atmosphères."
1974
Jean Coulthard composes "Canada Mosaics."
1981
R. Murray Schafer composes "Snowforms."
1987
Steve Reich composes "Electric Counterpoint."
R. Murray Schafer receives the Glenn Gould Award.
1990
Aaron Copland dies in Sleepy Hollows, New York.
`;

const rawComposersData = `
Franz Schubert (1797-1828): Austrian composer who combined Classical and Romantic traits in his music. He is known for his Lieder (art songs), symphonies, and chamber music, including the "Trout" Quintet. His works often feature lyrical melodies, sudden modulations, and psychological intensity.
Felix Mendelssohn (1809-1847): German composer, conductor, and pianist, often called the "Mozart of the 19th century." He was a child prodigy from a family of Jewish intellectuals. Known for his elegant, balanced style blending Classical and Romantic elements, vivid orchestration, and contributions to the romantic concerto. He founded the Leipzig Conservatory.
Robert Schumann (1810-1856): German Romantic composer and music critic. Initially a piano student, a hand injury led him to focus on composition. His work is characterized by heightened emotionalism, programmatic elements, rhythmic innovation, and strong literary influences. He founded the New Journal of Music with Clara's father.
Clara Schumann (1819-1896): German piano prodigy, composer, and influential performer, wife of Robert Schumann. She championed her husband's music and other traditionalists like Brahms and Beethoven, shaping piano performance in the 19th century, including the solo recital performed from memory.
Johannes Brahms (1833-1897): German composer and pianist, known for respecting and continuing classical traditions within the Romantic era. His music features distinct piano writing, complex rhythmic elements, counterpoint, and German nationalism in folk song settings. He developed a lifelong friendship with Clara Schumann.
Franz Liszt (1811-1886): Hungarian virtuoso pianist and composer. He was a sensation as a performer, invented the symphonic poem and the masterclass, and significantly advanced modern piano technique. His compositions reflect both virtuosic and religious aspects of his life.
Giuseppe Verdi (1813-1901): The greatest Italian opera composer of the 19th century. Known for his dramatic operas with strong human elements, colorful orchestration, and bel canto melodies. His name became a rallying cry for Italian unification.
Richard Wagner (1813-1883): German composer, known for his "music dramas" and concept of Gesamtkunstwerk (total artwork). He wrote his own librettos, developed the leitmotif, and employed sophisticated chromatic harmony, influencing future generations of composers.
Pyotr Ilyich Tchaikovsky (1840-1893): Russian composer who combined Russian elements with Western traditions. Known for his lyrical melodies, programmatic writing, and intense pathos in symphonies, concertos, and ballets, including the "Romeo and Juliet Overture."
Gustav Mahler (1860-1911): Austrian late-Romantic composer and conductor. His works are characterized by heightened emotionalism, lush orchestration, innovative harmony, and preoccupation with life and death. He expanded the orchestra to "titanic proportions" and developed the orchestral song cycle.
Maurice Ravel (1875-1937): French Impressionist and Neoclassical composer. His style incorporates Spanish and jazz influences, expanded harmonic language (whole-tone, pentatonic scales), and rich orchestration. He was a student of Gabriel Fauré.
Arnold Schoenberg (1874-1951): Austrian-born American composer, painter, and theorist, central figure of the Second Viennese School. He developed the twelve-tone technique and abandoned tonality in his Expressionist period. His students included Alban Berg and Anton Webern.
Alban Berg (1885-1935): Austrian Expressionist composer, member of the Second Viennese School and student of Arnold Schoenberg. His works combine tonal and atonal elements with a more lyrical and accessible approach to twelve-tone composition, often featuring virtuosic writing.
Anton Webern (1883-1945): Austrian composer, member of the Second Viennese School and student of Arnold Schoenberg. He had a strict, radical approach to serialism, resulting in brief, sparse, "pointillistic" textures and the use of Klangfarbenmelodie.
Béla Bartók (1881-1945): Hungarian composer, pianist, and ethnomusicologist. Known for his Hungarian nationalism through the use of folk music elements, primitivism, innovative and percussive piano writing, and pedagogical works like Mikrokosmos.
Sergei Prokofiev (1891-1953): Russian/Soviet composer and pianist. His style blends classical elements, lyrical melodies, motoric drive, and a search for innovation with unabashed dissonance and rhythmic complexities. He was known for his "impish, scherzando" passages.
Olivier Messiaen (1908-1992): French composer, organist, and devout Catholic. His music features religious themes, non-Western influences (birdsong, Indian rhythms), "modes of limited transposition," and often unmeasured rhythms.
György Ligeti (1923-2006): Hungarian-Austrian composer, known for his humorous and satirical works, diverse musical influences, and the development of "micropolyphony" and electronic music.
Aaron Copland (1900-1990): American composer who developed a "populist voice" by combining classical and American elements. He studied with Nadia Boulanger and was influenced by jazz and Mexican folk music, creating an accessible style, particularly in his ballets and film scores.
Jean Coulthard (1908-2000): Canadian composer influenced by Schoenberg, Copland, Vaughan Williams, and Bartók. Her multifaceted style includes neo-romanticism, serialism, and electronic music, often incorporating Canadian nationalism and pedagogical works.
John Cage (1912-1992): American experimental composer and theorist. He challenged traditional perceptions of music, inventing the "prepared piano," introducing indeterminacy and chance operations (aleatoric music), and exploring Zen Buddhism and non-Western music.
Steve Reich (b. 1936): American minimalist composer. His style draws from European Classical, non-Western (African drumming, Balinese gamelan), and electronic music. He invented the "phase shifting" technique and is known for his "motoric drive" and collaborations.
R. Murray Schafer (1933-2021): Canadian composer, educator, and environmentalist. He challenged traditional perceptions of sound, founded the World Soundscape Project, and composed works inspired by Indigenous languages and nature, often intended for performance outside concert halls.
`;

const parseTimeline = (data) => {
    const events = [];
    const lines = data.split('\n').filter(line => line.trim() !== '');
    let currentYear = null;
    for (const line of lines) {
        const trimmedLine = line.trim();
        if (trimmedLine.match(/^\d{4}(-\d{4})?$/)) { // Matches "YYYY" or "YYYY-YYYY"
            currentYear = trimmedLine;
        } else if (currentYear) {
            events.push({ year: currentYear, event: trimmedLine });
        }
    }
    return events;
};

const parseComposers = (data) => {
    const composers = [];
    const lines = data.split('\n').filter(line => line.trim() !== '');
    for (const line of lines) {
        const match = line.match(/^(.+?) \((\d{4}-\d{4}|b\. \d{4})\):\s*(.*)$/);
        if (match) {
            const name = match[1].trim();
            const years = match[2].trim();
            const description = match[3].trim();
            composers.push({ name, years, description });
        }
    }
    return composers;
};

const timelineEvents = parseTimeline(rawTimelineData);
const composersData = parseComposers(rawComposersData);

// Utility function to normalize string for comparison
const normalizeString = (str) => str.toLowerCase().replace(/[^a-z0-9]/g, '');

const Modal = ({ show, title, message, onClose }) => {
    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-sm border border-gray-300">
                <h3 className="text-xl font-bold mb-4 text-gray-800">{title}</h3>
                <p className="text-gray-700 mb-6">{message}</p>
                <div className="flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 shadow-md"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};


const NavButton = ({ label, onClick, active }) => (
    <button
        onClick={onClick}
        className={`px-4 py-2 rounded-lg transition duration-300 ease-in-out font-semibold text-sm md:text-base
            ${active
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-200 text-gray-800 hover:bg-blue-100 hover:text-blue-700 shadow-md'
            }
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50
            w-full md:w-auto
        `}
    >
        {label}
    </button>
);

const TimelineNavigator = () => {
    // Sort events by year for consistent display
    const sortedEvents = [...timelineEvents].sort((a, b) => {
        const yearA = parseInt(a.year.split('-')[0], 10);
        const yearB = parseInt(b.year.split('-')[0], 10);
        return yearA - yearB;
    });

    return (
        <div className="p-6 bg-white rounded-xl shadow-lg space-y-6">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Timeline Navigator 🕰️</h2>
            <p className="text-center text-gray-600 mb-6 text-lg">Here's a detailed timeline of main events:</p>

            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                {sortedEvents.length > 0 ? (
                    sortedEvents.map((item, index) => (
                        <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm">
                            <p className="text-lg font-semibold text-gray-900 mb-1">{item.year}</p>
                            <p className="text-gray-700">{item.event}</p>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-gray-500 text-lg">No events available in the timeline.</p>
                )}
            </div>
        </div>
    );
};

const ComposerProfiles = () => {
    // Sort composers alphabetically by name
    const sortedComposers = [...composersData].sort((a, b) => a.name.localeCompare(b.name));

    return (
        <div className="p-6 bg-white rounded-xl shadow-lg space-y-6">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Composer Profiles 🧑‍</h2>
            <p className="text-center text-gray-600 mb-6 text-lg">Explore the profiles of various composers:</p>

            <div className="space-y-6 max-h-96 overflow-y-auto pr-2">
                {sortedComposers.length > 0 ? (
                    sortedComposers.map((composer, index) => (
                        <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{composer.name}</h3>
                            <p className="text-lg text-gray-600 mb-3">{composer.years}</p>
                            <p className="text-gray-700 leading-relaxed">{composer.description}</p>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-gray-500 text-lg">No composer profiles available.</p>
                )}
            </div>
        </div>
    );
};

const Quiz = () => {
    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [answerInput, setAnswerInput] = useState('');
    const [feedback, setFeedback] = useState('');
    const [score, setScore] = useState(0);
    const [questionCount, setQuestionCount] = useState(0);
    const [quizStarted, setQuizStarted] = useState(false);
    const [quizFinished, setQuizFinished] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [modalContent, setModalContent] = useState({ title: '', message: '' });

    const generateQuestion = () => {
        setFeedback('');
        setAnswerInput('');
        setQuestionCount(prev => prev + 1);

        const questionTypes = ['composerBirth', 'composerDeath', 'timelineEvent', 'whoComposed'];
        const randomType = questionTypes[Math.floor(Math.random() * questionTypes.length)];

        let questionText = '';
        let correctAnswer = '';

        if (randomType === 'composerBirth') {
            const composer = composersData[Math.floor(Math.random() * composersData.length)];
            const birthYear = composer.years.split('-')[0].replace('b. ', '').trim();
            questionText = `When was ${composer.name} born?`;
            correctAnswer = birthYear;
        } else if (randomType === 'composerDeath') {
            const composerWithDeathYear = composersData.filter(c => c.years.includes('-') && !c.years.startsWith('b. '));
            if (composerWithDeathYear.length === 0) { // Fallback if no suitable composers
                 return generateQuestion();
            }
            const composer = composerWithDeathYear[Math.floor(Math.random() * composerWithDeathYear.length)];
            const deathYearMatch = composer.years.match(/-(\d{4})/);
            if (!deathYearMatch) return generateQuestion(); 
            correctAnswer = deathYearMatch[1];
            questionText = `When did ${composer.name} die?`;
        } else if (randomType === 'timelineEvent') {
            const event = timelineEvents[Math.floor(Math.random() * timelineEvents.length)];
            const [startYear, endYear] = event.year.split('-').map(Number);
            const displayYear = endYear ? `${startYear}-${endYear}` : startYear;
            questionText = `What happened in ${displayYear}?`;
            correctAnswer = event.event; // User needs to remember the event
        } else if (randomType === 'whoComposed') {
             // Find an event that clearly states a composition and a composer
            const suitableEvents = timelineEvents.filter(e => e.event.includes('composes') || e.event.includes('publishes') || e.event.includes('premieres'));
            if (suitableEvents.length === 0) return generateQuestion(); // Fallback

            const event = suitableEvents[Math.floor(Math.random() * suitableEvents.length)];
            let composerName = null;
            let composition = null;

            // Simple regex to extract composer and composition
            const composeMatch = event.event.match(/(.+?) (composes|publishes) "(.+?)"/);
            const premiereMatch = event.event.match(/(.+?)'s opera "(.+?)" premieres/);
            const otherPremiereMatch = event.event.match(/(.+?)'s "(.+?)" premieres/);


            if (composeMatch) {
                composerName = composeMatch[1].trim();
                composition = composeMatch[3].trim();
            } else if (premiereMatch) {
                composerName = premiereMatch[1].trim();
                composition = premiereMatch[2].trim();
            } else if (otherPremiereMatch) {
                 composerName = otherPremiereMatch[1].trim();
                composition = otherPremiereMatch[2].trim();
            }


            if (composerName && composition) {
                questionText = `Who composed "${composition}"?`;
                correctAnswer = composerName;
            } else {
                return generateQuestion(); // Retry if parsing failed
            }
        }

        setCurrentQuestion({ questionText, correctAnswer: normalizeString(correctAnswer) });
    };

    const handleStartQuiz = () => {
        setScore(0);
        setQuestionCount(0);
        setQuizStarted(true);
        setQuizFinished(false);
        generateQuestion();
    };

    const handleSubmitAnswer = () => {
        if (!answerInput.trim()) {
            setModalContent({ title: 'Input Error', message: 'Please enter your answer.' });
            setShowModal(true);
            return;
        }

        if (normalizeString(answerInput) === currentQuestion.correctAnswer) {
            setFeedback('Correct!');
            setScore(prev => prev + 1);
        } else {
            setFeedback(`Incorrect. The correct answer was: ${currentQuestion.correctAnswer}`);
        }
    };

    const handleNextQuestion = () => {
        if (questionCount >= 5) { // End quiz after 5 questions
            setQuizFinished(true);
            setQuizStarted(false);
        } else {
            generateQuestion();
        }
    };

    return (
        <div className="p-6 bg-white rounded-xl shadow-lg space-y-6">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">The Quiz 📝</h2>

            {!quizStarted && !quizFinished && (
                <button
                    onClick={handleStartQuiz}
                    className="w-full px-6 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition duration-200 shadow-md font-semibold text-xl"
                >
                    Start Quiz
                </button>
            )}

            {quizStarted && currentQuestion && (
                <div className="space-y-4">
                    <p className="text-xl font-semibold text-gray-900">Question {questionCount}: {currentQuestion.questionText}</p>
                    <input
                        type="text"
                        value={answerInput}
                        onChange={(e) => setAnswerInput(e.target.value)}
                        placeholder="Your answer"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-gray-800 shadow-sm"
                        onKeyPress={(e) => { if (e.key === 'Enter') handleSubmitAnswer(); }}
                    />
                    <div className="flex gap-4">
                        <button
                            onClick={handleSubmitAnswer}
                            className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 shadow-md font-semibold text-lg"
                        >
                            Submit Answer
                        </button>
                        <button
                            onClick={handleNextQuestion}
                            className="flex-1 px-6 py-3 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition duration-200 shadow-md font-semibold text-lg"
                        >
                            {questionCount < 5 ? 'Next Question' : 'Finish Quiz'}
                        </button>
                    </div>
                    {feedback && (
                        <p className={`text-lg font-medium mt-4 ${feedback.startsWith('Correct') ? 'text-green-700' : 'text-red-700'}`}>
                            {feedback}
                        </p>
                    )}
                </div>
            )}

            {quizFinished && (
                <div className="text-center space-y-4">
                    <h3 className="text-2xl font-bold text-gray-800">Quiz Complete!</h3>
                    <p className="text-xl text-gray-700">You scored {score} out of 5 questions.</p>
                    <button
                        onClick={handleStartQuiz}
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 shadow-md font-semibold text-lg"
                    >
                        Play Again
                    </button>
                </div>
            )}
             {!quizStarted && !quizFinished && <p className="text-center text-gray-500 text-lg">Click "Start Quiz" to begin your music history challenge!</p>}
            <Modal show={showModal} title={modalContent.title} message={modalContent.message} onClose={() => setShowModal(false)} />
        </div>
    );
};

// Data for Study Guide
const studyGuideData = {
    biographies: {
        romantic: [
            {
                name: "Felix Mendelssohn (1809-1847)",
                details: [
                    "Born into a family of Jewish intellectuals, poets, and musicians in Leipzig.",
                    "Child prodigy, composing famous works as a teen.",
                    "Toured extensively in Europe, influencing his compositions.",
                    "Organized a revival of Bach's St. Matthew Passion.",
                    "Held positions as music director in Düsseldorf and conductor of the Leipzig Gewandhaus Orchestra.",
                    "Founded the Leipzig Conservatory.",
                    "His sister Fanny was also a talented musician; her tragic death profoundly affected him."
                ]
            },
            {
                name: "Robert Schumann (1810-1856)",
                details: [
                    "Born in Zwickau; father was a publisher, fostering a love for literature.",
                    "Inspired by Moscheles at age 8; later studied piano with Clara Wieck's father.",
                    "A hand injury ended his performing career, leading him to composition.",
                    "Founded the New Journal of Music.",
                    "Married Clara Wieck against her father's wishes, which caused marital tension due to his emotional instability.",
                    "Met Brahms and published an article championing him.",
                    "Suffered from mental illness, leading to a suicide attempt and eventual admission to an asylum."
                ]
            },
            {
                name: "Clara Schumann (1819-1896)",
                details: [
                    "Piano prodigy, admired by Liszt, Goethe, and Paganini.",
                    "Studied piano with her father, Friedrich Wieck.",
                    "Toured widely in her youth.",
                    "Maintained a busy performance schedule after Robert's death.",
                    "Developed a lifelong friendship with Brahms.",
                    "Her home was a musical salon, attracting prominent European musicians."
                ]
            },
            {
                name: "Franz Liszt (1811-1886)",
                details: [
                    "Born in Raiding, Hungary.",
                    "Studied piano with Czerny and composition with Salieri in Vienna.",
                    "Child prodigy, touring extensively in his teens.",
                    "Moved to Paris, becoming an immediate sensation.",
                    "His artistic circle included Berlioz and Chopin.",
                    "Achieved unprecedented fame, comparable to modern rock stars.",
                    "Invented the solo recital and the masterclass format for teaching.",
                    "Had a complex personal life, including relationships with Countess Marie D'Agoult and Princess Caroline Sayn-Wittgenstein.",
                    "Briefly entered the Catholic Church in later years, attaining minor orders."
                ]
            },
            {
                name: "Giuseppe Verdi (1813-1901)",
                details: [
                    "Born in Roncole, Italy; father was a tavern keeper who valued education.",
                    "Supported by Antonio Barezzi, whose daughter he later married.",
                    "Experienced personal tragedy with the deaths of his wife and children.",
                    "His opera Nabucco marked a triumphant return to composition after personal loss.",
                    "Developed a relationship with singer Giuseppina Strepponi.",
                    "His name became a symbol for Italian unification.",
                    "Briefly served in the Italian parliament.",
                    "Collaborated with librettist Arrigo Boito for his final operas, Otello and Falstaff."
                ]
            },
            {
                name: "Richard Wagner (1813-1883)",
                details: [
                    "Born into a musical family in Leipzig; largely self-taught despite attending conservatory.",
                    "First job as a conductor in a traveling opera company, gaining valuable experience but accumulating debt.",
                    "Married singer Wilhelmina Planer, though he had numerous affairs.",
                    "Forced to flee Dresden due to political activism, focusing on literary works during this period.",
                    "Developed the concept of Gesamtkunstwerk (total artwork).",
                    "Romantically involved with Cosima von Bülow (Liszt's daughter), whom he later married.",
                    "His dream of a permanent festival theater for his works was realized with the Bayreuth Festival."
                ]
            },
            {
                name: "Pyotr Ilyich Tchaikovsky (1840-1893)",
                details: [
                    "Embraced Western traditions while incorporating Russian elements.",
                    "Known for programmatic writing (e.g., Manfred Symphony).",
                    "Achieved unparalleled lyricism.",
                    "Famous during his lifetime, conducting the inaugural performance at Carnegie Hall.",
                    "Taught harmony at the Moscow Conservatory."
                ]
            }
        ],
        modern: [
            {
                name: "Gustav Mahler (1860-1911)",
                details: [
                    "Expressed themes of world-weariness and yearning.",
                    "Innovated harmony and tonality, sometimes starting in one key and ending in another.",
                    "Expanded the orchestra to 'titanic proportions.'",
                    "Master orchestrator, treating instruments in a chamber-like manner.",
                    "Invented the orchestral song cycle.",
                    "His works often feature a nostalgic feel and an interest in life, death, and humankind's purpose."
                ]
            },
            {
                name: "Maurice Ravel (1875-1937)",
                details: [
                    "Born in Ciboure, France; moved to Paris.",
                    "Attended the Paris Conservatoire, studying composition with Fauré.",
                    "Earned a reputation as an enfant terrible.",
                    "Friendship with 'Les Apaches' (a group of like-minded artists).",
                    "Served as a truck driver in WW1.",
                    "The death of his mother profoundly affected his creative output.",
                    "Later years marked by reclusive behavior and brain damage from a taxi accident."
                ]
            },
            {
                name: "Arnold Schoenberg (1874-1951)",
                details: [
                    "Born in Vienna; family struggled financially after his father's death.",
                    "Attained a teaching position at the Stern Conservatory.",
                    "Gained a reputation as a post-Romantic and Expressionist composer.",
                    "Attracted private students like Alban Berg and Anton Webern in Vienna.",
                    "Began painting in an Expressionist style.",
                    "Abandoned tonality (e.g., The Book of the Hanging Gardens).",
                    "Developed the twelve-tone technique during his 'years of silence.'",
                    "Moved to the US due to political climate, lecturing at UCLA and USC.",
                    "His students included John Cage and Lou Harrison."
                ]
            },
            {
                name: "Alban Berg (1885-1935)",
                details: [
                    "Early works influenced by Mahler and Wagner.",
                    "Influenced by Debussy (parallel chord streams, whole-tone scales).",
                    "Mentored by Schoenberg, adopting Expressionism, Sprechstimme, and Klangfarbenmelodie.",
                    "Took a more liberal approach to twelve-tone composition, often with tonal implications.",
                    "Known for a more 'accessible' style with lyrical qualities.",
                    "His music is technically demanding and virtuosic."
                ]
            },
            {
                name: "Anton Webern (1883-1945)",
                details: [
                    "Early works demonstrated Expressionism.",
                    "Influenced by his mentor Schoenberg and his musicology studies.",
                    "Doctoral thesis on Renaissance polyphony also shaped his approach.",
                    "Known for a strict, radical application of serialism, applying it to various musical elements.",
                    "Employed canonic and palindromic elements.",
                    "His style is often described as pointillistic, with brief, sparse textures.",
                    "Preferred absolute music and traditional forms.",
                    "Member of the Second Viennese School."
                ]
            },
            {
                name: "Béla Bartók (1881-1945)",
                details: [
                    "Born in Nagyszentmiklós, Hungary; mother was a piano teacher.",
                    "Shy and serious, with never robust health.",
                    "Studied at the Budapest Academy; gained attention as a concert pianist.",
                    "Inspired by Richard Strauss, leading to enthusiasm for composing.",
                    "Traveled with Zoltán Kodály to research and document Hungarian folk music.",
                    "Became an instructor at the Budapest Academy for 20 years.",
                    "Influenced by Stravinsky and Primitivism.",
                    "Moved to the US permanently and became an ethnomusicologist at Columbia University."
                ]
            },
            {
                name: "Sergei Prokofiev (1891-1953)",
                details: [
                    "Born in Sontsovka, Ukraine; mother gave him piano lessons at age 4.",
                    "Studied at the St. Petersburg Conservatory, where he was an enfant terrible.",
                    "Teachers included Rimsky-Korsakov.",
                    "Visited London, meeting Diaghilev.",
                    "Toured the US and settled in Paris, gaining an international reputation.",
                    "Eventually repatriated to Moscow.",
                    "Experienced hardships and divorces."
                ]
            },
            {
                name: "Olivier Messiaen (1908-1992)",
                details: [
                    "Devout Catholic; many works are religiously themed, employing chant melodies.",
                    "Influenced by non-Western music (Japanese folk songs, Classical Indian music, Peruvian/South American folk songs, Ancient Greek rhythmic pulses).",
                    "Systematically researched and transcribed birdsong.",
                    "Developed a new system of rhythm based on the accumulation of durations, often resulting in unmeasured works."
                ]
            },
            {
                name: "György Ligeti (1923-2006)",
                details: [
                    "Often humorous and satirical in his compositions.",
                    "Influenced by a wide range of music, from classical genres to world music scales.",
                    "Composed electronic works (e.g., Glissandi).",
                    "Developed 'micropolyphony.'",
                    "Employed additive rhythm.",
                    "Early works drew from folk influences."
                ]
            },
            {
                name: "Aaron Copland (1900-1990)",
                details: [
                    "Born in Brooklyn to Jewish immigrant parents.",
                    "Fell under the spell of Impressionists and late Romantics.",
                    "Traveled to France, studying with Nadia Boulanger, who became a profound influence.",
                    "Initially, audiences were hostile to his early works.",
                    "Recognized the power of radio, film, phonograph, and theatre, especially ballet.",
                    "Forged a more accessible 'populist' style in the 1930s and 40s.",
                    "Devoted later years to conducting and recording.",
                    "Influenced by Jazz and Mexican folk music."
                ]
            },
            {
                name: "Jean Coulthard (1908-2000)",
                details: [
                    "Influenced by Schoenberg, Copland, Vaughan Williams, and Bartók.",
                    "Incorporated Canadian nationalism into her works (e.g., The Pines of Emily Carr).",
                    "Received commissions from leading Canadian performers.",
                    "Committed to teaching, writing pedagogical works.",
                    "Had a multi-faceted style, including Neo-Romanticism, serialism, electronic, and aleatoric music."
                ]
            },
            {
                name: "John Cage (1912-1992)",
                details: [
                    "Saw himself more as an inventor than a composer.",
                    "Challenged traditional perceptions of music, art, sound, and noise.",
                    "Explored rhythm and timbre as organizational means, juxtaposing percussive effects with silence.",
                    "Studies in non-Western music (Javanese Gamelan, Indian classical music) and philosophy (Zen Buddhism, I-Ching) were influential.",
                    "Invented the 'prepared piano.'",
                    "Pioneered aleatoric music, introducing chance into compositions.",
                    "Staged 'happenings,' combining various art forms.",
                    "Elevated graphic notation."
                ]
            },
            {
                name: "Steve Reich (1936-)",
                details: [
                    "Combined European Classical, non-Western, and electronic music.",
                    "Collaborated with non-classical musicians.",
                    "Studied African drumming and Balinese Gamelan.",
                    "Invented the 'phase shifting' technique.",
                    "Emphasized the process of slow change in musical elements.",
                    "Minimalist works often exhibit a 'motoric drive.'",
                    "Award-winning collaborations with choreographers."
                ]
            },
            {
                name: "R. Murray Schafer (1933-2021)",
                details: [
                    "Influenced by Canadian composer John Weinzweig and English composer Peter Racine Fricker.",
                    "Challenged traditional perceptions of sound and performing forces (e.g., including a snowmobile in North/White).",
                    "Composed works for performance outside traditional concert halls.",
                    "Founder of the World Soundscape Project, leading to the field of 'acoustic ecology.'",
                    "Inspired by Indigenous languages, cultural traditions, and fables."
                ]
            }
        ]
    },
    musicalStyles: {
        romantic: [
            {
                name: "Franz Schubert",
                details: [
                    "Classical & Romantic Traits: Combined Classical forms/orchestration with Romantic lyrical melodies, chromaticism, and interest in supernatural/folk elements.",
                    "Lieder: Cultivated miniature forms, especially Lieder, increasing the piano's role and depicting specific poetic details (word painting).",
                    "Psychological Intensity: Introduced new psychological depth into song cycles (Winterreise).",
                    "Influences: Mozart (lyricism), Beethoven (symphonic writing), German poets (Goethe)."
                ]
            },
            {
                name: "Felix Mendelssohn",
                details: [
                    "\"Mozart of the 19th Century\": Style blended 18th-century clarity (Bach's counterpoint, Handel's choral techniques, Viennese School texture) with Romantic melodies, modulations, and programmatic works.",
                    "Orchestration: Known for vivid orchestration, particularly with woodwinds and leggiero strings.",
                    "Romantic Idioms: Cultivated short lyric piano pieces (Songs Without Words) and incidental music (Overture to A Midsummer Night's Dream).",
                    "Structural Innovation: Contributed to the Romantic concerto, linking movements and forgoing the double exposition."
                ]
            },
            {
                name: "Robert Schumann",
                details: [
                    "Romantic Spirit: Intensely subjective, emotionally heightened viewpoint.",
                    "Rhythmic Mastery: Masterful use of hemiola, syncopation, and cross-rhythms.",
                    "Literary Influence: Strong literary connections evident in programmatic works and descriptive titles (Papillons).",
                    "Thematic Transformation: Employed thematic transformation and chromatic harmony.",
                    "Influences: Bach (counterpoint), Beethoven (structural innovations), Mozart (lyricism), Chopin."
                ]
            },
            {
                name: "Clara Schumann",
                details: [
                    "Piano Performance: Shaped 19th-century piano performance (solo recital, playing from memory).",
                    "Lieder: Gave musical voice to German poets, placing piano on equal footing with the singer.",
                    "Conservative Style: Preferred absolute music over program music, understatement over hyperbole, while still being aware of contemporary currents.",
                    "Championed Others: Advocated for traditionalists like Brahms, Chopin, and Mendelssohn, performing Beethoven's sonatas from memory."
                ]
            },
            {
                name: "Johannes Brahms",
                details: [
                    "Classical Tradition: Respected and continued using classical forms (passacaglia, rondo, symphony), inheriting the German symphonic tradition.",
                    "Rhythmic & Contrapuntal: Characteristic rhythmic elements (syncopation, hemiola, augmentation) and significant contrapuntal elements (intricate voice leading, pedal points).",
                    "Absolute Music: Not interested in program music.",
                    "Harmonic Language: Used chromatic and modal harmony, unexpected modulation, and German nationalism in folk song settings."
                ]
            },
            {
                name: "Franz Liszt",
                details: [
                    "Duality: Compositions reflected his dual life (virtuosic and religious).",
                    "Program Music: Championed program music, inventing the symphonic poem, and employing thematic transformation (Les Préludes).",
                    "Piano Technique: Revolutionized piano performance and technique (seated profile, memory performance, masterclasses, new technical challenges).",
                    "Harmonic Language: Progressive harmonies, chromaticism, mediant relations, foreshadowing Impressionism.",
                    "Nationalism: Incorporated Hungarian nationalism (Hungarian Rhapsodies)."
                ]
            },
            {
                name: "Giuseppe Verdi",
                details: [
                    "Italian Opera: Greatest 19th-century Italian opera composer.",
                    "Influences: Early opera seria and buffa, Mozart's Italian operas, Parisian grand opera, bel canto composers.",
                    "Dramatic Focus: Chose librettos for dramatic possibilities and human elements, often from Shakespeare, Hugo, and Dumas.",
                    "Musical Features: Recurring themes, traditional diatonic harmony with moderate chromaticism, \"numbers\" approach, virtuoso coloratura arias, colorful orchestration.",
                    "Nationalism: Present in some works (e.g., chorus in Aida)."
                ]
            },
            {
                name: "Richard Wagner",
                details: [
                    "Gesamtkunstwerk: Developed the concept of \"total artwork\" in his \"music dramas.\"",
                    "Endless Melody: Moved away from traditional numbers, blurring lines between recitatives and arias with \"endless melody.\"",
                    "Leitmotifs: Invented and extensively used leitmotifs for characters, objects, and ideas.",
                    "Librettist: Wrote his own librettos, paying careful attention to text and inventing \"poetic speech.\"",
                    "Harmony: Employed highly sophisticated chromatic harmony, influencing future generations.",
                    "Orchestration: Expanded the orchestra, invented the Wagner tuba.",
                    "Subject Matter: Drew from Norse mythology, Celtic legends, and medieval epic poems."
                ]
            },
            {
                name: "Pyotr Ilyich Tchaikovsky",
                details: [
                    "Russian & Western: Combined Russian elements (folk songs, dances) with Western forms and traditions.",
                    "Lyricism & Pathos: Unparalleled lyricism and intense pathos in his works.",
                    "Programmatic: Embraced programmatic writing (Romeo and Juliet Overture).",
                    "Virtuosity: Some works demonstrated unbridled virtuosity, though sometimes deemed \"unplayable.\"",
                    "Structural Innovations: Experimented with starting with slow movements."
                ]
            }
        ],
        modern: [
            {
                name: "Gustav Mahler",
                details: [
                    "Romantic & Modern: Bridged Romanticism (chromatic harmony, lush orchestration, yearning, world-weariness) with modern (exoticism, bitonality, expanded orchestra).",
                    "Orchestration: Master orchestrator, using instruments in a chamber-like manner within a titanic ensemble.",
                    "Lieder Tradition: Continued the German Lieder tradition, inventing the orchestral song cycle.",
                    "Cyclical Structure: Influenced by Beethoven's cyclical structures."
                ]
            },
            {
                name: "Maurice Ravel",
                details: [
                    "Harmonic Language: Expanded harmonic language (parallel chord streams, unresolved 9th and 13th chords, non-traditional scales).",
                    "Influences: Spanish influence, American Jazz, French harpsichord tradition (Neo-classicism), Debussy and Rimsky-Korsakov (orchestration).",
                    "Programmatic: Many works have programmatic titles or descriptions.",
                    "Childlike Charm: Exhibited childlike innocence in some works."
                ]
            },
            {
                name: "Arnold Schoenberg",
                details: [
                    "Early Period (Post-Romantic): Lush harmonies and orchestration, programmatic elements (influenced by Mahler, Wagner, Strauss).",
                    "Expressionist Period: Rejected tonality, used disjunct/angular melodies, Sprechstimme, Klangfarbenmelodie, polyphonic dissonance.",
                    "Years of Silence: Developed the twelve-tone method, returning to classical forms.",
                    "American Period: Greater stylistic diversity, occasional return to tonality, religious influence, more liberal approach to twelve-tone.",
                    "Second Viennese School: Founder and leading figure."
                ]
            },
            {
                name: "Alban Berg",
                details: [
                    "Synthesizer: Blended various influences: Mahler (orchestral color), Wagner (librettos, leitmotifs, chromatic harmony), Debussy (parallel chords, whole-tone scales), Schoenberg (Expressionism, Sprechstimme, Klangfarbenmelodie).",
                    "Twelve-Tone with Lyrical Qualities: Applied a more liberal approach to twelve-tone composition, often retaining tonal implications and lyrical qualities, making it more \"accessible.\"",
                    "Traditional Forms: Used traditional forms (sonata, passacaglia, cyclical structure) within his modern idiom.",
                    "Expressionism: A key characteristic of his style."
                ]
            },
            {
                name: "Anton Webern",
                details: [
                    "Pointillism & Serialism: Strict, radical approach to serialism, applying its principles to pitch, rhythm, dynamics, and timbre, creating \"pointillistic\" (brief, sparse textures) and mathematically calculated works.",
                    "Contrapuntal Mastery: Employed canonic and palindromic elements, influenced by Renaissance polyphony.",
                    "Klangfarbenmelodie: Frequently used Klangfarbenmelodie.",
                    "Absolute Music: Preferred absolute music and traditional forms.",
                    "Second Viennese School: A prominent member, extending Schoenberg's ideas."
                ]
            },
            {
                name: "Béla Bartók",
                details: [
                    "Hungarian Nationalism: Extensive use of folk song and dance elements (non-traditional scales, shifting meters).",
                    "Primitivism: Influenced by Stravinsky (Allegro Barbaro).",
                    "Pedagogical Works: Wrote numerous pedagogical works (Mikrokosmos).",
                    "Piano Innovation: Innovative, often percussive piano writing, bordering on atonality with biting dissonances.",
                    "Mathematical Principles: Employed palindromic (mirror) forms and mathematical principles (Fibonacci series).",
                    "Expressionism: Present in works like Bluebeard's Castle."
                ]
            },
            {
                name: "Sergei Prokofiev",
                details: [
                    "Classical Elements: Used traditional forms and structures (Symphony No. 1 \"Classical\").",
                    "Lyrical Elements: Sweeping, lyrical melodies (Romeo and Juliet).",
                    "Motoric Elements: Rhythmic drive creating moto perpetuo (Toccata).",
                    "Search for Innovation: Innovative, percussive piano textures, unexpected key changes, dissonance, rhythmic complexities (Diabolical Suggestions).",
                    "Other: Russian nationalism, abrupt modulations, polytonality (Sarcasms No. 2), brilliant virtuosity, scherzando style."
                ]
            },
            {
                name: "Olivier Messiaen",
                details: [
                    "Religious: Devout Catholic, with many religiously themed works using chant melodies.",
                    "Non-Western Influences: Integrated Japanese folk songs, birdsong, Classical Indian music, Peruvian/South American folk songs, and Ancient Greek rhythms.",
                    "Rhythm: Developed a new system of rhythm based on the accumulation of durations, often leading to unmeasured works.",
                    "Birdsong: Systematically researched and transcribed birdsong.",
                    "Modes of Limited Transposition: Employed unique scale types."
                ]
            },
            {
                name: "György Ligeti",
                details: [
                    "Humor & Satire: Often humorous and satirical.",
                    "Diverse Influences: Broad influences from classical forms to world music.",
                    "Micropolyphony: Developed a technique where many melodic strands create a dense, imperceptible polyphonic fabric (Atmosphères).",
                    "Electronic Works: Composed groundbreaking electronic works.",
                    "Additive Rhythm: Used additive rhythm."
                ]
            },
            {
                name: "Aaron Copland",
                details: [
                    "Populist Voice: Developed a populist voice combining classical and American elements.",
                    "Neo-Classicism: Studied Renaissance, Baroque, and Classical models with Nadia Boulanger.",
                    "Influences: Stravinsky (fresh boldness), Jazz, Mexican folk music.",
                    "Americanism: Combined American dance and music (ballets with cowboy songs), American patriotism (A Lincoln Portrait).",
                    "Serialism: Experimented with serialism (Piano Fantasy)."
                ]
            },
            {
                name: "Jean Coulthard",
                details: [
                    "Multi-faceted: Neo-romanticism, serialism, electronic, and aleatoric music.",
                    "Canadian Nationalism: Incorporated Canadian folk music and themes.",
                    "Pedagogical: Committed to teaching and created many educational works.",
                    "Lyrical: Known for lyricism, lush harmonies, and emotional intensity."
                ]
            },
            {
                name: "John Cage",
                details: [
                    "Challenged Perceptions: Redefined music, art, sound, and noise; used rhythm and timbre as primary organizers.",
                    "Prepared Piano: Invented the prepared piano, creating new timbral possibilities akin to the Javanese Gamelan.",
                    "Indeterminacy/Chance: Pioneered aleatoric music and \"happenings.\"",
                    "Philosophical: Influenced by Zen Buddhism and I-Ching.",
                    "Graphic Notation: Took graphic notation to new levels."
                ]
            },
            {
                name: "Steve Reich",
                details: [
                    "Minimalism: Extensive repetition of short patterns with slight variations, creating a hypnotic effect.",
                    "Phase Shifting: Invented the phase shifting technique.",
                    "Non-Western Influences: Studied African drumming and Balinese Gamelan.",
                    "Motoric Drive: Characterized by relentless rhythmic drive.",
                    "Collaborations: Engaged in collaborations with various artists and choreographers."
                ]
            },
            {
                name: "R. Murray Schafer",
                details: [
                    "Acoustic Ecology: Founder of the World Soundscape Project.",
                    "Challenged Conventions: Composed works for unconventional performance spaces and forces (e.g., snowmobile).",
                    "Graphic Notation: Created unique, graphically notated scores.",
                    "Canadian & Indigenous Inspiration: Inspired by Indigenous languages, cultures, and Canadian landscapes.",
                    "Soundscape Compositions: Focused on using sound to study the relationship between living beings and their environment."
                ]
            }
        ]
    },
    requiredWorks: {
        romantic: [
            {
                title: "Franz Schubert: \"Trout\" Quintet in A major, D. 667 (4th movement)",
                details: [
                    "Genre: Piano Quintet (piano, violin, viola, cello, double bass).",
                    "Details: Fourth movement is \"Andantino\" in D major, Theme and Variations. The inclusion of double bass was influenced by Hummel.",
                    "Relation to Style: Shows Schubert's inspiration from his own Lieder (\"Die Forelle\"), combining classical form (theme and variations, symmetrical phrasing) with romantic elements (psychological intensity)."
                ]
            },
            {
                title: "Felix Mendelssohn: Violin Concerto in E minor, Op. 64 (1st movement)",
                details: [
                    "Genre: Solo (violin) Concerto.",
                    "Details: First movement is \"Allegro molto appassionato\" in E minor, cut time, sonata form. Features virtuoso string techniques. Unique placement of the cadenza (written out, before recapitulation) and no double exposition.",
                    "Relation to Style: Demonstrates Mendelssohn's classical and romantic traits, his contribution to the romantic concerto, and heightened emotionalism through virtuosity and juxtaposition of major/minor tonality."
                ]
            },
            {
                title: "Robert Schumann: Carnaval, Op. 9 (\"Eusebius\" and \"Florestan\")",
                details: [
                    "Genre: Character Pieces (piano cycle).",
                    "Details: \"Eusebius\" (Eb major, 2/4, Adagio, alternating musical ideas, dreamy, flexible, cross-rhythms). \"Florestan\" (G minor, 3/4, Passionato, free form, aggressive, dissonant, quotes Papillons). Pen names represent Schumann's dual personalities.",
                    "Relation to Style: Heightened emotionalism, programmatic elements, rubato, masterful use of rhythmic techniques, and literary influences."
                ]
            },
            {
                title: "Clara Schumann: Liebst du um Schönheit, Op. 12, No. 4",
                details: [
                    "Genre: Lied (Art Song).",
                    "Details: Db major, common time, modified strophic form (4 verses), \"Nicht zu langsam.\" Based on a poem by Friedrich Rückert, part of \"Love's Springtime.\" Chromaticism at the climax.",
                    "Relation to Style: Demonstrates her contribution to the Lied genre, with the piano on equal footing with the singer, idiomatic piano accompaniment, and embracing mixed modes and modulation within a conservative style."
                ]
            },
            {
                title: "Johannes Brahms: Ein deutsches Requiem, Op. 45 (4th movement)",
                details: [
                    "Genre: Sacred choral work.",
                    "Details: Fourth movement, \"Wie lieblich sind deine Wohnungen, Herr Zebaoth!\" (How lovely is thy dwelling place, O Lord of hosts!), Eb major, 3/4 time, Rondo form (ABACA). Text from Psalm 84. Avoided specific Christian references, universal message of hope.",
                    "Relation to Style: Demonstrates Brahms's mastery of counterpoint (fugal exposition in B section), homorhythmic texture (clarity of text), and characteristic hemiola at the climax of section C. Word painting (ascending line for \"ascension to heaven\")."
                ]
            },
            {
                title: "Franz Liszt: La Campanella (from Études d'exécution transcendante d'après Paganini)",
                details: [
                    "Genre: Piano Étude.",
                    "Details: G# minor, 6/8 time, Allegretto, ABA1B1A2B2A3coda. Source material from Paganini's Violin Concerto No. 2. Features technical difficulties: wide leaps, rapid scales, octaves, trills with weak fingers, broken octaves, and a D# pedal point representing a bell.",
                    "Relation to Style: Exemplifies Liszt's virtuosity, his contribution to the concert étude, and his establishment of modern piano technique. Foreshadows impressionism with its delicate textures and progressive harmonies."
                ]
            },
            {
                title: "Giuseppe Verdi: La traviata (Act 2, Scene 2)",
                details: [
                    "Genre: Opera.",
                    "Details: The \"Lost One,\" based on Dumas's La dame aux camélias. Scene features Violetta, Alfredo, Germont, and chorus. Highlights Alfredo's jealousy, self-righteousness (C major simplicity), and Violetta's bel canto melody soaring above the crowd. Virtuoso coloratura for Violetta.",
                    "Relation to Style: Illustrates Verdi's use of virtuoso coloratura, colorful orchestration, diatonic harmonies, and his focus on dramatic possibilities and human elements in his librettos."
                ]
            },
            {
                title: "Richard Wagner: Die Walküre (Act 3, Scene 3 - Wotan’s Farewell)",
                details: [
                    "Genre: Music Drama (opera).",
                    "Details: Second opera of the Ring Cycle, based on Norse mythology. Scene features Wotan bidding farewell to Brünnhilde. Uses multiple leitmotifs: \"Slumber\" (low strings ostinato), \"Magic Sleep\" (harp/woodwinds, chromatic harmony), \"Spear\" (bold descending trombones), \"Magic Fire\" (staccato woodwinds), \"Siegfried\" (bold ascending brass).",
                    "Relation to Style: Prime example of Gesamtkunstwerk, extensive use of leitmotifs (often combined), chromatic harmony (e.g., \"Magic Sleep\"), and \"endless melody\" with rich orchestral support."
                ]
            },
            {
                title: "Pyotr Ilyich Tchaikovsky: Romeo and Juliet Overture-Fantasy",
                details: [
                    "Genre: Concert Overture (program music).",
                    "Details: Sonata form. Portrays themes and characters of Shakespeare's tragedy. Features four themes: Friar Laurence (hymn-like), Feud (agitated, syncopated), Love (lyrical, muted), Juliet (gently pulsating). Modulations to distant keys.",
                    "Relation to Style: Demonstrates Tchaikovsky's heightened emotionalism, lyrical melodies, lush orchestration, and programmatic writing, balancing Russian and Western elements."
                ]
            }
        ],
        modern: [
            {
                title: "Gustav Mahler: Symphony No. 4 in G Major (4th movement)",
                details: [
                    "Genre: Symphony (with voice).",
                    "Details: Fourth movement, \"Sehr behaglich\" (Very comfortably), Rondo-ish form, common time. Text based on Des Knaben Wunderhorn (The Youth's Magic Horn). Opens with a folk-like melody, featuring harp, angelic qualities, and word painting (bleating figure for \"sheep,\" high note for \"lamb\"). Starts in G major, ends in E major.",
                    "Relation to Style: Illustrates Mahler's innovative approach to tonality, cyclical structure (sleigh bells from first movement), word painting, and his characteristic blend of folk-like innocence with profound themes."
                ]
            },
            {
                title: "Maurice Ravel: Jeux d’eau",
                details: [
                    "Genre: Solo piano work.",
                    "Details: E major, common time, Allegretto, resembles sonata form. Dedicated to Gabriel Fauré. Programmatic, evoking images of water. Harmonic language includes whole-tone scale fragments, unresolved 9th chords, pentatonic scale, glissando, and polytonality (juxtaposition of C major and F# major chords). Constant, uninterrupted momentum.",
                    "Relation to Style: Key example of Impressionism in music, with its expanded harmonic language, non-traditional scales, blurred metric pulse, and vivid orchestral influences on piano writing."
                ]
            },
            {
                title: "Arnold Schoenberg: Pierrot Lunaire, Op. 21 (“Der Mondfleck” and “O alter Duft aus Märchenzeit”)",
                details: [
                    "Genre: Song cycle.",
                    "Details: 21 poems by Albert Giraud, organized in groups of 7. For solo female voice and eight instruments (played by five instrumentalists). Atonal, using Sprechstimme.",
                    "\"Der Mondfleck\" (No. 18): Rondeau, \"Sehr rasch\" (Very quickly), ¾ time. Angular, dissonant melody, pointillistic, contrapuntal.",
                    "\"O alter Duft aus Märchenzeit\" (No. 20): Rondeau, \"Bewegt\" (With motion), common time. All instruments used. Flowing melodic lines hint at tonality, parallel 3rds/triads.",
                    "Relation to Style: Landmark work of Schoenberg's Expressionist period, demonstrating rejection of tonality, use of Sprechstimme, Klangfarbenmelodie, disjunct melodies, and polyphonic procedures masked by dissonance."
                ]
            },
            {
                title: "Alban Berg: Wozzeck (Act 3, Scene 4 and 5, and Orchestral Interlude)",
                details: [
                    "Genre: Expressionist opera.",
                    "Details: Based on Georg Büchner's play.",
                    "Act 3, Scene 4 (\"Invention on a Chord\"): Six-note repeated chord, Sprechstimme for Wozzeck's delirium, cluster chords, harp glissandi, atonal harmonies.",
                    "Orchestral Interlude: D minor, Adagio. Full orchestra, late-Romantic characteristics, broad dynamics, lyrical melodies. Serves as a bridge and meditation.",
                    "Act 3, Scene 5: Nursery rhyme-ish song by children's choir (unison, 12/8 time). Pizzicato strings, staccato woodwinds, celesta for bright morning. Marie's son sings \"Hopp, hopp\" on a descending perfect fourth.",
                    "Relation to Style: Embodies Expressionism with extreme dissonance, angular melodies, and psychological themes. Demonstrates Berg's lyrical qualities (interlude), use of Sprechstimme, Klangfarbenmelodie, and combining tonal/atonal elements."
                ]
            },
            {
                title: "Anton Webern: Symphony, Op. 21 (2nd movement)",
                details: [
                    "Genre: Orchestral work (chamber symphony).",
                    "Details: Two movements, based on the same tone row. Second movement: Theme and 7 Variations, 2/4 time, \"Sehr ruhig\" (Very quiet). Theme based on transposed inversion and retrograde inversion of the tone row. Features double canon, increased rhythmic activity in variations, and palindromic arch-like structure.",
                    "Relation to Style: Prime example of Webern's strict, radical approach to serialism and the twelve-tone technique, applying it to all musical elements. Pointillistic textures, canonic/palindromic elements, and Klangfarbenmelodie."
                ]
            },
            {
                title: "Béla Bartók: Concerto for Orchestra (4th movement)",
                details: [
                    "Genre: Orchestral work.",
                    "Details: Fourth movement (\"Intermezzo interrotto\"). Begins in E Lydian, ends in B major with modal inflections. Allegretto, changing meter. Folk-like melody in oboe outlining a tritone, canonic imitation, increased dissonance in A1. Section C (\"The Interruption\") quotes Lehar's Merry Widow. Modal, atonal, polytonal harmonies, flute cadenza.",
                    "Relation to Style: Strong Hungarian nationalism (folk-like melodies, shifting meter), primitivism (Stravinsky's influence), innovative approach to harmony (dissonance, atonality, polytonality), neoclassicism (traditional forms), and contrapuntal textures."
                ]
            },
            {
                title: "Sergei Prokofiev: Romeo and Juliet Suite No. 2, “The Montagues and the Capulets”",
                details: [
                    "Genre: Orchestral suite (from ballet).",
                    "Details: E minor, \"Allegro pesante,\" common time. Opens with dense, dissonant chords. Section A: striding, dotted rhythms, noble arrogance, abrupt chromatic modulations. Section B: \"Moderato tranquillo,\" ethereal atmosphere for Juliet, flutes, clarinets, harp, pizzicato strings, celesta. Tenor saxophone reintroduces main theme in A1.",
                    "Relation to Style: Illustrates Prokofiev's classical elements (forms), lyrical elements (Juliet's theme), motoric elements (striding rhythms), search for innovation (dissonance, key changes), and Russian nationalism (implied in the dramatic tension). Use of an uncommon tenor saxophone."
                ]
            },
            {
                title: "Olivier Messiaen: Quatuor pour la fin du Temps (2nd movement)",
                details: [
                    "Genre: Chamber music.",
                    "Details: Second movement, \"Vocalise, pour l’Ange qui annonce la fin du Temps\" (Vocalise for the Angel Who Announces the End of Time), ABA1 form. Robuste modere, ¾ time. Dissonant, crashing piano chords, aggressive strings and clarinet in A. Muted strings (sourdine) and piano \"water droplets\" (gouttes d'eau en arc-en-ciel) in B.",
                    "Relation to Style: Reflects Messiaen's devout Catholic faith (Book of Revelation inspiration), use of \"modes of limited transposition,\" and the integration of birdsong (clarinet flourishes). Experienced chords and harmony in terms of color (chromesthesia)."
                ]
            },
            {
                title: "György Ligeti: Atmosphères",
                details: [
                    "Genre: Orchestral work (no traditional percussion).",
                    "Details: Opens with a massive cluster chord, con" // Note: This entry was cut off in the provided data.
                ]
            }
        ]
    }
};


const StudyGuide = () => {
    const [selectedCategory, setSelectedCategory] = useState('biographies'); // 'biographies', 'musicalStyles', 'requiredWorks'

    return (
        <div className="p-6 bg-white rounded-xl shadow-lg space-y-6">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Study Guide 📚</h2>
            <p className="text-center text-gray-600 mb-6 text-lg">Detailed information on composers and their works.</p>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
                <button
                    onClick={() => setSelectedCategory('biographies')}
                    className={`px-4 py-2 rounded-lg font-semibold transition duration-200
                        ${selectedCategory === 'biographies' ? 'bg-indigo-600 text-white shadow-md' : 'bg-gray-200 text-gray-800 hover:bg-indigo-100'}`}
                >
                    Biographies
                </button>
                <button
                    onClick={() => setSelectedCategory('musicalStyles')}
                    className={`px-4 py-2 rounded-lg font-semibold transition duration-200
                        ${selectedCategory === 'musicalStyles' ? 'bg-indigo-600 text-white shadow-md' : 'bg-gray-200 text-gray-800 hover:bg-indigo-100'}`}
                >
                    Musical Styles
                </button>
                <button
                    onClick={() => setSelectedCategory('requiredWorks')}
                    className={`px-4 py-2 rounded-lg font-semibold transition duration-200
                        ${selectedCategory === 'requiredWorks' ? 'bg-indigo-600 text-white shadow-md' : 'bg-gray-200 text-gray-800 hover:bg-indigo-100'}`}
                >
                    Required Works
                </button>
            </div>

            <div className="space-y-8 max-h-96 overflow-y-auto pr-2">
                {selectedCategory === 'biographies' && (
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-gray-800 border-b pb-2 mb-4">I. Composer Biographies and Key Life Events</h3>
                        <div className="space-y-4">
                            <h4 className="text-xl font-semibold text-gray-700">A. Romantic Era Composers</h4>
                            {studyGuideData.biographies.romantic.map((composer, idx) => (
                                <div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm">
                                    <h5 className="text-lg font-bold text-gray-900 mb-2">{composer.name}</h5>
                                    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                                        {composer.details.map((detail, detailIdx) => (
                                            <li key={detailIdx}>{detail}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                        <div className="space-y-4 mt-6">
                            <h4 className="text-xl font-semibold text-gray-700">B. Modern Era Composers</h4>
                            {studyGuideData.biographies.modern.map((composer, idx) => (
                                <div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm">
                                    <h5 className="text-lg font-bold text-gray-900 mb-2">{composer.name}</h5>
                                    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                                        {composer.details.map((detail, detailIdx) => (
                                            <li key={detailIdx}>{detail}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {selectedCategory === 'musicalStyles' && (
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-gray-800 border-b pb-2 mb-4">II. Composer Musical Styles and Contributions</h3>
                        <div className="space-y-4">
                            <h4 className="text-xl font-semibold text-gray-700">A. Romantic Era Composers</h4>
                            {studyGuideData.musicalStyles.romantic.map((composer, idx) => (
                                <div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm">
                                    <h5 className="text-lg font-bold text-gray-900 mb-2">{composer.name}</h5>
                                    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                                        {composer.details.map((detail, detailIdx) => (
                                            <li key={detailIdx}>{detail}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                        <div className="space-y-4 mt-6">
                            <h4 className="text-xl font-semibold text-gray-700">B. Modern Era Composers</h4>
                            {studyGuideData.musicalStyles.modern.map((composer, idx) => (
                                <div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm">
                                    <h5 className="text-lg font-bold text-gray-900 mb-2">{composer.name}</h5>
                                    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                                        {composer.details.map((detail, detailIdx) => (
                                            <li key={detailIdx}>{detail}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {selectedCategory === 'requiredWorks' && (
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-gray-800 border-b pb-2 mb-4">III. Required Works</h3>
                        <div className="space-y-4">
                            <h4 className="text-xl font-semibold text-gray-700">A. Romantic Era Works</h4>
                            {studyGuideData.requiredWorks.romantic.map((work, idx) => (
                                <div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm">
                                    <h5 className="text-lg font-bold text-gray-900 mb-2">{work.title}</h5>
                                    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                                        {work.details.map((detail, detailIdx) => (
                                            <li key={detailIdx}>{detail}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                        <div className="space-y-4 mt-6">
                            <h4 className="text-xl font-semibold text-gray-700">B. Modern Era Works</h4>
                            {studyGuideData.requiredWorks.modern.map((work, idx) => (
                                <div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm">
                                    <h5 className="text-lg font-bold text-gray-900 mb-2">{work.title}</h5>
                                    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                                        {work.details.map((detail, detailIdx) => (
                                            <li key={detailIdx}>{detail}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};


const App = () => {
    const [activeSection, setActiveSection] = useState('timeline'); // 'timeline', 'composers', 'study-guide', 'quiz'

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 font-sans text-gray-900 p-4 md:p-8 flex items-center justify-center">
            <div className="bg-white p-6 rounded-2xl shadow-2xl max-w-4xl w-full border border-gray-200">
                <h1 className="text-4xl font-extrabold text-center text-indigo-700 mb-8 leading-tight">
                    🎶 ARCT Music History Study Guide 🎶
                </h1>

                <nav className="mb-8 grid grid-cols-2 md:grid-cols-4 gap-4"> {/* Adjusted grid-cols to 4 */}
                    <NavButton
                        label="Timeline"
                        onClick={() => setActiveSection('timeline')}
                        active={activeSection === 'timeline'}
                    />
                    <NavButton
                        label="Composers"
                        onClick={() => setActiveSection('composers')}
                        active={activeSection === 'composers'}
                    />
                    <NavButton
                        label="Study Guide"
                        onClick={() => setActiveSection('study-guide')}
                        active={activeSection === 'study-guide'}
                    />
                    <NavButton
                        label="Quiz"
                        onClick={() => setActiveSection('quiz')}
                        active={activeSection === 'quiz'}
                    />
                </nav>

                <main className="transition-all duration-300 ease-in-out">
                    {activeSection === 'timeline' && <TimelineNavigator />}
                    {activeSection === 'composers' && <ComposerProfiles />}
                    {activeSection === 'study-guide' && <StudyGuide />}
                    {activeSection === 'quiz' && <Quiz />}
                </main>
            </div>
        </div>
    );
};

export default App;