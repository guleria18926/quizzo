const questionsData = {
    history: [
        {
            q: "Who was the first President of the United States?",
            options: ["Thomas Jefferson", "George Washington", "Abraham Lincoln", "John Adams"],
            answer: 1
        },
        {
            q: "In which year did World War II end?",
            options: ["1943", "1944", "1945", "1946"],
            answer: 2
        },
        {
            q: "Which ancient civilization built the pyramids?",
            options: ["Romans", "Greeks", "Egyptians", "Persians"],
            answer: 2
        },
        {
            q: "Who wrote the Declaration of Independence?",
            options: ["George Washington", "Benjamin Franklin", "Thomas Jefferson", "James Madison"],
            answer: 2
        },
        {
            q: "What year did the Titanic sink?",
            options: ["1910", "1912", "1914", "1916"],
            answer: 1
        },
        {
            q: "Who was the first female Prime Minister of the UK?",
            options: ["Theresa May", "Margaret Thatcher", "Indira Gandhi", "Angela Merkel"],
            answer: 1
        },
        {
            q: "The French Revolution began in which year?",
            options: ["1789", "1799", "1776", "1804"],
            answer: 0
        },
        {
            q: "Who discovered America in 1492?",
            options: ["Vasco da Gama", "Christopher Columbus", "Ferdinand Magellan", "James Cook"],
            answer: 1
        }
    ],
    geography: [
        {
            q: "What is the capital of France?",
            options: ["London", "Berlin", "Madrid", "Paris"],
            answer: 3
        },
        {
            q: "Which is the largest ocean on Earth?",
            options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
            answer: 3
        },
        {
            q: "Which country has the most people?",
            options: ["India", "China", "USA", "Indonesia"],
            answer: 0
        },
        {
            q: "What is the longest river in the world?",
            options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
            answer: 1
        },
        {
            q: "Which continent is the Sahara Desert located in?",
            options: ["Asia", "South America", "Africa", "Australia"],
            answer: 2
        },
        {
            q: "What is the smallest country in the world?",
            options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
            answer: 1
        },
        {
            q: "Mount Everest is located in which mountain range?",
            options: ["Andes", "Rockies", "Alps", "Himalayas"],
            answer: 3
        },
        {
            q: "Which country is known as the Land of the Rising Sun?",
            options: ["China", "South Korea", "Japan", "Thailand"],
            answer: 2
        }
    ],
    science: [
        {
            q: "What is the chemical symbol for Gold?",
            options: ["Ag", "Au", "Fe", "Pb"],
            answer: 1
        },
        {
            q: "What planet is known as the Red Planet?",
            options: ["Venus", "Jupiter", "Mars", "Saturn"],
            answer: 2
        },
        {
            q: "What is the hardest natural substance on Earth?",
            options: ["Gold", "Iron", "Diamond", "Platinum"],
            answer: 2
        },
        {
            q: "What gas do plants absorb from the atmosphere?",
            options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
            answer: 2
        },
        {
            q: "What is the speed of light?",
            options: ["300,000 km/s", "150,000 km/s", "1,000 km/s", "Sound speed"],
            answer: 0
        },
        {
            q: "Which organ pumps blood throughout the human body?",
            options: ["Brain", "Lungs", "Liver", "Heart"],
            answer: 3
        },
        {
            q: "What is H2O more commonly known as?",
            options: ["Salt", "Sugar", "Water", "Air"],
            answer: 2
        },
        {
            q: "Who developed the theory of relativity?",
            options: ["Isaac Newton", "Albert Einstein", "Nikola Tesla", "Galileo Galilei"],
            answer: 1
        }
    ],
    technology: [
        {
            q: "Who is the founder of Microsoft?",
            options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Elon Musk"],
            answer: 1
        },
        {
            q: "What does CPU stand for?",
            options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Central Processor Unit"],
            answer: 1
        },
        {
            q: "Which company makes the iPhone?",
            options: ["Samsung", "Google", "Apple", "Huawei"],
            answer: 2
        },
        {
            q: "What does 'www' stand for?",
            options: ["World Wide Web", "World Web Wide", "Web World Wide", "Wide World Web"],
            answer: 0
        },
        {
            q: "Which programming language is known as the language of the web?",
            options: ["Python", "Java", "C++", "JavaScript"],
            answer: 3
        },
        {
            q: "What is the name of the first electronic computer?",
            options: ["ENIAC", "UNIVAC", "IBM PC", "Apple I"],
            answer: 0
        },
        {
            q: "Who is the CEO of Tesla?",
            options: ["Jeff Bezos", "Tim Cook", "Elon Musk", "Satya Nadella"],
            answer: 2
        },
        {
            q: "What does RAM stand for?",
            options: ["Read Access Memory", "Random Access Memory", "Run Access Memory", "Real Access Memory"],
            answer: 1
        }
    ],
    numbers: [
        { q: "What is the square root of 144?", options: ["10", "11", "12", "14"], answer: 2 },
        { q: "What is the value of Pi (approx)?", options: ["3.12", "3.14", "3.16", "3.18"], answer: 1 },
        { q: "What is 7 x 8?", options: ["54", "56", "58", "62"], answer: 1 },
        { q: "What is the only even prime number?", options: ["2", "4", "6", "8"], answer: 0 },
        { q: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], answer: 1 },
        { q: "What is 100 divided by 4?", options: ["20", "25", "30", "40"], answer: 1 },
        { q: "What is the next prime number after 7?", options: ["9", "10", "11", "13"], answer: 2 },
        { q: "What does 'cent' mean in Latin?", options: ["10", "50", "100", "1000"], answer: 2 }
    ],
    datascience: [
        { q: "What does AI stand for?", options: ["Automated Intelligence", "Artificial Intelligence", "Advanced Integration", "Auto Interface"], answer: 1 },
        { q: "Which language is most popular for Data Science?", options: ["Java", "C#", "Python", "Swift"], answer: 2 },
        { q: "What is a 'DataFrame' associated with?", options: ["Pandas", "Numpy", "React", "Vue"], answer: 0 },
        { q: "What does ML stand for?", options: ["Machine Learning", "Main Loop", "Memory Load", "Max Level"], answer: 0 },
        { q: "Which type of chart is best for showing trends over time?", options: ["Pie Chart", "Line Chart", "Bar Chart", "Scatter Plot"], answer: 1 },
        { q: "What is 'Big Data'?", options: ["Large fonts", "Complex large datasets", "Long strings", "High storage cost"], answer: 1 },
        { q: "What is a common library for plotting in Python?", options: ["Matplotlib", "JQuery", "Laravel", "Spring"], answer: 0 },
        { q: "In binary, what does 1 represent?", options: ["Off", "On", "Null", "Void"], answer: 1 }
    ],
    biology: [
        { q: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Apparatus"], answer: 2 },
        { q: "How many bones are in the adult human body?", options: ["206", "208", "210", "212"], answer: 0 },
        { q: "What is the largest organ in the human body?", options: ["Liver", "Brain", "Skin", "Heart"], answer: 2 },
        { q: "Which blood type is the universal donor?", options: ["A+", "B-", "AB+", "O-"], answer: 3 },
        { q: "What molecule carries genetic instructions?", options: ["RNA", "DNA", "ATP", "ADP"], answer: 1 },
        { q: "What is the process by which plants make food?", options: ["Respiration", "Digestion", "Photosynthesis", "Fermentation"], answer: 2 },
        { q: "Which animal is known as the 'King of the Jungle'?", options: ["Tiger", "Elephant", "Lion", "Gorilla"], answer: 2 },
        { q: "What part of the plant conducts water?", options: ["Phloem", "Xylem", "Roots", "Leaves"], answer: 1 }
    ],
    politics: [
        { q: "How many years is a US President's term?", options: ["2", "4", "6", "8"], answer: 1 },
        { q: "What is the supreme law of the USA?", options: ["The Declaration", "The Constitution", "The Bill of Rights", "The Federalist Papers"], answer: 1 },
        { q: "Who was the first female Vice President of the USA?", options: ["Hillary Clinton", "Kamala Harris", "Nancy Pelosi", "Condoleezza Rice"], answer: 1 },
        { q: "Which organization aims to maintain international peace?", options: ["NATO", "UN", "WHO", "WTO"], answer: 1 },
        { q: "What system of government does the UK have?", options: ["Republic", "Constitutional Monarchy", "Dictatorship", "Communism"], answer: 1 },
        { q: "How many senators are there in the US Senate?", options: ["50", "100", "435", "538"], answer: 1 },
        { q: "Who is the head of the Executive Branch in the US?", options: ["The Speaker", "The President", "The Chief Justice", "The Senate"], answer: 1 },
        { q: "What is the minimum voting age in most democracies?", options: ["16", "18", "21", "25"], answer: 1 }
    ],
    computers: [
        { q: "What does GPU stand for?", options: ["General Processing Unit", "Graphics Processing Unit", "Global Position Unit", "Graphical Power Unit"], answer: 1 },
        { q: "What is the main circuit board in a computer called?", options: ["Motherboard", "Fatherboard", "Mainboard", "Breadboard"], answer: 0 },
        { q: "Which is an Operating System?", options: ["Chrome", "Windows", "Word", "Photoshop"], answer: 1 },
        { q: "What does SSD stand for?", options: ["Solid State Drive", "Super Speed Drive", "System Storage Disk", "Serial State Disk"], answer: 0 },
        { q: "Which key is used to copy text?", options: ["Ctrl+V", "Ctrl+X", "Ctrl+C", "Ctrl+Z"], answer: 2 },
        { q: "What is the brain of the computer?", options: ["RAM", "Hard Drive", "CPU", "Monitor"], answer: 2 },
        { q: "What does USB stand for?", options: ["Universal Serial Bus", "United State Bus", "Universal System Board", "Ultra Speed Bus"], answer: 0 },
        { q: "Which company created Windows?", options: ["Apple", "IBM", "Microsoft", "Dell"], answer: 2 }
    ],
    sports: [
        { q: "Which sport is known as 'The Beautiful Game'?", options: ["Basketball", "Tennis", "Soccer", "Golf"], answer: 2 },
        { q: "How many rings are in the Olympic logo?", options: ["4", "5", "6", "7"], answer: 1 },
        { q: "In which sport would you perform a slam dunk?", options: ["Volleyball", "Basketball", "Tennis", "Badminton"], answer: 1 },
        { q: "What is the maximum score in a single frame of bowling?", options: ["10", "20", "30", "300"], answer: 2 },
        { q: "Which country won the first FIFA World Cup?", options: ["Brazil", "Argentina", "Uruguay", "Italy"], answer: 2 },
        { q: "How long is a marathon?", options: ["26.2 miles", "20 miles", "30 miles", "13.1 miles"], answer: 0 },
        { q: "What sport uses a shuttlecock?", options: ["Tennis", "Squash", "Badminton", "Ping Pong"], answer: 2 },
        { q: "Who is known as 'The Greatest' in boxing?", options: ["Mike Tyson", "Muhammad Ali", "Floyd Mayweather", "George Foreman"], answer: 1 }
    ],
    music: [
        { q: "How many strings does a standard guitar have?", options: ["4", "5", "6", "7"], answer: 2 },
        { q: "Who is the 'King of Pop'?", options: ["Elvis Presley", "Michael Jackson", "Prince", "Freddie Mercury"], answer: 1 },
        { q: "What does 'Piano' mean?", options: ["Soft", "Loud", "Fast", "Slow"], answer: 0 },
        { q: "Which band sang 'Yellow Submarine'?", options: ["The Rolling Stones", "The Beatles", "Queen", "Pink Floyd"], answer: 1 },
        { q: "What is the highest female singing voice?", options: ["Alto", "Soprano", "Tenor", "Bass"], answer: 1 },
        { q: "How many keys are on a standard piano?", options: ["66", "77", "88", "99"], answer: 2 },
        { q: "Who composed the 'Four Seasons'?", options: ["Bach", "Mozart", "Vivaldi", "Beethoven"], answer: 2 },
        { q: "Which genre originated in New Orleans?", options: ["Rock", "Jazz", "Country", "Hip Hop"], answer: 1 }
    ],
    socialmedia: [
        { q: "Which app is known for 140 (now 280) character posts?", options: ["Facebook", "Instagram", "Twitter (X)", "Snapchat"], answer: 2 },
        { q: "Which platform is owned by ByteDance?", options: ["TikTok", "YouTube", "Vine", "Twitch"], answer: 0 },
        { q: "What is the term for a popular topic on Twitter?", options: ["Trending", "Viral", "Hot", "Buzzing"], answer: 0 },
        { q: "Which app features 'Stories' that disappear after 24h?", options: ["LinkedIn", "Snapchat", "Reddit", "Tumblr"], answer: 1 },
        { q: "Who founded Facebook?", options: ["Jack Dorsey", "Mark Zuckerberg", "Evan Spiegel", "Kevin Systrom"], answer: 1 },
        { q: "What is the main focus of LinkedIn?", options: ["Dating", "Gaming", "Professional Networking", "Photo Sharing"], answer: 2 },
        { q: "Which platform uses the term 'Subscribers'?", options: ["Twitter", "Instagram", "YouTube", "Facebook"], answer: 2 },
        { q: "What does 'DM' stand for?", options: ["Direct Message", "Daily Mail", "Digital Media", "Data Mine"], answer: 0 }
    ]
};
