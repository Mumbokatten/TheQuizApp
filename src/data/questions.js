// Sample questions database - In production, this would come from an API
export const QUESTIONS_DB = {
  general: [
    {
      id: 'gen001',
      question: 'What is the capital of France?',
      options: ['London', 'Berlin', 'Paris', 'Madrid'],
      correctAnswer: 2,
      explanation: 'Paris has been the capital of France since 987 AD.',
      difficulty: 'easy',
    },
    {
      id: 'gen002',
      question: 'Which planet is known as the Red Planet?',
      options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
      correctAnswer: 1,
      explanation: 'Mars appears red due to iron oxide on its surface.',
      difficulty: 'easy',
    },
    {
      id: 'gen003',
      question: 'Who painted the Mona Lisa?',
      options: ['Vincent van Gogh', 'Pablo Picasso', 'Leonardo da Vinci', 'Michelangelo'],
      correctAnswer: 2,
      explanation: 'Leonardo da Vinci painted the Mona Lisa between 1503 and 1519.',
      difficulty: 'easy',
    },
    {
      id: 'gen004',
      question: 'What is the largest ocean on Earth?',
      options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
      correctAnswer: 3,
      explanation: 'The Pacific Ocean covers about 63 million square miles.',
      difficulty: 'easy',
    },
    {
      id: 'gen005',
      question: 'In which year did World War II end?',
      options: ['1943', '1944', '1945', '1946'],
      correctAnswer: 2,
      explanation: 'World War II ended in 1945 with the surrender of Japan.',
      difficulty: 'medium',
    },
    {
      id: 'gen006',
      question: 'What is the smallest country in the world?',
      options: ['Monaco', 'Vatican City', 'San Marino', 'Liechtenstein'],
      correctAnswer: 1,
      explanation: 'Vatican City is only 0.17 square miles in area.',
      difficulty: 'medium',
    },
    {
      id: 'gen007',
      question: 'Who wrote "Romeo and Juliet"?',
      options: ['Charles Dickens', 'William Shakespeare', 'Mark Twain', 'Jane Austen'],
      correctAnswer: 1,
      explanation: 'William Shakespeare wrote Romeo and Juliet around 1594-1596.',
      difficulty: 'easy',
    },
    {
      id: 'gen008',
      question: 'What is the chemical symbol for gold?',
      options: ['Go', 'Gd', 'Au', 'Ag'],
      correctAnswer: 2,
      explanation: 'Au comes from the Latin word for gold, "aurum".',
      difficulty: 'medium',
    },
    {
      id: 'gen009',
      question: 'How many continents are there?',
      options: ['5', '6', '7', '8'],
      correctAnswer: 2,
      explanation: 'There are 7 continents: Africa, Antarctica, Asia, Europe, North America, Australia/Oceania, and South America.',
      difficulty: 'easy',
    },
    {
      id: 'gen010',
      question: 'What is the tallest mountain in the world?',
      options: ['K2', 'Mount Everest', 'Kangchenjunga', 'Lhotse'],
      correctAnswer: 1,
      explanation: 'Mount Everest is 29,032 feet (8,849 meters) tall.',
      difficulty: 'easy',
    },
  ],
  science: [
    {
      id: 'sci001',
      question: 'What is the speed of light?',
      options: ['299,792 km/s', '150,000 km/s', '500,000 km/s', '1,000,000 km/s'],
      correctAnswer: 0,
      explanation: 'The speed of light in vacuum is exactly 299,792,458 meters per second.',
      difficulty: 'hard',
    },
    {
      id: 'sci002',
      question: 'What is the chemical formula for water?',
      options: ['H2O', 'CO2', 'O2', 'H2O2'],
      correctAnswer: 0,
      explanation: 'Water consists of two hydrogen atoms and one oxygen atom.',
      difficulty: 'easy',
    },
    {
      id: 'sci003',
      question: 'What is the largest organ in the human body?',
      options: ['Heart', 'Brain', 'Liver', 'Skin'],
      correctAnswer: 3,
      explanation: 'The skin is the largest organ, covering about 20 square feet in adults.',
      difficulty: 'medium',
    },
    {
      id: 'sci004',
      question: 'How many bones are in an adult human body?',
      options: ['106', '206', '306', '406'],
      correctAnswer: 1,
      explanation: 'An adult human has 206 bones, though babies are born with about 270.',
      difficulty: 'medium',
    },
    {
      id: 'sci005',
      question: 'What is the powerhouse of the cell?',
      options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi apparatus'],
      correctAnswer: 2,
      explanation: 'Mitochondria produce ATP, the energy currency of cells.',
      difficulty: 'medium',
    },
    {
      id: 'sci006',
      question: 'What gas do plants absorb from the atmosphere?',
      options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'],
      correctAnswer: 2,
      explanation: 'Plants use carbon dioxide for photosynthesis.',
      difficulty: 'easy',
    },
    {
      id: 'sci007',
      question: 'What is the atomic number of Carbon?',
      options: ['4', '6', '8', '12'],
      correctAnswer: 1,
      explanation: 'Carbon has 6 protons, giving it an atomic number of 6.',
      difficulty: 'hard',
    },
    {
      id: 'sci008',
      question: 'Which blood type is known as the universal donor?',
      options: ['A+', 'B+', 'AB+', 'O-'],
      correctAnswer: 3,
      explanation: 'O- blood can be given to patients of any blood type.',
      difficulty: 'medium',
    },
    {
      id: 'sci009',
      question: 'What is the smallest unit of life?',
      options: ['Atom', 'Molecule', 'Cell', 'Organ'],
      correctAnswer: 2,
      explanation: 'The cell is the basic structural and functional unit of all living organisms.',
      difficulty: 'easy',
    },
    {
      id: 'sci010',
      question: 'What causes tides?',
      options: ['Wind', 'Earth\'s rotation', 'Moon\'s gravity', 'Ocean currents'],
      correctAnswer: 2,
      explanation: 'The gravitational pull of the moon (and to a lesser extent, the sun) causes tides.',
      difficulty: 'medium',
    },
  ],
  history: [
    {
      id: 'his001',
      question: 'Who was the first President of the United States?',
      options: ['Thomas Jefferson', 'George Washington', 'John Adams', 'Benjamin Franklin'],
      correctAnswer: 1,
      explanation: 'George Washington served from 1789 to 1797.',
      difficulty: 'easy',
    },
    {
      id: 'his002',
      question: 'In which year did Christopher Columbus reach the Americas?',
      options: ['1490', '1491', '1492', '1493'],
      correctAnswer: 2,
      explanation: 'Columbus reached the Americas on October 12, 1492.',
      difficulty: 'medium',
    },
    {
      id: 'his003',
      question: 'Which ancient wonder of the world still stands today?',
      options: ['Colossus of Rhodes', 'Great Pyramid of Giza', 'Hanging Gardens of Babylon', 'Lighthouse of Alexandria'],
      correctAnswer: 1,
      explanation: 'The Great Pyramid of Giza is the only ancient wonder still standing.',
      difficulty: 'medium',
    },
    {
      id: 'his004',
      question: 'Who was known as the "Iron Lady"?',
      options: ['Queen Elizabeth II', 'Margaret Thatcher', 'Angela Merkel', 'Golda Meir'],
      correctAnswer: 1,
      explanation: 'Margaret Thatcher was British Prime Minister from 1979 to 1990.',
      difficulty: 'medium',
    },
    {
      id: 'his005',
      question: 'Which empire was ruled by Julius Caesar?',
      options: ['Greek Empire', 'Roman Empire', 'Ottoman Empire', 'Byzantine Empire'],
      correctAnswer: 1,
      explanation: 'Julius Caesar was a Roman general and statesman.',
      difficulty: 'easy',
    },
    {
      id: 'his006',
      question: 'The Renaissance began in which country?',
      options: ['France', 'England', 'Italy', 'Spain'],
      correctAnswer: 2,
      explanation: 'The Renaissance began in Italy in the 14th century.',
      difficulty: 'medium',
    },
    {
      id: 'his007',
      question: 'Who invented the printing press?',
      options: ['Leonardo da Vinci', 'Johannes Gutenberg', 'Isaac Newton', 'Galileo Galilei'],
      correctAnswer: 1,
      explanation: 'Gutenberg invented the movable-type printing press around 1440.',
      difficulty: 'medium',
    },
    {
      id: 'his008',
      question: 'Which war was fought between the North and South in America?',
      options: ['Revolutionary War', 'Civil War', 'War of 1812', 'Spanish-American War'],
      correctAnswer: 1,
      explanation: 'The American Civil War was fought from 1861 to 1865.',
      difficulty: 'easy',
    },
    {
      id: 'his009',
      question: 'Who was the first person to walk on the moon?',
      options: ['Buzz Aldrin', 'Neil Armstrong', 'Yuri Gagarin', 'John Glenn'],
      correctAnswer: 1,
      explanation: 'Neil Armstrong walked on the moon on July 20, 1969.',
      difficulty: 'easy',
    },
    {
      id: 'his010',
      question: 'The Berlin Wall fell in which year?',
      options: ['1987', '1988', '1989', '1990'],
      correctAnswer: 2,
      explanation: 'The Berlin Wall fell on November 9, 1989.',
      difficulty: 'medium',
    },
  ],
  // Add more categories as needed
  geography: [
    {
      id: 'geo001',
      question: 'What is the longest river in the world?',
      options: ['Amazon River', 'Nile River', 'Yangtze River', 'Mississippi River'],
      correctAnswer: 1,
      explanation: 'The Nile River is approximately 6,650 kilometers long.',
      difficulty: 'medium',
    },
    {
      id: 'geo002',
      question: 'How many countries are in Africa?',
      options: ['48', '54', '61', '67'],
      correctAnswer: 1,
      explanation: 'Africa has 54 recognized sovereign states.',
      difficulty: 'hard',
    },
    {
      id: 'geo003',
      question: 'What is the capital of Australia?',
      options: ['Sydney', 'Melbourne', 'Canberra', 'Brisbane'],
      correctAnswer: 2,
      explanation: 'Canberra has been the capital since 1908.',
      difficulty: 'medium',
    },
    {
      id: 'geo004',
      question: 'Which country has the most time zones?',
      options: ['Russia', 'USA', 'China', 'France'],
      correctAnswer: 3,
      explanation: 'France has 12 time zones due to its overseas territories.',
      difficulty: 'hard',
    },
    {
      id: 'geo005',
      question: 'What is the smallest continent?',
      options: ['Europe', 'Australia', 'Antarctica', 'South America'],
      correctAnswer: 1,
      explanation: 'Australia/Oceania is the smallest continent by land area.',
      difficulty: 'easy',
    },
  ],
  sports: [
    {
      id: 'spo001',
      question: 'How many players are on a basketball team on court?',
      options: ['4', '5', '6', '7'],
      correctAnswer: 1,
      explanation: 'Basketball is played with 5 players per team on court.',
      difficulty: 'easy',
    },
    {
      id: 'spo002',
      question: 'In which sport would you perform a slam dunk?',
      options: ['Volleyball', 'Basketball', 'Tennis', 'Baseball'],
      correctAnswer: 1,
      explanation: 'A slam dunk is a basketball shot.',
      difficulty: 'easy',
    },
    {
      id: 'spo003',
      question: 'How often are the Olympic Games held?',
      options: ['Every 2 years', 'Every 3 years', 'Every 4 years', 'Every 5 years'],
      correctAnswer: 2,
      explanation: 'Both Summer and Winter Olympics are held every 4 years.',
      difficulty: 'easy',
    },
    {
      id: 'spo004',
      question: 'What is the maximum score in 10-pin bowling?',
      options: ['200', '250', '300', '350'],
      correctAnswer: 2,
      explanation: 'A perfect game in bowling scores 300 points.',
      difficulty: 'medium',
    },
    {
      id: 'spo005',
      question: 'Which country has won the most FIFA World Cups?',
      options: ['Germany', 'Argentina', 'Brazil', 'Italy'],
      correctAnswer: 2,
      explanation: 'Brazil has won 5 FIFA World Cups.',
      difficulty: 'medium',
    },
  ],
};

// Function to get questions for a category
export const getQuestions = (category, difficulty, count = 10) => {
  const categoryQuestions = QUESTIONS_DB[category] || QUESTIONS_DB.general;
  
  // Filter by difficulty if specified
  let questions = difficulty === 'mixed' 
    ? categoryQuestions 
    : categoryQuestions.filter(q => q.difficulty === difficulty);
  
  // If not enough questions for the difficulty, include all
  if (questions.length < count) {
    questions = categoryQuestions;
  }
  
  // Shuffle and return requested number
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
};

// Function for quick play (random questions from all categories)
export const getRandomQuestions = (count = 10) => {
  const allQuestions = [];
  Object.values(QUESTIONS_DB).forEach(categoryQuestions => {
    allQuestions.push(...categoryQuestions);
  });
  
  const shuffled = allQuestions.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
};