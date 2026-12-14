# To-Do List Web App

A dynamic and interactive To-Do List application built with vanilla JavaScript, HTML, and CSS. This project demonstrates fundamental web development concepts including DOM manipulation, event handling, and local storage.

## 🎯 Project Overview

**Task 2: Web Development Internship - Build a To-Do List Web App**

This is a front-end only application that allows users to:
- Add new tasks
- Mark tasks as complete/incomplete
- Delete individual tasks
- Filter tasks (All, Active, Completed)
- Clear all completed tasks
- Persist data using localStorage

## 🚀 Features

- **Add Tasks**: Enter a task and click "Add Task" or press Enter
- **Complete Tasks**: Click the checkbox to toggle task completion status
- **Delete Tasks**: Remove individual tasks with the delete button
- **Filter Tasks**: View all tasks, only active tasks, or only completed tasks
- **Task Counter**: See the number of tasks based on the current filter
- **Clear Completed**: Remove all completed tasks at once
- **Data Persistence**: Tasks are saved to localStorage and persist across browser sessions
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Smooth Animations**: Engaging UI with modern animations and transitions

## 🛠️ Technologies Used

- **HTML5**: Semantic markup for structure
- **CSS3**: Modern styling with flexbox, gradients, and animations
- **JavaScript (ES6)**: Vanilla JavaScript with modern features
  - Arrow functions
  - Template literals
  - Array methods (filter, find, forEach)
  - const/let declarations
  - Local storage API

## 📁 File Structure

```
vel_task-2/
│
├── index.html          # Main HTML structure
├── style.css           # CSS styling and animations
├── script.js           # JavaScript functionality
└── README.md          # Project documentation
```

## 🎨 Key Concepts Demonstrated

### 1. DOM Manipulation
- Selecting elements using `getElementById`, `querySelector`
- Creating elements dynamically with `createElement`
- Modifying element properties and classes
- Appending and removing elements from the DOM

### 2. Event Listeners
- Click events on buttons
- Keyboard events (Enter key)
- Event delegation (commented alternative approach included)

### 3. JavaScript ES6 Features
- Arrow functions for concise syntax
- const and let for proper scoping
- Array methods (filter, find, forEach)
- Template literals for dynamic strings

### 4. Dynamic UI Updates
- Real-time task rendering without page reload
- Instant UI feedback on user actions
- Smooth animations and transitions

### 5. Data Persistence
- Using localStorage to save tasks
- Loading tasks on page load
- Maintaining state across sessions

## 🎯 How to Use

1. **Open the Application**
   - Simply open `index.html` in any modern web browser
   - Or use a local server like Live Server in VS Code

2. **Add a Task**
   - Type your task in the input field
   - Click "Add Task" button or press Enter

3. **Complete a Task**
   - Click the circular checkbox next to a task
   - The task will show as completed with a strikethrough

4. **Delete a Task**
   - Hover over a task to reveal the delete button
   - Click "Delete" to remove the task

5. **Filter Tasks**
   - Click "All" to see all tasks
   - Click "Active" to see only incomplete tasks
   - Click "Completed" to see only completed tasks

6. **Clear Completed Tasks**
   - Click "Clear Completed" to remove all completed tasks at once

## 📝 Interview Questions Answers

### 1. How do you select elements in the DOM?
You can select elements using:
- `document.getElementById('id')` - Select by ID
- `document.querySelector('.class')` - Select first matching element
- `document.querySelectorAll('.class')` - Select all matching elements
- `document.getElementsByClassName('class')` - Select by class name
- `document.getElementsByTagName('tag')` - Select by tag name

### 2. What are event listeners?
Event listeners are functions that wait for and respond to specific events (like clicks, key presses, etc.) on HTML elements. They're added using `element.addEventListener('event', callback)`.

### 3. Explain event delegation
Event delegation is a technique where you attach a single event listener to a parent element instead of multiple listeners to child elements. The listener uses event bubbling to catch events from child elements. This is more efficient and handles dynamically added elements automatically.

### 4. How do you prevent default behavior in JS?
Use `event.preventDefault()` in the event handler. This prevents the browser's default action for that event (e.g., preventing form submission or link navigation).

### 5. What is the difference between var, let, and const?
- **var**: Function-scoped, can be redeclared, hoisted
- **let**: Block-scoped, cannot be redeclared, not hoisted in the same way
- **const**: Block-scoped, cannot be reassigned or redeclared, must be initialized

### 6. How does bubbling and capturing work in events?
- **Capturing (Capture Phase)**: Event travels from root to target element
- **Bubbling (Bubble Phase)**: Event travels from target element back to root
- By default, event listeners trigger during bubbling phase
- You can specify capture phase with `addEventListener('click', handler, true)`

### 7. How do you add and remove classes in JS?
- `element.classList.add('className')` - Add a class
- `element.classList.remove('className')` - Remove a class
- `element.classList.toggle('className')` - Toggle a class
- `element.classList.contains('className')` - Check if class exists

### 8. What is closure in JavaScript?
A closure is a function that has access to variables from its outer (enclosing) function's scope, even after the outer function has finished executing. Closures allow for data privacy and creating function factories.

### 9. Explain arrow functions
Arrow functions are a shorter syntax for writing functions:
```javascript
// Traditional function
function add(a, b) { return a + b; }

// Arrow function
const add = (a, b) => a + b;
```
Key differences: No own `this`, cannot be used as constructors, more concise syntax.

### 10. What is the difference between == and ===?
- **==** (Equality): Compares values with type coercion (converts types if needed)
- **===** (Strict Equality): Compares values AND types without coercion
- Example: `'5' == 5` is true, but `'5' === 5` is false

## 🎨 Code Highlights

- **Clean Code**: Well-structured and commented code
- **Modern CSS**: Flexbox layout, gradients, animations
- **ES6 JavaScript**: Arrow functions, const/let, template literals
- **Accessibility**: Semantic HTML and clear visual feedback
- **Responsive**: Mobile-friendly design
- **Performance**: Efficient DOM updates and event handling

## 🔧 Browser Compatibility

Works on all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📚 Learning Outcomes

This project demonstrates proficiency in:
- DOM manipulation and traversal
- Event handling and delegation
- Modern JavaScript (ES6+)
- CSS animations and transitions
- Local storage API
- Responsive web design
- Clean code practices

## 🤝 Acknowledgments

Created as part of the Web Development Internship program by Elevate AI Labs.

---

**Note**: This is a front-end only application. No backend or database is required. All data is stored in the browser's localStorage.
