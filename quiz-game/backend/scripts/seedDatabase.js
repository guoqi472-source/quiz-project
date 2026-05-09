require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Category = require('../models/Category');
const Question = require('../models/Question');
const Score = require('../models/Score');

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✓ Connected to MongoDB');

    // Clear existing data (optional)
    // await User.deleteMany({});
    // await Category.deleteMany({});
    // await Question.deleteMany({});
    // await Score.deleteMany({});
    // console.log('✓ Cleared existing data');

    // 1. Create categories
    // const categories = await Category.insertMany([
    //   { categoryName: 'Mathematics' },
    //   { categoryName: 'Science' },
    //   { categoryName: 'History' },
    // ]);
    // console.log('✓ Created categories:', categories.map(c => c.categoryName));

    // // 2. Create users
    // const users = await User.insertMany([
    //   {
    //     username: 'alice',
    //     email: 'alice@example.com',
    //     password: 'password123',
    //     role: 'user'
    //   },
    //   {
    //     username: 'bob',
    //     email: 'bob@example.com',
    //     password: 'password123',
    //     role: 'user'
    //   },
    //   {
    //     username: 'charlie',
    //     email: 'charlie@example.com',
    //     password: 'password123',
    //     role: 'user'
    //   }
    // ]);
    // console.log('✓ Created users:', users.map(u => u.username));

    // 3. Create questions: at least 10 questions per category
    const questions = await Question.insertMany([
      {
        category: categories[0]._id,
        questionText: '2 + 2 = ?',
        answerOptions: ['3', '4', '5', '6'],
        correctAnswer: '4'
      },
      {
        category: categories[0]._id,
        questionText: '10 * 5 = ?',
        answerOptions: ['40', '45', '50', '55'],
        correctAnswer: '50'
      },
      {
        category: categories[0]._id,
        questionText: 'What is the square root of 81?',
        answerOptions: ['7', '8', '9', '10'],
        correctAnswer: '9'
      },
      {
        category: categories[0]._id,
        questionText: 'What is 15 - 7?',
        answerOptions: ['6', '7', '8', '9'],
        correctAnswer: '8'
      },
      {
        category: categories[0]._id,
        questionText: 'What is 12 / 3?',
        answerOptions: ['2', '3', '4', '6'],
        correctAnswer: '4'
      },
      {
        category: categories[0]._id,
        questionText: 'What is 9 squared?',
        answerOptions: ['18', '72', '81', '90'],
        correctAnswer: '81'
      },
      {
        category: categories[0]._id,
        questionText: 'What is 25% of 200?',
        answerOptions: ['25', '40', '50', '75'],
        correctAnswer: '50'
      },
      {
        category: categories[0]._id,
        questionText: 'How many sides does a hexagon have?',
        answerOptions: ['5', '6', '7', '8'],
        correctAnswer: '6'
      },
      {
        category: categories[0]._id,
        questionText: 'What is 7 * 8?',
        answerOptions: ['48', '54', '56', '64'],
        correctAnswer: '56'
      },
      {
        category: categories[0]._id,
        questionText: 'What is the value of pi rounded to two decimal places?',
        answerOptions: ['3.12', '3.14', '3.16', '3.18'],
        correctAnswer: '3.14'
      },
      {
        category: categories[1]._id,
        questionText: 'What is H2O?',
        answerOptions: ['Oxygen', 'Water', 'Hydrogen', 'Nitrogen'],
        correctAnswer: 'Water'
      },
      {
        category: categories[1]._id,
        questionText: 'What planet is known as the Red Planet?',
        answerOptions: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
        correctAnswer: 'Mars'
      },
      {
        category: categories[1]._id,
        questionText: 'What gas do plants absorb during photosynthesis?',
        answerOptions: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Helium'],
        correctAnswer: 'Carbon dioxide'
      },
      {
        category: categories[1]._id,
        questionText: 'What force keeps objects on the ground?',
        answerOptions: ['Magnetism', 'Gravity', 'Friction', 'Electricity'],
        correctAnswer: 'Gravity'
      },
      {
        category: categories[1]._id,
        questionText: 'What is the chemical symbol for gold?',
        answerOptions: ['Go', 'Gd', 'Au', 'Ag'],
        correctAnswer: 'Au'
      },
      {
        category: categories[1]._id,
        questionText: 'Which organ pumps blood around the body?',
        answerOptions: ['Lung', 'Heart', 'Liver', 'Kidney'],
        correctAnswer: 'Heart'
      },
      {
        category: categories[1]._id,
        questionText: 'What is the center of an atom called?',
        answerOptions: ['Electron', 'Nucleus', 'Molecule', 'Cell'],
        correctAnswer: 'Nucleus'
      },
      {
        category: categories[1]._id,
        questionText: 'Which state of matter has a fixed shape and volume?',
        answerOptions: ['Solid', 'Liquid', 'Gas', 'Plasma'],
        correctAnswer: 'Solid'
      },
      {
        category: categories[1]._id,
        questionText: 'What is the closest star to Earth?',
        answerOptions: ['Sirius', 'The Sun', 'Polaris', 'Alpha Centauri'],
        correctAnswer: 'The Sun'
      },
      {
        category: categories[1]._id,
        questionText: 'What part of the cell contains genetic material?',
        answerOptions: ['Nucleus', 'Membrane', 'Ribosome', 'Cytoplasm'],
        correctAnswer: 'Nucleus'
      },
      {
        category: categories[2]._id,
        questionText: 'What year did World War 2 end?',
        answerOptions: ['1943', '1944', '1945', '1946'],
        correctAnswer: '1945'
      },
      {
        category: categories[2]._id,
        questionText: 'Who was the first president of the United States?',
        answerOptions: ['Thomas Jefferson', 'George Washington', 'Abraham Lincoln', 'John Adams'],
        correctAnswer: 'George Washington'
      },
      {
        category: categories[2]._id,
        questionText: 'Which ancient civilization built the pyramids at Giza?',
        answerOptions: ['Roman', 'Greek', 'Egyptian', 'Mayan'],
        correctAnswer: 'Egyptian'
      },
      {
        category: categories[2]._id,
        questionText: 'In which year did the Berlin Wall fall?',
        answerOptions: ['1987', '1988', '1989', '1990'],
        correctAnswer: '1989'
      },
      {
        category: categories[2]._id,
        questionText: 'The Renaissance began in which country?',
        answerOptions: ['France', 'Italy', 'Spain', 'England'],
        correctAnswer: 'Italy'
      },
      {
        category: categories[2]._id,
        questionText: 'Who discovered penicillin?',
        answerOptions: ['Marie Curie', 'Alexander Fleming', 'Isaac Newton', 'Louis Pasteur'],
        correctAnswer: 'Alexander Fleming'
      },
      {
        category: categories[2]._id,
        questionText: 'Which empire was ruled by Julius Caesar?',
        answerOptions: ['Roman Empire', 'Ottoman Empire', 'Mongol Empire', 'Persian Empire'],
        correctAnswer: 'Roman Empire'
      },
      {
        category: categories[2]._id,
        questionText: 'What document was signed in 1215 to limit the power of the English king?',
        answerOptions: ['Magna Carta', 'Bill of Rights', 'Declaration of Independence', 'Treaty of Versailles'],
        correctAnswer: 'Magna Carta'
      },
      {
        category: categories[2]._id,
        questionText: 'Who was the first person to walk on the Moon?',
        answerOptions: ['Buzz Aldrin', 'Yuri Gagarin', 'Neil Armstrong', 'Michael Collins'],
        correctAnswer: 'Neil Armstrong'
      },
      {
        category: categories[2]._id,
        questionText: 'Which war was fought between the North and South in the United States?',
        answerOptions: ['World War I', 'The Civil War', 'The Cold War', 'The War of 1812'],
        correctAnswer: 'The Civil War'
      }
    ]);
    console.log('✓ Created questions:', questions.length);

    // 4. Create score records (quiz results)
    const scores = await Score.insertMany([
      // Alice's scores
      {
        user: users[0]._id,
        category: categories[0]._id,
        totalQuestions: 2,
        score: 100,
        answers: [
          { question: questions[0]._id, selectedOptionIndex: 1, isCorrect: true },
          { question: questions[1]._id, selectedOptionIndex: 2, isCorrect: true }
        ]
      },
      {
        user: users[0]._id,
        category: categories[1]._id,
        totalQuestions: 1,
        score: 100,
        answers: [
          { question: questions[10]._id, selectedOptionIndex: 1, isCorrect: true }
        ]
      },
      // Bob's scores
      {
        user: users[1]._id,
        category: categories[0]._id,
        totalQuestions: 2,
        score: 50,
        answers: [
          { question: questions[0]._id, selectedOptionIndex: 1, isCorrect: true },
          { question: questions[1]._id, selectedOptionIndex: 1, isCorrect: false }
        ]
      },
      {
        user: users[1]._id,
        category: categories[0]._id,
        totalQuestions: 2,
        score: 100,
        answers: [
          { question: questions[0]._id, selectedOptionIndex: 1, isCorrect: true },
          { question: questions[1]._id, selectedOptionIndex: 2, isCorrect: true }
        ]
      },
      // Charlie's scores
      {
        user: users[2]._id,
        category: categories[2]._id,
        totalQuestions: 1,
        score: 100,
        answers: [
          { question: questions[20]._id, selectedOptionIndex: 2, isCorrect: true }
        ]
      }
    ]);
    console.log('✓ Created scores:', scores.length);

    console.log('\n✅ Database seeding completed successfully!');
    console.log('\nNow try these endpoints:');
    console.log('- GET /api/leaderboard/rankings/overall');
    console.log('- GET /api/leaderboard/rankings/category/{categoryId}');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
})();
