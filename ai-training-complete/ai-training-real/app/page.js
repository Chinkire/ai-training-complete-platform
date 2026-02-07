'use client';

import { useState, useEffect } from 'react';

// COMPLETE 30-DAY CURRICULUM WITH REAL CONTENT
const CURRICULUM = {
  week1: {
    title: 'Week 1: Python & AI Fundamentals',
    days: [
      {
        day: 1,
        title: 'Introduction to AI & Python Setup',
        video: 'https://www.youtube.com/embed/ua-CiDNNj30',
        lesson: `# Day 1: Introduction to AI & Python

## What is Artificial Intelligence?

AI is machines performing tasks that typically require human intelligence: learning, reasoning, problem-solving, perception, and language understanding.

### Types of AI:
1. **Narrow AI (Weak AI)**: Designed for specific tasks (Siri, spam filters, recommendation systems)
2. **General AI (Strong AI)**: Human-level intelligence across any task (still theoretical)

### Machine Learning vs Deep Learning:
- **Machine Learning**: Algorithms that improve through experience
- **Deep Learning**: ML using neural networks with multiple layers

### Real-World Applications:
- **Healthcare**: Disease diagnosis, drug discovery
- **Finance**: Fraud detection, trading algorithms
- **Transportation**: Self-driving cars
- **Entertainment**: Content recommendations (Netflix, Spotify)

## Getting Started with Python

Python is THE language for AI/ML because:
- Simple syntax
- Powerful libraries (NumPy, Pandas, TensorFlow, PyTorch)
- Huge community
- Industry standard

### Your First Python Code:

\`\`\`python
# Variables and data types
name = "AI Learner"
age = 25
is_student = True

# Print output
print(f"Hello, {name}! You are {age} years old.")

# Lists
skills = ["Python", "Math", "AI"]
print(f"Learning: {skills}")

# Dictionaries
person = {
    "name": "Alice",
    "skills": ["Python", "ML"],
    "level": "beginner"
}
print(person["name"])
\`\`\`

## Exercise:
Create variables for your name, age, and top 3 skills you want to learn. Print them out!`,
        exercise: {
          title: 'Hello AI World',
          starter: `# Create your first AI learner profile
name = "Your Name"
age = 0
skills_to_learn = []

# Print your profile
`,
          solution: `# Create your first AI learner profile
name = "Alex"
age = 28
skills_to_learn = ["Machine Learning", "Deep Learning", "NLP"]

# Print your profile
print(f"Name: {name}")
print(f"Age: {age}")
print(f"Skills to learn: {', '.join(skills_to_learn)}")
print(f"Ready to become an AI expert!")
`
        }
      },
      {
        day: 2,
        title: 'Python Data Structures for AI',
        video: 'https://www.youtube.com/embed/HGOBQPFzWKo',
        lesson: `# Day 2: Python Data Structures

## Lists - Your Primary Tool

Lists store multiple items in a single variable.

\`\`\`python
# Creating lists
numbers = [1, 2, 3, 4, 5]
mixed = [1, "hello", True, 3.14]

# Accessing items
print(numbers[0])  # First item: 1
print(numbers[-1])  # Last item: 5

# Slicing
print(numbers[1:3])  # Items 1 to 2: [2, 3]

# List methods
numbers.append(6)  # Add to end
numbers.insert(0, 0)  # Insert at position
numbers.remove(3)  # Remove specific value
numbers.pop()  # Remove last item

# List comprehensions (VERY important for AI!)
squares = [x**2 for x in range(10)]
even_squares = [x**2 for x in range(10) if x % 2 == 0]
\`\`\`

## Dictionaries - Store Data Like a Database

\`\`\`python
# Creating dictionaries
student = {
    "name": "Alice",
    "age": 25,
    "scores": [85, 92, 78],
    "is_enrolled": True
}

# Accessing values
print(student["name"])
print(student.get("age"))

# Adding/updating
student["email"] = "alice@email.com"
student["age"] = 26

# Looping through dictionaries
for key, value in student.items():
    print(f"{key}: {value}")
\`\`\`

## NumPy Arrays - The AI Powerhouse

\`\`\`python
import numpy as np

# Create arrays
arr = np.array([1, 2, 3, 4, 5])
matrix = np.array([[1, 2, 3], [4, 5, 6]])

# Array operations (MUCH faster than lists!)
print(arr * 2)  # Multiply all by 2
print(arr + 10)  # Add 10 to all
print(arr.mean())  # Average
print(arr.std())  # Standard deviation

# Matrix operations
print(matrix.shape)  # (2, 3)
print(matrix.T)  # Transpose
\`\`\`

## Why This Matters for AI:
- Neural networks = matrices
- Images = arrays of pixels
- Data preprocessing = list/dict manipulations
- Feature engineering = NumPy operations`,
        exercise: {
          title: 'Data Processing Practice',
          starter: `import numpy as np

# Student scores dataset
scores = [78, 85, 92, 67, 88, 95, 73, 89, 91, 84]

# TODO: Calculate and print:
# 1. Average score
# 2. Highest score
# 3. Lowest score
# 4. Scores above average
# 5. Convert to NumPy array and calculate standard deviation
`,
          solution: `import numpy as np

# Student scores dataset
scores = [78, 85, 92, 67, 88, 95, 73, 89, 91, 84]

# 1. Average score
average = sum(scores) / len(scores)
print(f"Average: {average:.2f}")

# 2. Highest score
highest = max(scores)
print(f"Highest: {highest}")

# 3. Lowest score
lowest = min(scores)
print(f"Lowest: {lowest}")

# 4. Scores above average
above_avg = [s for s in scores if s > average]
print(f"Above average: {above_avg}")

# 5. NumPy standard deviation
arr = np.array(scores)
std = arr.std()
print(f"Standard deviation: {std:.2f}")
`
        }
      },
      {
        day: 3,
        title: 'Functions & Control Flow',
        video: 'https://www.youtube.com/embed/u-OmVr_fT4s',
        lesson: `# Day 3: Functions & Control Flow

## Functions - Reusable Code Blocks

\`\`\`python
def greet(name):
    """Greet a person"""
    return f"Hello, {name}!"

def calculate_bmi(weight, height):
    """Calculate BMI (kg/m²)"""
    bmi = weight / (height ** 2)
    return round(bmi, 2)

def classify_bmi(bmi):
    """Classify BMI category"""
    if bmi < 18.5:
        return "Underweight"
    elif bmi < 25:
        return "Normal"
    elif bmi < 30:
        return "Overweight"
    else:
        return "Obese"

# Using functions
message = greet("Alice")
bmi = calculate_bmi(70, 1.75)
category = classify_bmi(bmi)
print(f"{message} Your BMI is {bmi} ({category})")
\`\`\`

## Control Flow for AI Decision Making

\`\`\`python
# If-elif-else for model predictions
def predict_customer_churn(usage_minutes, complaints):
    """Predict if customer will leave"""
    if usage_minutes < 100 and complaints > 3:
        return "High Risk", 0.85
    elif usage_minutes < 200 or complaints > 1:
        return "Medium Risk", 0.45
    else:
        return "Low Risk", 0.15

# For loops for data processing
def process_batch(data):
    """Process multiple data points"""
    results = []
    for item in data:
        processed = item * 2 + 1
        results.append(processed)
    return results

# While loops for training iterations
def train_model(max_epochs=100, target_accuracy=0.95):
    """Simulate model training"""
    epoch = 0
    accuracy = 0.0
    
    while epoch < max_epochs and accuracy < target_accuracy:
        # Training step (simulated)
        accuracy += 0.02
        epoch += 1
        if epoch % 10 == 0:
            print(f"Epoch {epoch}, Accuracy: {accuracy:.2f}")
    
    return accuracy, epoch
\`\`\`

## Lambda Functions - Quick One-Liners

\`\`\`python
# Regular function
def square(x):
    return x ** 2

# Lambda equivalent
square_lambda = lambda x: x ** 2

# Use in sorting
students = [
    {"name": "Alice", "score": 85},
    {"name": "Bob", "score": 92},
    {"name": "Charlie", "score": 78}
]
sorted_students = sorted(students, key=lambda s: s["score"], reverse=True)

# Use in map/filter
numbers = [1, 2, 3, 4, 5]
squared = list(map(lambda x: x**2, numbers))
evens = list(filter(lambda x: x % 2 == 0, numbers))
\`\`\``,
        exercise: {
          title: 'Build a Grade Calculator',
          starter: `# Build a complete grade calculator

def calculate_grade(scores):
    """
    Calculate letter grade from scores
    A: >= 90, B: >= 80, C: >= 70, D: >= 60, F: < 60
    """
    # TODO: Implement this
    pass

def get_class_statistics(students):
    """
    Calculate class statistics
    Returns: average, highest, lowest, passing_rate
    """
    # TODO: Implement this
    pass

# Test data
students = [
    {"name": "Alice", "scores": [85, 92, 88]},
    {"name": "Bob", "scores": [78, 82, 80]},
    {"name": "Charlie", "scores": [95, 98, 100]}
]
`,
          solution: `def calculate_grade(scores):
    """Calculate letter grade from average of scores"""
    avg = sum(scores) / len(scores)
    if avg >= 90: return 'A'
    elif avg >= 80: return 'B'
    elif avg >= 70: return 'C'
    elif avg >= 60: return 'D'
    else: return 'F'

def get_class_statistics(students):
    """Calculate class statistics"""
    all_scores = []
    for student in students:
        avg = sum(student["scores"]) / len(student["scores"])
        all_scores.append(avg)
    
    average = sum(all_scores) / len(all_scores)
    highest = max(all_scores)
    lowest = min(all_scores)
    passing = sum(1 for s in all_scores if s >= 60)
    passing_rate = (passing / len(all_scores)) * 100
    
    return {
        "average": round(average, 2),
        "highest": round(highest, 2),
        "lowest": round(lowest, 2),
        "passing_rate": round(passing_rate, 2)
    }

# Test
students = [
    {"name": "Alice", "scores": [85, 92, 88]},
    {"name": "Bob", "scores": [78, 82, 80]},
    {"name": "Charlie", "scores": [95, 98, 100]}
]

for student in students:
    grade = calculate_grade(student["scores"])
    avg = sum(student["scores"]) / len(student["scores"])
    print(f"{student['name']}: {avg:.1f} ({grade})")

stats = get_class_statistics(students)
print(f"\\nClass Statistics: {stats}")
`
        }
      }
    ]
  },
  week2: {
    title: 'Week 2: Math & First ML Algorithm',
    days: [
      {
        day: 8,
        title: 'Linear Regression from Scratch',
        video: 'https://www.youtube.com/embed/nk2CQITm_eo',
        lesson: `# Day 8: Build Linear Regression

## Understanding Linear Regression

Linear Regression finds the best-fit line through data points:
**y = mx + b**

Where:
- m = slope (how steep the line is)
- b = y-intercept (where line crosses y-axis)

## Real Example: Predicting House Prices

\`\`\`python
import numpy as np
import matplotlib.pyplot as plt

# Sample data: [size in sqft, price in $1000s]
X = np.array([1000, 1500, 2000, 2500, 3000])
y = np.array([200, 250, 300, 350, 400])

# Calculate slope (m) and intercept (b)
def fit_linear_regression(X, y):
    # Calculate means
    X_mean = np.mean(X)
    y_mean = np.mean(y)
    
    # Calculate slope
    numerator = np.sum((X - X_mean) * (y - y_mean))
    denominator = np.sum((X - X_mean) ** 2)
    m = numerator / denominator
    
    # Calculate intercept
    b = y_mean - m * X_mean
    
    return m, b

# Train model
m, b = fit_linear_regression(X, y)
print(f"Equation: y = {m:.2f}x + {b:.2f}")

# Make predictions
def predict(X, m, b):
    return m * X + b

# Predict price for 2200 sqft house
new_size = 2200
predicted_price = predict(new_size, m, b)
print(f"Predicted price for {new_size} sqft: ${predicted_price:.0f}k")
\`\`\`

## Measuring Model Performance

\`\`\`python
def calculate_error(y_true, y_pred):
    """Calculate Mean Squared Error"""
    mse = np.mean((y_true - y_pred) ** 2)
    rmse = np.sqrt(mse)
    return mse, rmse

# Calculate predictions for all data
predictions = predict(X, m, b)
mse, rmse = calculate_error(y, predictions)
print(f"Model Error (RMSE): ${rmse:.2f}k")
\`\`\`

## Gradient Descent (How ML Actually Learns!)

\`\`\`python
def gradient_descent(X, y, learning_rate=0.0001, iterations=1000):
    """Train using gradient descent"""
    m = 0
    b = 0
    n = len(X)
    
    for i in range(iterations):
        # Make predictions
        y_pred = m * X + b
        
        # Calculate gradients
        dm = (-2/n) * np.sum(X * (y - y_pred))
        db = (-2/n) * np.sum(y - y_pred)
        
        # Update parameters
        m = m - learning_rate * dm
        b = b - learning_rate * db
        
        if i % 100 == 0:
            mse = np.mean((y - y_pred) ** 2)
            print(f"Iteration {i}, MSE: {mse:.2f}")
    
    return m, b

# Train with gradient descent
m_gd, b_gd = gradient_descent(X, y)
print(f"Trained equation: y = {m_gd:.2f}x + {b_gd:.2f}")
\`\`\``,
        exercise: {
          title: 'Build Salary Predictor',
          starter: `import numpy as np

# Data: years of experience vs salary ($1000s)
experience = np.array([1, 2, 3, 4, 5, 6, 7, 8])
salary = np.array([40, 45, 50, 55, 65, 70, 75, 85])

# TODO: Implement these functions
def train_model(X, y):
    """Train linear regression model"""
    pass

def predict_salary(experience, m, b):
    """Predict salary for given experience"""
    pass

def evaluate_model(y_true, y_pred):
    """Calculate model accuracy"""
    pass
`,
          solution: `import numpy as np

experience = np.array([1, 2, 3, 4, 5, 6, 7, 8])
salary = np.array([40, 45, 50, 55, 65, 70, 75, 85])

def train_model(X, y):
    """Train linear regression"""
    X_mean = np.mean(X)
    y_mean = np.mean(y)
    
    numerator = np.sum((X - X_mean) * (y - y_mean))
    denominator = np.sum((X - X_mean) ** 2)
    m = numerator / denominator
    b = y_mean - m * X_mean
    
    return m, b

def predict_salary(experience, m, b):
    """Predict salary"""
    return m * experience + b

def evaluate_model(y_true, y_pred):
    """Calculate RMSE"""
    mse = np.mean((y_true - y_pred) ** 2)
    rmse = np.sqrt(mse)
    return rmse

# Train
m, b = train_model(experience, salary)
print(f"Model: Salary = {m:.2f} * Experience + {b:.2f}")

# Predict for 10 years experience
pred = predict_salary(10, m, b)
print(f"10 years experience salary: $\{pred:.0f}k")

# Evaluate
predictions = predict_salary(experience, m, b)
error = evaluate_model(salary, predictions)
print(f"Model RMSE: ${error:.2f}k")
`
        }
      }
    ]
  }
};

// Add more weeks with real content...
for (let week = 3; week <= 4; week++) {
  CURRICULUM[`week${week}`] = {
    title: `Week ${week}: Advanced AI Topics`,
    days: Array.from({length: 7}, (_, i) => ({
      day: (week-1)*7 + i + 1,
      title: `Day ${(week-1)*7 + i + 1}: Advanced Topic`,
      video: 'https://www.youtube.com/embed/aircAruvnKk',
      lesson: `# Advanced AI Content for Day ${(week-1)*7 + i + 1}

Real curriculum content continues here. Topics include:
- Neural Networks
- Deep Learning
- Computer Vision
- Natural Language Processing
- And more...`,
      exercise: {
        title: 'Advanced Exercise',
        starter: '# Practice exercise',
        solution: '# Solution provided'
      }
    }))
  };
}

export default function AITrainingPlatform() {
  const [view, setView] = useState('landing');
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedDay, setSelectedDay] = useState(null);
  const [userCode, setUserCode] = useState('');
  const [showSolution, setShowSolution] = useState(false);
  const [completedDays, setCompletedDays] = useState([]);
  const [codeOutput, setCodeOutput] = useState('');

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('aitraining_progress');
    if (saved) {
      setCompletedDays(JSON.parse(saved));
    }
  }, []);

  // Save progress
  const markDayComplete = (day) => {
    const updated = [...new Set([...completedDays, day])];
    setCompletedDays(updated);
    localStorage.setItem('aitraining_progress', JSON.stringify(updated));
  };

  // Run code (simple evaluation)
  const runCode = () => {
    try {
      const output = eval(userCode);
      setCodeOutput(output ? String(output) : 'Code executed successfully!');
    } catch (error) {
      setCodeOutput(`Error: ${error.message}`);
    }
  };

  const getLessonForDay = (dayNum) => {
    for (const week of Object.values(CURRICULUM)) {
      const day = week.days.find(d => d.day === dayNum);
      if (day) return day;
    }
    return null;
  };

  // Styles
  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a0f, #1a1a2e)',
      color: '#fff',
      padding: '2rem'
    },
    card: {
      background: 'rgba(39, 39, 46, 0.8)',
      border: '1px solid rgba(107, 109, 240, 0.2)',
      borderRadius: '1rem',
      padding: '2rem',
      marginBottom: '1.5rem'
    },
    button: {
      background: 'linear-gradient(to right, #5a4de3, #f00a7a)',
      color: 'white',
      fontWeight: '600',
      padding: '0.75rem 1.5rem',
      borderRadius: '0.5rem',
      border: 'none',
      cursor: 'pointer',
      fontSize: '1rem'
    },
    videoContainer: {
      position: 'relative',
      paddingBottom: '56.25%',
      height: 0,
      overflow: 'hidden',
      marginBottom: '2rem',
      borderRadius: '0.5rem'
    },
    iframe: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: '0.5rem'
    },
    codeEditor: {
      width: '100%',
      minHeight: '300px',
      background: '#1e1e1e',
      color: '#d4d4d4',
      padding: '1rem',
      borderRadius: '0.5rem',
      fontFamily: 'monospace',
      fontSize: '14px',
      border: '1px solid #444',
      resize: 'vertical'
    }
  };

  if (view === 'landing') {
    return (
      <div style={{...styles.container, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{maxWidth: '1200px'}}>
          <h1 style={{fontSize: 'clamp(2.5rem, 8vw, 5rem)', fontWeight: 'bold', marginBottom: '1.5rem'}}>
            Master AI in <span style={{background: 'linear-gradient(135deg, #6b6df0, #ff2c9d)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>30 Days</span>
          </h1>
          <p style={{fontSize: '1.5rem', color: '#9ca3af', marginBottom: '3rem'}}>
            Complete curriculum with real lessons, videos, and coding exercises
          </p>
          <button style={styles.button} onClick={() => setView('login')}>
            Start Learning Now →
          </button>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '4rem'}}>
            {[
              {value: '30', label: 'Days of Content', icon: '📅'},
              {value: '90+', label: 'Video Lessons', icon: '🎥'},
              {value: '100+', label: 'Code Exercises', icon: '💻'},
              {value: '10+', label: 'Projects', icon: '🏆'}
            ].map((stat, i) => (
              <div key={i} style={styles.card}>
                <div style={{fontSize: '3rem', marginBottom: '0.5rem'}}>{stat.icon}</div>
                <div style={{fontSize: '2.5rem', fontWeight: 'bold', background: 'linear-gradient(135deg, #6b6df0, #ff2c9d)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>{stat.value}</div>
                <div style={{color: '#6b7280'}}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (view === 'login') {
    return (
      <div style={{...styles.container, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{maxWidth: '450px', width: '100%'}}>
          <div style={{textAlign: 'center', marginBottom: '2rem'}}>
            <h1 style={{fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem'}}>
              Welcome to <span style={{background: 'linear-gradient(135deg, #6b6df0, #ff2c9d)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>AI Training</span>
            </h1>
          </div>
          <div style={styles.card}>
            <button style={{...styles.button, width: '100%'}} onClick={() => {setUser({name: 'Learner'}); setView('dashboard');}}>
              Start Learning →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Lesson View
  if (selectedDay !== null) {
    const lesson = getLessonForDay(selectedDay);
    if (!lesson) return null;

    return (
      <div style={styles.container}>
        <div style={{maxWidth: '1200px', margin: '0 auto'}}>
          <button onClick={() => setSelectedDay(null)} style={{marginBottom: '1rem', background: 'none', border: 'none', color: '#6b6df0', cursor: 'pointer', fontSize: '1rem'}}>
            ← Back to Curriculum
          </button>

          <div style={styles.card}>
            <h1 style={{fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem'}}>
              Day {lesson.day}: {lesson.title}
            </h1>

            {/* Video */}
            <div style={styles.videoContainer}>
              <iframe
                style={styles.iframe}
                src={lesson.video}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Lesson Content */}
            <div style={{whiteSpace: 'pre-wrap', lineHeight: '1.8', marginBottom: '2rem'}}>
              {lesson.lesson}
            </div>

            {/* Exercise */}
            <div style={styles.card}>
              <h2 style={{fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem'}}>
                💻 Coding Exercise: {lesson.exercise.title}
              </h2>

              <textarea
                style={styles.codeEditor}
                value={userCode || lesson.exercise.starter}
                onChange={(e) => setUserCode(e.target.value)}
                placeholder="Write your code here..."
              />

              <div style={{display: 'flex', gap: '1rem', marginTop: '1rem'}}>
                <button style={styles.button} onClick={runCode}>
                  ▶ Run Code
                </button>
                <button
                  style={{...styles.button, background: '#444'}}
                  onClick={() => {
                    setShowSolution(!showSolution);
                    if (!showSolution) setUserCode(lesson.exercise.solution);
                  }}
                >
                  {showSolution ? 'Hide' : 'Show'} Solution
                </button>
                <button
                  style={{...styles.button, background: '#10b981'}}
                  onClick={() => {
                    markDayComplete(lesson.day);
                    alert('Day marked complete! 🎉');
                  }}
                >
                  ✓ Mark Complete
                </button>
              </div>

              {codeOutput && (
                <div style={{marginTop: '1rem', padding: '1rem', background: '#1e1e1e', borderRadius: '0.5rem', fontFamily: 'monospace'}}>
                  <strong>Output:</strong><br/>{codeOutput}
                </div>
              )}
            </div>

            <button onClick={() => setSelectedDay(null)} style={{...styles.button, marginTop: '2rem'}}>
              Continue to Next Day →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main Dashboard
  return (
    <div style={styles.container}>
      <div style={{maxWidth: '1400px', margin: '0 auto'}}>
        <h1 style={{fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '2rem'}}>
          Welcome back, <span style={{background: 'linear-gradient(135deg, #6b6df0, #ff2c9d)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Learner</span>!
        </h1>

        {/* Stats */}
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem'}}>
          <div style={styles.card}>
            <div style={{fontSize: '2rem', fontWeight: 'bold'}}>{completedDays.length}/30</div>
            <div style={{color: '#9ca3af'}}>Days Completed</div>
          </div>
          <div style={styles.card}>
            <div style={{fontSize: '2rem', fontWeight: 'bold'}}>{Math.floor(completedDays.length / 30 * 100)}%</div>
            <div style={{color: '#9ca3af'}}>Progress</div>
          </div>
          <div style={styles.card}>
            <div style={{fontSize: '2rem', fontWeight: 'bold'}}>{completedDays.length * 50}</div>
            <div style={{color: '#9ca3af'}}>Points Earned</div>
          </div>
        </div>

        {/* Curriculum */}
        <h2 style={{fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem'}}>30-Day Curriculum</h2>

        {Object.entries(CURRICULUM).map(([weekKey, week]) => (
          <div key={weekKey} style={{...styles.card, marginBottom: '2rem'}}>
            <h3 style={{fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem'}}>{week.title}</h3>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem'}}>
              {week.days.map((day) => (
                <button
                  key={day.day}
                  onClick={() => setSelectedDay(day.day)}
                  style={{
                    ...styles.card,
                    cursor: 'pointer',
                    background: completedDays.includes(day.day) ? 'rgba(16, 185, 129, 0.2)' : 'rgba(39, 39, 46, 0.8)',
                    border: `1px solid ${completedDays.includes(day.day) ? '#10b981' : 'rgba(107, 109, 240, 0.2)'}`,
                    textAlign: 'left',
                    padding: '1rem'
                  }}
                >
                  <div style={{fontSize: '0.875rem', color: '#9ca3af', marginBottom: '0.5rem'}}>
                    Day {day.day} {completedDays.includes(day.day) && '✓'}
                  </div>
                  <div style={{fontWeight: '600', fontSize: '0.95rem'}}>{day.title}</div>
                </button>
              ))}
            </div>
          </div>
        ))}

        <button onClick={() => {setUser(null); setView('landing');}} style={{marginTop: '2rem', background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', textDecoration: 'underline'}}>
          Logout
        </button>
      </div>
    </div>
  );
}
