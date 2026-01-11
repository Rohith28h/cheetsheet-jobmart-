import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import NavigationHeader from '../../components/ui/NavigationHeader';
import CodeBlock from './components/CodeBlock';
import RelatedSheets from './components/RelatedSheets';
import Icon from '../../components/AppIcon';
import { cn } from '../../utils/cn';

const IndividualCheatSheetPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('');

  // Mock data for cheat sheets with comprehensive programming basics
  const cheatSheets = {
    'python-basics': {
      id: 'python-basics',
      title: 'Python Basics',
      category: 'Python',
      categoryColor: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      description: 'Essential Python syntax, data structures, and common patterns for rapid development',
      tags: ['Syntax', 'Data Structures', 'Functions', 'OOP'],
      lastUpdated: '2026-01-05',
      difficulty: 'Beginner',
      views: 45230,
      rating: 4.8,
      sections: [
        {
          id: 'variables',
          title: 'Variables & Data Types',
          content: [
            {
              subtitle: 'Basic Variables',
              description: 'Python uses dynamic typing - no need to declare variable types',
              code: `# Numbers
age = 25
price = 19.99
complex_num = 3 + 4j

# Strings
name = "Alice"
message = 'Hello World'
multiline = """This is a multiline string"""

# Boolean
is_active = True
is_valid = False

# None type
result = None`,
              language: 'python'
            },
            {
              subtitle: 'Type Conversion',
              description: 'Convert between different data types',
              code: `# String to int/float
num = int("42")
price = float("19.99")

# Number to string
text = str(100)

# Type checking
type(42)        # <class 'int'>
type(3.14)      # <class 'float'>
type("hello")   # <class 'str'>
isinstance(42, int)  # True`,
              language: 'python'
            }
          ]
        },
        {
          id: 'data-structures',
          title: 'Data Structures',
          content: [
            {
              subtitle: 'Lists',
              description: 'Ordered, mutable collections',
              code: `# Creating lists
fruits = ["apple", "banana", "cherry"]
numbers = [1, 2, 3, 4, 5]
mixed = [1, "hello", True, 3.14]

# List operations
fruits.append("orange")      # Add to end
fruits.insert(0, "mango")    # Insert at index
fruits.remove("banana")      # Remove by value
popped = fruits.pop()        # Remove and return last

# List slicing
fruits[0]       # First element
fruits[-1]      # Last element
fruits[1:3]     # Elements 1 to 2
fruits[:2]      # First 2 elements
fruits[2:]      # From index 2 to end`,
              language: 'python'
            },
            {
              subtitle: 'Dictionaries',
              description: 'Key-value pairs for fast lookups',
              code: `# Creating dictionaries
person = {
    "name": "Alice",
    "age": 30,
    "city": "New York"
}

# Accessing values
name = person["name"]
age = person.get("age", 0)  # With default

# Modifying
person["email"] = "alice@example.com"
person.update({"phone": "123-456"})

# Dictionary methods
person.keys()      # All keys
person.values()    # All values
person.items()     # Key-value pairs`,
              language: 'python'
            }
          ]
        },
        {
          id: 'control-flow',
          title: 'Control Flow',
          content: [
            {
              subtitle: 'If Statements',
              description: 'Conditional execution',
              code: `# Basic if-else
age = 18
if age >= 18:
    print("Adult")
else:
    print("Minor")

# If-elif-else
score = 85
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"

# Ternary operator
status = "Adult" if age >= 18 else "Minor"`,
              language: 'python'
            },
            {
              subtitle: 'Loops',
              description: 'Iteration patterns',
              code: `# For loop
for i in range(5):
    print(i)  # 0, 1, 2, 3, 4

# Loop through list
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)

# Loop with index
for index, fruit in enumerate(fruits):
    print(f"{index}: {fruit}")

# While loop
count = 0
while count < 5:
    print(count)
    count += 1

# Break and continue
for i in range(10):
    if i == 3:
        continue  # Skip 3
    if i == 7:
        break     # Stop at 7
    print(i)`,
              language: 'python'
            }
          ]
        },
        {
          id: 'functions',
          title: 'Functions',
          content: [
            {
              subtitle: 'Function Basics',
              description: 'Defining and calling functions',
              code: `# Basic function
def greet(name):
    return f"Hello, {name}!"

result = greet("Alice")

# Default parameters
def power(base, exponent=2):
    return base ** exponent

power(3)      # 9 (uses default)
power(3, 3)   # 27

# Multiple return values
def get_stats(numbers):
    return min(numbers), max(numbers), sum(numbers)

min_val, max_val, total = get_stats([1, 2, 3, 4, 5])

# *args and **kwargs
def sum_all(*args):
    return sum(args)

def print_info(**kwargs):
    for key, value in kwargs.items():
        print(f"{key}: {value}")

sum_all(1, 2, 3, 4)  # 10
print_info(name="Alice", age=30)`,
              language: 'python'
            },
            {
              subtitle: 'Lambda Functions',
              description: 'Anonymous inline functions',
              code: `# Basic lambda
square = lambda x: x ** 2
square(5)  # 25

# Lambda with multiple arguments
add = lambda a, b: a + b
add(3, 4)  # 7

# Lambda in sorting
students = [('Alice', 85), ('Bob', 92), ('Charlie', 78)]
students.sort(key=lambda x: x[1])  # Sort by grade

# Lambda with map/filter
numbers = [1, 2, 3, 4, 5]
squared = list(map(lambda x: x**2, numbers))
evens = list(filter(lambda x: x % 2 == 0, numbers))`,
              language: 'python'
            }
          ]
        },
        {
          id: 'classes',
          title: 'Object-Oriented Programming',
          content: [
            {
              subtitle: 'Classes and Objects',
              description: 'Define classes and create instances',
              code: `# Basic class
class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age
    
    def greet(self):
        return f"Hello, I'm {self.name}"
    
    def birthday(self):
        self.age += 1

# Create instance
person = Person("Alice", 30)
print(person.greet())  # "Hello, I'm Alice"
person.birthday()
print(person.age)      # 31`,
              language: 'python'
            },
            {
              subtitle: 'Inheritance',
              description: 'Extend classes with inheritance',
              code: `# Parent class
class Animal:
    def __init__(self, name):
        self.name = name
    
    def speak(self):
        pass

# Child classes
class Dog(Animal):
    def speak(self):
        return f"{self.name} says Woof!"

class Cat(Animal):
    def speak(self):
        return f"{self.name} says Meow!"

# Usage
dog = Dog("Buddy")
cat = Cat("Whiskers")
print(dog.speak())  # "Buddy says Woof!"
print(cat.speak())  # "Whiskers says Meow!"`,
              language: 'python'
            }
          ]
        },
        {
          id: 'comprehensions',
          title: 'List & Dict Comprehensions',
          content: [
            {
              subtitle: 'List Comprehensions',
              description: 'Concise way to create lists',
              code: `# Basic list comprehension
squares = [x**2 for x in range(10)]
# [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]

# With condition
evens = [x for x in range(20) if x % 2 == 0]
# [0, 2, 4, 6, 8, 10, 12, 14, 16, 18]

# Nested comprehension
matrix = [[i*j for j in range(3)] for i in range(3)]
# [[0, 0, 0], [0, 1, 2], [0, 2, 4]]

# String manipulation
words = ["hello", "world", "python"]
upper_words = [word.upper() for word in words]
# ['HELLO', 'WORLD', 'PYTHON']`,
              language: 'python'
            },
            {
              subtitle: 'Dictionary Comprehensions',
              description: 'Create dictionaries efficiently',
              code: `# Basic dict comprehension
squares_dict = {x: x**2 for x in range(6)}
# {0: 0, 1: 1, 2: 4, 3: 9, 4: 16, 5: 25}

# From two lists
keys = ['a', 'b', 'c']
values = [1, 2, 3]
my_dict = {k: v for k, v in zip(keys, values)}
# {'a': 1, 'b': 2, 'c': 3}

# With condition
even_squares = {x: x**2 for x in range(10) if x % 2 == 0}
# {0: 0, 2: 4, 4: 16, 6: 36, 8: 64}`,
              language: 'python'
            }
          ]
        },
        {
          id: 'type-annotations',
          title: 'Type Annotations & Hints',
          content: [
            {
              subtitle: 'Basic Type Annotations',
              description: 'Type hints for variables and functions (Python 3.5+)',
              code: `# Variable type hints
name: str = "Alice"
age: int = 30
price: float = 19.99
is_active: bool = True

# Function type hints
def greet(name: str) -> str:
    return f"Hello, {name}!"

def add(a: int, b: int) -> int:
    return a + b

# Optional types
from typing import Optional

def find_user(user_id: int) -> Optional[str]:
    if user_id > 0:
        return f"User {user_id}"
    return None

# List and dict type hints
from typing import List, Dict

def process_numbers(numbers: List[int]) -> List[int]:
    return [n * 2 for n in numbers]

def get_user_data() -> Dict[str, str]:
    return {"name": "Alice", "email": "alice@example.com"}`,
              language: 'python'
            },
            {
              subtitle: 'Advanced Type Hints',
              description: 'Union types, generics, and more',
              code: `from typing import Union, Any, Callable, Tuple

# Union types
def process(value: Union[int, str]) -> str:
    return str(value)

# Type aliases
from typing import TypeAlias
UserId: TypeAlias = int
UserName: TypeAlias = str

def get_user(id: UserId) -> UserName:
    return f"User {id}"

# Callable types
def apply_operation(
    func: Callable[[int, int], int],
    a: int,
    b: int
) -> int:
    return func(a, b)

# Tuple types
def get_coordinates() -> Tuple[float, float]:
    return (10.5, 20.3)

# Generic types
from typing import TypeVar, Generic

T = TypeVar('T')

class Box(Generic[T]):
    def __init__(self, value: T):
        self.value = value

# Usage
string_box = Box[str]("hello")
int_box = Box[int](42)`,
              language: 'python'
            }
          ]
        },
        {
          id: 'advanced-features',
          title: 'Advanced Python Features',
          content: [
            {
              subtitle: 'Decorators',
              description: 'Modify or extend function behavior',
              code: `# Basic decorator
def my_decorator(func):
    def wrapper():
        print("Before function call")
        func()
        print("After function call")
    return wrapper

@my_decorator
def say_hello():
    print("Hello!")

say_hello()
# Output:
# Before function call
# Hello!
# After function call

# Decorator with arguments
def repeat(times):
    def decorator(func):
        def wrapper(*args, **kwargs):
            for _ in range(times):
                func(*args, **kwargs)
        return wrapper
    return decorator

@repeat(3)
def greet(name):
    print(f"Hello, {name}!")

greet("Alice")
# Output: (3 times)
# Hello, Alice!

# Built-in decorators
class MyClass:
    @staticmethod
    def static_method():
        return "Static method"
    
    @classmethod
    def class_method(cls):
        return f"Class method of {cls.__name__}"
    
    @property
    def value(self):
        return self._value
    
    @value.setter
    def value(self, val):
        self._value = val`,
              language: 'python'
            },
            {
              subtitle: 'Context Managers',
              description: 'Resource management with with statements',
              code: `# Using context managers
with open('file.txt', 'r') as f:
    content = f.read()
# File automatically closed

# Custom context manager
class FileManager:
    def __init__(self, filename, mode):
        self.filename = filename
        self.mode = mode
        self.file = None
    
    def __enter__(self):
        self.file = open(self.filename, self.mode)
        return self.file
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        if self.file:
            self.file.close()

# Usage
with FileManager('data.txt', 'w') as f:
    f.write('Hello, World!')

# Using contextlib
from contextlib import contextmanager

@contextmanager
def file_manager(filename, mode):
    file = open(filename, mode)
    try:
        yield file
    finally:
        file.close()

with file_manager('data.txt', 'r') as f:
    content = f.read()`,
              language: 'python'
            },
            {
              subtitle: 'Generators & Iterators',
              description: 'Memory-efficient iteration',
              code: `# Generator function
def countdown(n):
    while n > 0:
        yield n
        n -= 1

for num in countdown(5):
    print(num)  # 5, 4, 3, 2, 1

# Generator expression
squares = (x**2 for x in range(10))
for square in squares:
    print(square)

# Iterator protocol
class CountUp:
    def __init__(self, max):
        self.max = max
        self.current = 0
    
    def __iter__(self):
        return self
    
    def __next__(self):
        if self.current < self.max:
            self.current += 1
            return self.current
        raise StopIteration

counter = CountUp(5)
for num in counter:
    print(num)  # 1, 2, 3, 4, 5`,
              language: 'python'
            }
          ]
        }
      ]
    },
    'javascript-basics': {
      id: 'javascript-basics',
      title: 'JavaScript Essentials',
      category: 'JavaScript',
      categoryColor: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
      description: 'Modern JavaScript features, async patterns, and essential DOM manipulation',
      tags: ['ES6+', 'Async', 'DOM', 'Functions'],
      lastUpdated: '2026-01-04',
      difficulty: 'Intermediate',
      views: 52100,
      rating: 4.9,
      sections: [
        {
          id: 'variables',
          title: 'Variables & Scope',
          content: [
            {
              subtitle: 'Variable Declarations',
              description: 'let, const, and var differences',
              code: `// const - cannot be reassigned
const PI = 3.14159;
const user = { name: "Alice" };

// let - block-scoped, can be reassigned
let count = 0;
count = 1;

// var - function-scoped (avoid in modern JS)
var oldStyle = "legacy";

// Destructuring
const person = { name: "Bob", age: 30 };
const { name, age } = person;

const colors = ["red", "green", "blue"];
const [first, second] = colors;`,
              language: 'javascript'
            },
            {
              subtitle: 'Data Types',
              description: 'Primitive and reference types',
              code: `// Primitives
const str = "hello";
const num = 42;
const bool = true;
const nothing = null;
const notDefined = undefined;
const sym = Symbol("unique");
const bigNum = 9007199254740991n;

// Objects
const obj = { key: "value" };
const arr = [1, 2, 3];
const func = () => {};

// Type checking
typeof "hello"    // "string"
typeof 42         // "number"
typeof true       // "boolean"
Array.isArray([]) // true`,
              language: 'javascript'
            }
          ]
        },
        {
          id: 'functions',
          title: 'Functions',
          content: [
            {
              subtitle: 'Arrow Functions',
              description: 'Modern function syntax',
              code: `// Traditional function
function add(a, b) {
  return a + b;
}

// Arrow function
const add = (a, b) => a + b;

// Multiple lines
const multiply = (a, b) => {
  const result = a * b;
  return result;
};

// Single parameter (no parentheses)
const square = x => x * x;

// No parameters
const greet = () => "Hello!";

// Array methods with arrows
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
const evens = numbers.filter(n => n % 2 === 0);
const sum = numbers.reduce((acc, n) => acc + n, 0);`,
              language: 'javascript'
            }
          ]
        },
        {
          id: 'async',
          title: 'Async Programming',
          content: [
            {
              subtitle: 'Promises & Async/Await',
              description: 'Handle asynchronous operations',
              code: `// Promise
const fetchData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: "Success!" });
    }, 1000);
  });
};

// Using .then()
fetchData()
  .then(result => console.log(result))
  .catch(error => console.error(error));

// Async/await
async function getData() {
  try {
    const result = await fetchData();
    console.log(result);
  } catch (error) {
    console.error(error);
  }
}

// Multiple async operations
async function fetchAll() {
  const [users, posts] = await Promise.all([
    fetch('/api/users'),
    fetch('/api/posts')
  ]);
  return { users, posts };
}`,
              language: 'javascript'
            }
          ]
        },
        {
          id: 'array-methods',
          title: 'Array Methods',
          content: [
            {
              subtitle: 'Common Array Operations',
              description: 'Essential array manipulation methods',
              code: `const numbers = [1, 2, 3, 4, 5];

// map - transform each element
const doubled = numbers.map(n => n * 2);
// [2, 4, 6, 8, 10]

// filter - select elements
const evens = numbers.filter(n => n % 2 === 0);
// [2, 4]

// reduce - accumulate to single value
const sum = numbers.reduce((acc, n) => acc + n, 0);
// 15

// find - first matching element
const found = numbers.find(n => n > 3);
// 4

// some - test if any match
const hasEven = numbers.some(n => n % 2 === 0);
// true

// every - test if all match
const allPositive = numbers.every(n => n > 0);
// true

// includes - check existence
numbers.includes(3);  // true`,
              language: 'javascript'
            },
            {
              subtitle: 'Advanced Array Methods',
              description: 'More powerful array operations',
              code: `const numbers = [1, 2, 3, 4, 5];

// flatMap - map and flatten
const nested = [[1, 2], [3, 4]];
const flattened = nested.flatMap(arr => arr);
// [1, 2, 3, 4]

// sort - arrange elements
const unsorted = [3, 1, 4, 1, 5];
unsorted.sort((a, b) => a - b);  // [1, 1, 3, 4, 5]

// slice - extract portion
const sliced = numbers.slice(1, 4);  // [2, 3, 4]

// splice - modify array
const arr = [1, 2, 3, 4, 5];
arr.splice(2, 1, 99);  // [1, 2, 99, 4, 5]

// concat - merge arrays
const arr1 = [1, 2];
const arr2 = [3, 4];
const merged = arr1.concat(arr2);  // [1, 2, 3, 4]`,
              language: 'javascript'
            }
          ]
        },
        {
          id: 'objects',
          title: 'Objects & Destructuring',
          content: [
            {
              subtitle: 'Object Basics',
              description: 'Working with JavaScript objects',
              code: `// Creating objects
const person = {
  name: 'Alice',
  age: 30,
  city: 'New York'
};

// Accessing properties
person.name;        // 'Alice'
person['age'];      // 30

// Adding/modifying properties
person.email = 'alice@example.com';
person.age = 31;

// Object methods
const user = {
  name: 'Bob',
  greet() {
    return "Hello, I'm " + this.name;
  }
};

// Object.keys/values/entries
Object.keys(person);    // ['name', 'age', 'city', 'email']
Object.values(person);  // ['Alice', 31, 'New York', 'alice@example.com']
Object.entries(person); // [['name', 'Alice'], ...]`,
              language: 'javascript'
            },
            {
              subtitle: 'Destructuring',
              description: 'Extract values from objects and arrays',
              code: `// Object destructuring
const person = { name: 'Alice', age: 30, city: 'NYC' };
const { name, age } = person;

// With default values
const { name, country = 'USA' } = person;

// Renaming variables
const { name: userName, age: userAge } = person;

// Array destructuring
const colors = ['red', 'green', 'blue'];
const [first, second] = colors;

// Skip elements
const [, , third] = colors;  // 'blue'

// Rest operator
const [head, ...tail] = colors;
// head: 'red', tail: ['green', 'blue']

// Nested destructuring
const user = { name: 'Bob', address: { city: 'LA' } };
const { address: { city } } = user;`,
              language: 'javascript'
            }
          ]
        },
        {
          id: 'es6-features',
          title: 'ES6+ Features',
          content: [
            {
              subtitle: 'Template Literals',
              description: 'String interpolation and multi-line strings',
              code: `// String interpolation
const name = 'Alice';
const age = 30;
// Template literal syntax: \`Hello, I'm \${name} and I'm \${age} years old\`
const message = "Hello, I'm " + name + " and I'm " + age + " years old";

// Multi-line strings
// Template literal syntax:
// const html = \`
//   <div>
//     <h1>\${name}</h1>
//     <p>Age: \${age}</p>
//   </div>
// \`;

// Expression evaluation
const price = 19.99;
// Template literal: \`Total: $\${(price * 1.1).toFixed(2)}\`
const total = "Total: $" + (price * 1.1).toFixed(2);`,
              language: 'javascript'
            },
            {
              subtitle: 'Spread & Rest Operators',
              description: 'Expand and collect elements',
              code: `// Spread in arrays
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];  // [1,2,3,4,5,6]

// Spread in objects
const user = { name: 'Alice', age: 30 };
const updatedUser = { ...user, city: 'NYC' };

// Rest in function parameters
function sum(...numbers) {
  return numbers.reduce((acc, n) => acc + n, 0);
}
sum(1, 2, 3, 4);  // 10

// Rest in destructuring
const [first, ...rest] = [1, 2, 3, 4, 5];
// first: 1, rest: [2, 3, 4, 5]`,
              language: 'javascript'
            }
          ]
        },
        {
          id: 'classes',
          title: 'Classes & Object-Oriented Programming',
          content: [
            {
              subtitle: 'Class Basics',
              description: 'ES6 class syntax',
              code: `// Basic class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return "Hello, I'm " + this.name;
  }

  birthday() {
    this.age++;
  }
}

const person = new Person("Alice", 30);
console.log(person.greet());  // "Hello, I'm Alice"
person.birthday();
console.log(person.age);  // 31

// Class with getters and setters
class Rectangle {
  constructor(width, height) {
    this._width = width;
    this._height = height;
  }

  get area() {
    return this._width * this._height;
  }

  set width(value) {
    if (value > 0) {
      this._width = value;
    }
  }

  get width() {
    return this._width;
  }
}

const rect = new Rectangle(10, 5);
console.log(rect.area);  // 50`,
              language: 'javascript'
            },
            {
              subtitle: 'Inheritance & Super',
              description: 'Extend classes with inheritance',
              code: `// Base class
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return this.name + " makes a sound";
  }
}

// Derived class
class Dog extends Animal {
  constructor(name, breed) {
    super(name);  // Call parent constructor
    this.breed = breed;
  }

  speak() {
    return this.name + " says Woof!";
  }

  getInfo() {
    return this.name + " is a " + this.breed;
  }
}

const dog = new Dog("Buddy", "Golden Retriever");
console.log(dog.speak());  // "Buddy says Woof!"
console.log(dog.getInfo());  // "Buddy is a Golden Retriever"

// Static methods
class MathUtils {
  static add(a, b) {
    return a + b;
  }

  static multiply(a, b) {
    return a * b;
  }
}

console.log(MathUtils.add(5, 3));  // 8
console.log(MathUtils.multiply(4, 2));  // 8`,
              language: 'javascript'
            },
            {
              subtitle: 'Private Fields & Methods',
              description: 'Encapsulation with private members (ES2022)',
              code: `// Private fields
class BankAccount {
  #balance = 0;  // Private field

  constructor(initialBalance) {
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
    }
  }

  withdraw(amount) {
    if (amount > 0 && amount <= this.#balance) {
      this.#balance -= amount;
    }
  }

  getBalance() {
    return this.#balance;
  }

  // Private method
  #validateAmount(amount) {
    return amount > 0;
  }
}

const account = new BankAccount(100);
account.deposit(50);
console.log(account.getBalance());  // 150
// console.log(account.#balance);  // Error! Private field

// Private static fields
class Counter {
  static #count = 0;

  static increment() {
    Counter.#count++;
  }

  static getCount() {
    return Counter.#count;
  }
}`,
              language: 'javascript'
            }
          ]
        }
      ]
    },
    'typescript-basics': {
      id: 'typescript-basics',
      title: 'TypeScript Essentials',
      category: 'TypeScript',
      categoryColor: 'bg-blue-700/10 text-blue-800 border-blue-700/20',
      description: 'Type annotations, interfaces, generics, and advanced TypeScript patterns for type-safe JavaScript',
      tags: ['Types', 'Interfaces', 'Generics', 'Advanced Types'],
      lastUpdated: '2026-01-10',
      difficulty: 'Intermediate',
      views: 18670,
      rating: 4.9,
      sections: [
        {
          id: 'types',
          title: 'Basic Types & Annotations',
          content: [
            {
              subtitle: 'Primitive Types',
              description: 'Type annotations for basic JavaScript types',
              code: `// String
let name: string = "Alice";
let message: string = 'Hello, World!';

// Number
let age: number = 30;
let price: number = 19.99;

// Boolean
let isActive: boolean = true;
let isValid: boolean = false;

// Null and Undefined
let data: null = null;
let value: undefined = undefined;

// Any (avoid when possible)
let anything: any = "can be anything";
anything = 42;
anything = true;

// Unknown (safer than any)
let userInput: unknown = getUserInput();
if (typeof userInput === "string") {
  console.log(userInput.toUpperCase());
}`,
              language: 'typescript'
            },
            {
              subtitle: 'Arrays & Tuples',
              description: 'Typed arrays and fixed-length tuples',
              code: `// Array of numbers
let numbers: number[] = [1, 2, 3, 4, 5];
let scores: Array<number> = [95, 87, 92];

// Array of strings
let fruits: string[] = ["apple", "banana", "cherry"];

// Mixed array (union type)
let mixed: (string | number)[] = ["hello", 42, "world", 100];

// Tuple - fixed length with specific types
let person: [string, number] = ["Alice", 30];
let coordinates: [number, number, number] = [10, 20, 30];

// Named tuple
let user: [name: string, age: number, active: boolean] = ["Bob", 25, true];

// Readonly array
let readonlyNumbers: readonly number[] = [1, 2, 3];
// readonlyNumbers.push(4); // Error!`,
              language: 'typescript'
            },
            {
              subtitle: 'Type Inference',
              description: 'TypeScript automatically infers types when possible',
              code: `// Type inference - TypeScript knows this is a string
let name = "Alice";  // type: string

// Type inference for functions
function add(a: number, b: number) {
  return a + b;  // return type inferred as number
}

// Explicit return type
function multiply(a: number, b: number): number {
  return a * b;
}

// Void return type
function logMessage(msg: string): void {
  console.log(msg);
}

// Never return type (for functions that never return)
function throwError(message: string): never {
  throw new Error(message);
}`,
              language: 'typescript'
            }
          ]
        },
        {
          id: 'interfaces',
          title: 'Interfaces & Type Aliases',
          content: [
            {
              subtitle: 'Interface Basics',
              description: 'Define object shapes with interfaces',
              code: `// Basic interface
interface Person {
  name: string;
  age: number;
  email?: string;  // Optional property
}

// Using interface
const user: Person = {
  name: "Alice",
  age: 30,
  email: "alice@example.com"
};

// Interface with readonly
interface Point {
  readonly x: number;
  readonly y: number;
}

const point: Point = { x: 10, y: 20 };
// point.x = 30;  // Error! Readonly

// Interface with methods
interface Calculator {
  add(a: number, b: number): number;
  subtract(a: number, b: number): number;
}

const calc: Calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b
};`,
              language: 'typescript'
            },
            {
              subtitle: 'Extending Interfaces',
              description: 'Inherit and extend interface properties',
              code: `// Base interface
interface Animal {
  name: string;
  age: number;
}

// Extending interface
interface Dog extends Animal {
  breed: string;
  bark(): void;
}

const myDog: Dog = {
  name: "Buddy",
  age: 3,
  breed: "Golden Retriever",
  bark: () => console.log("Woof!")
};

// Multiple inheritance
interface Flyable {
  fly(): void;
}

interface Swimmable {
  swim(): void;
}

interface Duck extends Animal, Flyable, Swimmable {
  quack(): void;
}

// Interface with index signature
interface Dictionary {
  [key: string]: string;
}

const colors: Dictionary = {
  red: "#ff0000",
  green: "#00ff00",
  blue: "#0000ff"
};`,
              language: 'typescript'
            },
            {
              subtitle: 'Type Aliases',
              description: 'Create custom type names',
              code: `// Type alias for union
type ID = string | number;
let userId: ID = "abc123";
let productId: ID = 456;

// Type alias for object
type User = {
  id: ID;
  name: string;
  email: string;
};

// Type alias for function
type MathOperation = (a: number, b: number) => number;

const add: MathOperation = (a, b) => a + b;
const multiply: MathOperation = (a, b) => a * b;

// Type alias with generics
type Container<T> = {
  value: T;
  label: string;
};

const stringContainer: Container<string> = {
  value: "hello",
  label: "Greeting"
};

// Intersection types
type Employee = {
  name: string;
  id: number;
};

type Manager = Employee & {
  department: string;
  reports: Employee[];
};`,
              language: 'typescript'
            }
          ]
        },
        {
          id: 'unions',
          title: 'Union & Intersection Types',
          content: [
            {
              subtitle: 'Union Types',
              description: 'Values that can be one of several types',
              code: `// Union type
type Status = "pending" | "approved" | "rejected";
let currentStatus: Status = "pending";

// Union with different types
type ID = string | number;
function processId(id: ID) {
  if (typeof id === "string") {
    console.log(id.toUpperCase());
  } else {
    console.log(id.toFixed(2));
  }
}

// Union in function parameters
function formatValue(value: string | number): string {
  if (typeof value === "number") {
    return value.toFixed(2);
  }
  return value.toUpperCase();
}

// Discriminated unions
type Success = {
  status: "success";
  data: string;
};

type Error = {
  status: "error";
  message: string;
};

type Result = Success | Error;

function handleResult(result: Result) {
  if (result.status === "success") {
    console.log(result.data);  // TypeScript knows this is Success
  } else {
    console.log(result.message);  // TypeScript knows this is Error
  }
}`,
              language: 'typescript'
            },
            {
              subtitle: 'Intersection Types',
              description: 'Combine multiple types into one',
              code: `// Intersection type
type Person = {
  name: string;
  age: number;
};

type Employee = {
  employeeId: number;
  department: string;
};

type EmployeePerson = Person & Employee;

const worker: EmployeePerson = {
  name: "Alice",
  age: 30,
  employeeId: 12345,
  department: "Engineering"
};

// Intersection with interfaces
interface Flyable {
  fly(): void;
}

interface Swimmable {
  swim(): void;
}

type Duck = Flyable & Swimmable;

const duck: Duck = {
  fly: () => console.log("Flying"),
  swim: () => console.log("Swimming")
};`,
              language: 'typescript'
            }
          ]
        },
        {
          id: 'generics',
          title: 'Generics',
          content: [
            {
              subtitle: 'Generic Functions',
              description: 'Create reusable functions that work with multiple types',
              code: `// Generic function
function identity<T>(arg: T): T {
  return arg;
}

let output1 = identity<string>("hello");
let output2 = identity<number>(42);
let output3 = identity("world");  // Type inference

// Generic with constraints
interface Lengthwise {
  length: number;
}

function logLength<T extends Lengthwise>(arg: T): T {
  console.log(arg.length);
  return arg;
}

logLength("hello");  // OK - string has length
logLength([1, 2, 3]);  // OK - array has length
// logLength(42);  // Error - number doesn't have length

// Multiple generic parameters
function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

const result = pair<string, number>("Alice", 30);

// Generic with default type
function createArray<T = string>(length: number, value: T): T[] {
  return Array(length).fill(value);
}

const strings = createArray(3, "hello");
const numbers = createArray<number>(3, 0);`,
              language: 'typescript'
            },
            {
              subtitle: 'Generic Classes',
              description: 'Create reusable class definitions',
              code: `// Generic class
class Box<T> {
  private value: T;

  constructor(value: T) {
    this.value = value;
  }

  getValue(): T {
    return this.value;
  }

  setValue(value: T): void {
    this.value = value;
  }
}

const stringBox = new Box<string>("hello");
const numberBox = new Box<number>(42);

// Generic interface
interface Repository<T> {
  findById(id: number): T | undefined;
  save(entity: T): void;
  delete(id: number): void;
}

class UserRepository implements Repository<User> {
  findById(id: number): User | undefined {
    // Implementation
    return undefined;
  }

  save(entity: User): void {
    // Implementation
  }

  delete(id: number): void {
    // Implementation
  }
}`,
              language: 'typescript'
            },
            {
              subtitle: 'Generic Constraints',
              description: 'Limit generic types with constraints',
              code: `// Constraint with keyof
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const person = { name: "Alice", age: 30, city: "NYC" };
const name = getProperty(person, "name");  // string
const age = getProperty(person, "age");    // number
// const invalid = getProperty(person, "invalid");  // Error!

// Constraint with extends
interface HasId {
  id: number;
}

function updateEntity<T extends HasId>(entity: T, updates: Partial<T>): T {
  return { ...entity, ...updates };
}

const user = { id: 1, name: "Alice", age: 30 };
const updated = updateEntity(user, { age: 31 });

// Multiple constraints
function combine<T extends object, U extends object>(obj1: T, obj2: U): T & U {
  return { ...obj1, ...obj2 };
}`,
              language: 'typescript'
            }
          ]
        },
        {
          id: 'utility-types',
          title: 'Utility Types',
          content: [
            {
              subtitle: 'Common Utility Types',
              description: 'Built-in utility types for type manipulation',
              code: `interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

// Partial - makes all properties optional
type PartialUser = Partial<User>;
const partialUser: PartialUser = { name: "Alice" };

// Required - makes all properties required
type RequiredUser = Required<PartialUser>;

// Readonly - makes all properties readonly
type ReadonlyUser = Readonly<User>;
const readonlyUser: ReadonlyUser = {
  id: 1,
  name: "Alice",
  email: "alice@example.com",
  age: 30
};
// readonlyUser.name = "Bob";  // Error!

// Pick - select specific properties
type UserPreview = Pick<User, "id" | "name">;
const preview: UserPreview = { id: 1, name: "Alice" };

// Omit - exclude specific properties
type UserWithoutId = Omit<User, "id">;
const userWithoutId: UserWithoutId = {
  name: "Alice",
  email: "alice@example.com",
  age: 30
};

// Record - create object type with specific keys
type UserRoles = Record<string, boolean>;
const roles: UserRoles = {
  admin: true,
  editor: false,
  viewer: true
};`,
              language: 'typescript'
            },
            {
              subtitle: 'Advanced Utility Types',
              description: 'More complex type transformations',
              code: `// Extract - extract types from union
type T0 = Extract<"a" | "b" | "c", "a" | "f">;  // "a"
type T1 = Extract<string | number | boolean, number>;  // number

// Exclude - exclude types from union
type T2 = Exclude<"a" | "b" | "c", "a" | "f">;  // "b" | "c"
type T3 = Exclude<string | number | boolean, number>;  // string | boolean

// NonNullable - exclude null and undefined
type T4 = NonNullable<string | number | undefined | null>;  // string | number

// ReturnType - get return type of function
type T5 = ReturnType<() => string>;  // string
type T6 = ReturnType<(x: number) => number>;  // number

function getUser() {
  return { id: 1, name: "Alice" };
}
type UserReturn = ReturnType<typeof getUser>;  // { id: number; name: string }

// Parameters - get parameters type of function
type T7 = Parameters<(a: string, b: number) => void>;  // [string, number]

// InstanceType - get instance type of constructor
class User {
  constructor(public name: string) {}
}
type UserInstance = InstanceType<typeof User>;  // User`,
              language: 'typescript'
            }
          ]
        },
        {
          id: 'classes',
          title: 'Classes & OOP',
          content: [
            {
              subtitle: 'Class Basics',
              description: 'TypeScript classes with type annotations',
              code: `// Basic class
class Person {
  // Public properties
  public name: string;
  public age: number;

  // Private property
  private email: string;

  // Protected property
  protected id: number;

  // Constructor
  constructor(name: string, age: number, email: string) {
    this.name = name;
    this.age = age;
    this.email = email;
    this.id = Math.random();
  }

  // Public method
  public greet(): string {
    return "Hello, I'm " + this.name;
  }

  // Private method
  private getEmail(): string {
    return this.email;
  }
}

// Shorthand constructor (parameter properties)
class User {
  constructor(
    public name: string,
    public age: number,
    private email: string
  ) {}
}

const user = new User("Alice", 30, "alice@example.com");
console.log(user.name);  // OK
// console.log(user.email);  // Error! Private`,
              language: 'typescript'
            },
            {
              subtitle: 'Inheritance & Abstract Classes',
              description: 'Extend classes and create abstract base classes',
              code: `// Base class
class Animal {
  constructor(public name: string) {}

  move(distance: number = 0): void {
    console.log(this.name + " moved " + distance + "m");
  }
}

// Derived class
class Dog extends Animal {
  constructor(name: string, public breed: string) {
    super(name);
  }

  bark(): void {
    console.log("Woof!");
  }

  // Override method
  move(distance: number = 5): void {
    console.log("Running...");
    super.move(distance);
  }
}

// Abstract class
abstract class Shape {
  constructor(public color: string) {}

  abstract getArea(): number;

  getColor(): string {
    return this.color;
  }
}

class Circle extends Shape {
  constructor(color: string, public radius: number) {
    super(color);
  }

  getArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

// Interface implementation
interface Drawable {
  draw(): void;
}

class Rectangle implements Drawable {
  constructor(public width: number, public height: number) {}

  draw(): void {
    console.log("Drawing rectangle: " + this.width + "x" + this.height);
  }
}`,
              language: 'typescript'
            }
          ]
        },
        {
          id: 'functions',
          title: 'Functions & Function Types',
          content: [
            {
              subtitle: 'Function Types',
              description: 'Type annotations for functions',
              code: `// Function type annotation
function add(a: number, b: number): number {
  return a + b;
}

// Arrow function
const multiply = (a: number, b: number): number => {
  return a * b;
};

// Function type
type MathOperation = (a: number, b: number) => number;

const subtract: MathOperation = (a, b) => a - b;

// Optional parameters
function greet(name: string, title?: string): string {
  if (title) {
    return "Hello, " + title + " " + name;
  }
  return "Hello, " + name;
}

// Default parameters
function createUser(name: string, age: number = 18): User {
  return { name, age };
}

// Rest parameters
function sum(...numbers: number[]): number {
  return numbers.reduce((acc, n) => acc + n, 0);
}

// Function overloads
function format(value: string): string;
function format(value: number): string;
function format(value: string | number): string {
  if (typeof value === "number") {
    return value.toFixed(2);
  }
  return value.toUpperCase();
}`,
              language: 'typescript'
            },
            {
              subtitle: 'Async Functions',
              description: 'Type annotations for asynchronous operations',
              code: `// Promise return type
function fetchUser(id: number): Promise<User> {
  return fetch("/api/users/" + id)
    .then(response => response.json());
}

// Async/await
async function getUser(id: number): Promise<User> {
  const response = await fetch("/api/users/" + id);
  return response.json();
}

// Async function type
type AsyncOperation<T> = () => Promise<T>;

const fetchData: AsyncOperation<User[]> = async () => {
  const response = await fetch("/api/users");
  return response.json();
};

// Error handling
async function safeFetch(url: string): Promise<string | null> {
  try {
    const response = await fetch(url);
    return await response.text();
  } catch (error) {
    console.error("Fetch failed:", error);
    return null;
  }
}`,
              language: 'typescript'
            }
          ]
        },
        {
          id: 'advanced',
          title: 'Advanced Types',
          content: [
            {
              subtitle: 'Conditional Types',
              description: 'Types that depend on conditions',
              code: `// Basic conditional type
type IsArray<T> = T extends any[] ? true : false;
type T1 = IsArray<string[]>;  // true
type T2 = IsArray<string>;    // false

// Conditional type with infer
type Flatten<T> = T extends (infer U)[] ? U : T;
type T3 = Flatten<string[]>;  // string
type T4 = Flatten<number>;    // number

// Extract array element type
type ArrayElement<T> = T extends (infer U)[] ? U : never;
type T5 = ArrayElement<string[]>;  // string
type T6 = ArrayElement<number[]>;  // number

// Function return type extraction
type FunctionReturnType<T> = T extends (...args: any[]) => infer R ? R : never;
type T7 = FunctionReturnType<() => string>;  // string

// Non-nullable type
type NonNullable<T> = T extends null | undefined ? never : T;
type T8 = NonNullable<string | null>;  // string`,
              language: 'typescript'
            },
            {
              subtitle: 'Mapped Types',
              description: 'Create new types by transforming existing ones',
              code: `// Basic mapped type
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

type Optional<T> = {
  [P in keyof T]?: T[P];
};

// Mapped type with modifiers
type Partial<T> = {
  [P in keyof T]?: T[P];
};

type Required<T> = {
  [P in keyof T]-?: T[P];
};

// Mapped type with key remapping
// Mapped type with key remapping
// TypeScript template literal type syntax: \`get\${Capitalize<string & K>}\`
type Getters<T> = {
  [K in keyof T]: () => T[K];
};

type User = {
  name: string;
  age: number;
};

type UserGetters = Getters<User>;
// { getName: () => string; getAge: () => number; }

// Template literal types
// Template literal type syntax: \`on\${Capitalize<T>}\`
type EventName<T extends string> = string;
type ClickEvent = EventName<"click">;  // "onClick"
type ChangeEvent = EventName<"change">;  // "onChange"`,
              language: 'typescript'
            }
          ]
        }
      ]
    },
    'react-basics': {
      id: 'react-basics',
      title: 'React & Hooks',
      category: 'React',
      categoryColor: 'bg-cyan-500/10 text-cyan-600 border-cyan-500/20',
      description: 'React components, hooks, state management, and performance optimization strategies',
      tags: ['Components', 'Hooks', 'State', 'Performance'],
      lastUpdated: '2026-01-10',
      difficulty: 'Intermediate',
      views: 38950,
      rating: 4.9,
      sections: [
        {
          id: 'components',
          title: 'Components & JSX',
          content: [
            {
              subtitle: 'Functional Components',
              description: 'Modern React component syntax',
              code: `// Basic functional component
import React from 'react';

function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}

// Arrow function component
const Button = ({ label, onClick }) => {
  return (
    <button onClick={onClick}>
      {label}
    </button>
  );
};

// Component with children
const Card = ({ title, children }) => {
  return (
    <div className="card">
      <h2>{title}</h2>
      {children}
    </div>
  );
};

// Usage
function App() {
  return (
    <div>
      <Greeting name="Alice" />
      <Button label="Click me" onClick={() => alert('Clicked!')} />
      <Card title="My Card">
        <p>Card content</p>
      </Card>
    </div>
  );
}`,
              language: 'javascript'
            },
            {
              subtitle: 'JSX Syntax',
              description: 'JavaScript XML syntax rules',
              code: `// JSX expressions
const name = "Alice";
const element = <h1>Hello, {name}!</h1>;

// Conditional rendering
function Welcome({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? (
        <h1>Welcome back!</h1>
      ) : (
        <h1>Please log in</h1>
      )}
    </div>
  );
}

// List rendering
function TodoList({ items }) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{item.text}</li>
      ))}
    </ul>
  );
}

// Inline styles
const style = { color: 'red', fontSize: '20px' };
<div style={style}>Styled text</div>

// Class names
<div className="container">Content</div>`,
              language: 'javascript'
            }
          ]
        },
        {
          id: 'hooks',
          title: 'React Hooks',
          content: [
            {
              subtitle: 'useState Hook',
              description: 'Manage component state',
              code: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

// Multiple state variables
function Form() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <form>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
    </form>
  );
}

// Functional update
function Counter() {
  const [count, setCount] = useState(0);
  
  const increment = () => {
    setCount(prevCount => prevCount + 1);
  };
  
  return <button onClick={increment}>{count}</button>;
}`,
              language: 'javascript'
            },
            {
              subtitle: 'useEffect Hook',
              description: 'Handle side effects and lifecycle',
              code: `import { useState, useEffect } from 'react';

// Run on every render
function Example() {
  useEffect(() => {
    document.title = "Count: " + count;
  });
}

// Run only on mount
function Component() {
  useEffect(() => {
    console.log('Component mounted');
    
    // Cleanup function
    return () => {
      console.log('Component unmounted');
    };
  }, []); // Empty dependency array
}

// Run when dependencies change
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(\`/api/users/\${userId}\`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [userId]); // Re-run when userId changes

  if (!user) return <div>Loading...</div>;
  return <div>{user.name}</div>;
}

// Multiple effects
function Component() {
  useEffect(() => {
    // Effect 1
  }, [dependency1]);

  useEffect(() => {
    // Effect 2
  }, [dependency2]);
}`,
              language: 'javascript'
            },
            {
              subtitle: 'Other Common Hooks',
              description: 'useContext, useReducer, and more',
              code: `import { useContext, useReducer, useMemo, useCallback } from 'react';

// useContext
const ThemeContext = createContext('light');

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>Themed Button</button>;
}

// useReducer
function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
    </div>
  );
}

// useMemo - memoize expensive calculations
function ExpensiveComponent({ items }) {
  const sortedItems = useMemo(() => {
    return items.sort((a, b) => a.value - b.value);
  }, [items]);
  
  return <div>{/* render sortedItems */}</div>;
}

// useCallback - memoize functions
function Parent({ items }) {
  const handleClick = useCallback((id) => {
    console.log('Clicked:', id);
  }, []);
  
  return <ChildList items={items} onClick={handleClick} />;
}`,
              language: 'javascript'
            }
          ]
        },
        {
          id: 'props',
          title: 'Props & Component Communication',
          content: [
            {
              subtitle: 'Passing Props',
              description: 'Component props and prop types',
              code: `// Basic props
function Welcome({ name, age }) {
  return (
    <div>
      <h1>Welcome, {name}!</h1>
      <p>You are {age} years old</p>
    </div>
  );
}

// Default props
function Button({ label = 'Click me', onClick }) {
  return <button onClick={onClick}>{label}</button>;
}

// Props with children
function Layout({ header, children, footer }) {
  return (
    <div>
      <header>{header}</header>
      <main>{children}</main>
      <footer>{footer}</footer>
    </div>
  );
}

// Spread props
function UserCard({ name, email, ...otherProps }) {
  return (
    <div {...otherProps}>
      <h3>{name}</h3>
      <p>{email}</p>
    </div>
  );
}

// Prop validation with PropTypes
import PropTypes from 'prop-types';

function User({ name, age, email }) {
  return <div>{name} - {age} - {email}</div>;
}

User.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number,
  email: PropTypes.string
};

User.defaultProps = {
  age: 0,
  email: 'N/A'
};`,
              language: 'javascript'
            }
          ]
        }
      ]
    },
    'nodejs-basics': {
      id: 'nodejs-basics',
      title: 'Node.js & Express',
      category: 'Node.js',
      categoryColor: 'bg-green-600/10 text-green-700 border-green-600/20',
      description: 'Backend development with Node.js, Express routing, middleware, and API design',
      tags: ['Server', 'Express', 'Middleware', 'API'],
      lastUpdated: '2026-01-10',
      difficulty: 'Intermediate',
      views: 20150,
      rating: 4.5,
      sections: [
        {
          id: 'basics',
          title: 'Node.js Basics',
          content: [
            {
              subtitle: 'Core Modules',
              description: 'Built-in Node.js modules',
              code: `// File System
const fs = require('fs');
const fsPromises = require('fs').promises;

// Read file synchronously
const data = fs.readFileSync('file.txt', 'utf8');

// Read file asynchronously
fs.readFile('file.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});

// Read file with promises
async function readFile() {
  try {
    const data = await fsPromises.readFile('file.txt', 'utf8');
    console.log(data);
  } catch (err) {
    console.error(err);
  }
}

// Path module
const path = require('path');
const filePath = path.join(__dirname, 'data', 'file.txt');
const ext = path.extname(filePath);
const basename = path.basename(filePath);

// HTTP module
const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello World');
});
server.listen(3000);`,
              language: 'javascript'
            },
            {
              subtitle: 'Modules & Exports',
              description: 'CommonJS and ES6 modules',
              code: `// CommonJS - Export
module.exports = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b
};

// CommonJS - Import
const math = require('./math');
const { add, subtract } = require('./math');

// ES6 Modules - Export
export const add = (a, b) => a + b;
export default function multiply(a, b) {
  return a * b;
}

// ES6 Modules - Import
import multiply, { add } from './math.js';
import * as math from './math.js';

// Package.json with type: "module"
{
  "type": "module",
  "main": "index.js"
}`,
              language: 'javascript'
            }
          ]
        },
        {
          id: 'express',
          title: 'Express Framework',
          content: [
            {
              subtitle: 'Basic Express Server',
              description: 'Create Express application',
              code: `const express = require('express');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.send('Hello World');
});

app.get('/users/:id', (req, res) => {
  const userId = req.params.id;
  res.json({ id: userId, name: 'Alice' });
});

app.post('/users', (req, res) => {
  const user = req.body;
  res.status(201).json({ message: 'User created', user });
});

app.put('/users/:id', (req, res) => {
  res.json({ message: 'User updated' });
});

app.delete('/users/:id', (req, res) => {
  res.json({ message: 'User deleted' });
});

// Start server
app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});`,
              language: 'javascript'
            },
            {
              subtitle: 'Middleware',
              description: 'Custom and third-party middleware',
              code: `// Custom middleware
function logger(req, res, next) {
  console.log(req.method + " " + req.path);
  next();
}

app.use(logger);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// CORS middleware
const cors = require('cors');
app.use(cors());

// Static files
app.use(express.static('public'));

// Route-specific middleware
function authenticate(req, res, next) {
  const token = req.headers.authorization;
  if (token) {
    req.user = { id: 1, name: 'Alice' };
    next();
  } else {
    res.status(401).json({ error: 'Unauthorized' });
  }
}

app.get('/profile', authenticate, (req, res) => {
  res.json({ user: req.user });
});`,
              language: 'javascript'
            },
            {
              subtitle: 'Router & Route Organization',
              description: 'Organize routes with Express Router',
              code: `// routes/users.js
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ users: [] });
});

router.get('/:id', (req, res) => {
  res.json({ id: req.params.id });
});

router.post('/', (req, res) => {
  res.json({ message: 'User created' });
});

module.exports = router;

// app.js
const express = require('express');
const userRoutes = require('./routes/users');

const app = express();
app.use(express.json());

app.use('/api/users', userRoutes);

app.listen(3000);`,
              language: 'javascript'
            }
          ]
        },
        {
          id: 'async',
          title: 'Async Operations',
          content: [
            {
              subtitle: 'Promises & Async/Await',
              description: 'Handle asynchronous operations in Node.js',
              code: `// Promises
const fs = require('fs').promises;

fs.readFile('file.txt', 'utf8')
  .then(data => {
    console.log(data);
    return fs.writeFile('output.txt', data);
  })
  .then(() => {
    console.log('File written');
  })
  .catch(err => {
    console.error('Error:', err);
  });

// Async/Await
async function processFile() {
  try {
    const data = await fs.readFile('file.txt', 'utf8');
    await fs.writeFile('output.txt', data);
    console.log('File processed');
  } catch (err) {
    console.error('Error:', err);
  }
}

// Multiple async operations
async function fetchMultiple() {
  try {
    const [users, posts] = await Promise.all([
      fetch('/api/users'),
      fetch('/api/posts')
    ]);
    return { users, posts };
  } catch (err) {
    console.error('Error:', err);
  }
}`,
              language: 'javascript'
            }
          ]
        }
      ]
    },
    'git-basics': {
      id: 'git-basics',
      title: 'Git Version Control',
      category: 'Git',
      categoryColor: 'bg-orange-500/10 text-orange-600 border-orange-500/20',
      description: 'Essential Git commands, branching strategies, and collaborative workflows',
      tags: ['Version Control', 'Branching', 'Merging', 'Collaboration'],
      lastUpdated: '2026-01-08',
      difficulty: 'Beginner',
      views: 28750,
      rating: 4.6,
      sections: [
        {
          id: 'setup',
          title: 'Setup & Configuration',
          content: [
            {
              subtitle: 'Initial Configuration',
              description: 'Set up Git with your identity and preferences',
              code: `# Set your name and email
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Set default branch name
git config --global init.defaultBranch main

# Set default editor
git config --global core.editor "code --wait"

# View all settings
git config --list

# View specific setting
git config user.name`,
              language: 'bash'
            },
            {
              subtitle: 'Creating Repositories',
              description: 'Initialize new repositories or clone existing ones',
              code: `# Initialize a new repository
git init
git init my-project

# Clone an existing repository
git clone https://github.com/user/repo.git
git clone https://github.com/user/repo.git my-folder

# Clone specific branch
git clone -b develop https://github.com/user/repo.git`,
              language: 'bash'
            }
          ]
        },
        {
          id: 'basic-commands',
          title: 'Basic Commands',
          content: [
            {
              subtitle: 'Staging & Committing',
              description: 'Track changes and create commits',
              code: `# Check status
git status
git status -s  # Short format

# Add files to staging
git add file.txt
git add *.js
git add .  # Add all changes

# Remove from staging
git reset file.txt
git reset  # Unstage all

# Commit changes
git commit -m "Add new feature" git commit -am "Update files"  # Add and commit

# Amend last commit
git commit --amend -m "Updated message"
git commit --amend --no-edit  # Keep message`,
              language: 'bash'
            },
            {
              subtitle: 'Viewing History',
              description: 'Explore commit history and changes',
              code: `# View commit history
git log
git log --oneline
git log --graph --oneline --all

# View specific file history
git log -- file.txt

# View changes
git diff  # Unstaged changes
git diff --staged  # Staged changes
git diff HEAD  # All changes

# View specific commit
git show commit-hash
git show HEAD~2  # 2 commits ago`,
              language: 'bash'
            }
          ]
        },
        {
          id: 'branching',
          title: 'Branching & Merging',
          content: [
            {
              subtitle: 'Branch Management',
              description: 'Create and manage branches',
              code: `# List branches
git branch
git branch -a  # Include remote branches

# Create new branch
git branch feature-login
git checkout -b feature-login  # Create and switch
git switch -c feature-login  # Modern syntax

# Switch branches
git checkout main
git switch main  # Modern syntax

# Rename branch
git branch -m old-name new-name

# Delete branch
git branch -d feature-login  # Safe delete
git branch -D feature-login  # Force delete`,
              language: 'bash'
            },
            {
              subtitle: 'Merging Branches',
              description: 'Combine branches together',
              code: `# Merge branch into current
git merge feature-login

# Merge with no fast-forward
git merge --no-ff feature-login

# Abort merge on conflicts
git merge --abort

# Resolve conflicts manually
# 1. Edit conflicted files
# 2. Remove conflict markers
# 3. Stage resolved files
git add resolved-file.txt
# 4. Complete merge
git commit`,
              language: 'bash'
            }
          ]
        },
        {
          id: 'remote',
          title: 'Remote Repositories',
          content: [
            {
              subtitle: 'Working with Remotes',
              description: 'Sync with remote repositories',
              code: `# View remotes
git remote -v

# Add remote
git remote add origin https://github.com/user/repo.git

# Change remote URL
git remote set-url origin https://github.com/user/new-repo.git

# Remove remote
git remote remove origin

# Fetch from remote
git fetch origin
git fetch --all

# Pull changes
git pull origin main
git pull --rebase origin main

# Push changes
git push origin main
git push -u origin feature-branch  # Set upstream
git push --force  # Force push (use carefully!)`,
              language: 'bash'
            }
          ]
        },
        {
          id: 'advanced',
          title: 'Advanced Operations',
          content: [
            {
              subtitle: 'Stashing Changes',
              description: 'Temporarily save work in progress',
              code: `# Stash current changes
git stash
git stash save "Work in progress"

# List stashes
git stash list

# Apply stash
git stash apply
git stash apply stash@{2}

# Apply and remove stash
git stash pop

# Remove stash
git stash drop stash@{0}
git stash clear  # Remove all`,
              language: 'bash'
            },
            {
              subtitle: 'Rewriting History',
              description: 'Modify commit history (use with caution)',
              code: `# Interactive rebase
git rebase -i HEAD~3

# Rebase onto another branch
git rebase main

# Reset to previous commit
git reset --soft HEAD~1  # Keep changes staged
git reset --mixed HEAD~1  # Keep changes unstaged
git reset --hard HEAD~1  # Discard changes

# Revert commit (safe)
git revert commit-hash

# Cherry-pick commit
git cherry-pick commit-hash`,
              language: 'bash'
            }
          ]
        }
      ]
    },
    'css-basics': {
      id: 'css-basics',
      title: 'CSS Fundamentals',
      category: 'CSS',
      categoryColor: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
      description: 'Modern CSS layout techniques, responsive design patterns, and animations',
      tags: ['Selectors', 'Flexbox', 'Grid', 'Animations'],
      lastUpdated: '2026-01-07',
      difficulty: 'Beginner',
      views: 22890,
      rating: 4.7,
      sections: [
        {
          id: 'selectors',
          title: 'Selectors & Specificity',
          content: [
            {
              subtitle: 'Basic Selectors',
              description: 'Target HTML elements with CSS selectors',
              code: `/* Element selector */
p {
  color: blue;
}

/* Class selector */
.button {
  background: #007bff;
  padding: 10px 20px;
}

/* ID selector */
#header {
  height: 60px;
}

/* Attribute selector */
input[type="text"] {
  border: 1px solid #ccc;
}

/* Multiple selectors */
h1, h2, h3 {
  font-family: Arial, sans-serif;
}`,
              language: 'css'
            },
            {
              subtitle: 'Combinators & Pseudo-classes',
              description: 'Advanced selector patterns',
              code: `/* Descendant selector */
.container p {
  margin: 10px;
}

/* Child selector */
ul > li {
  list-style: none;
}

/* Adjacent sibling */
h2 + p {
  margin-top: 0;
}

/* Pseudo-classes */
a:hover {
  color: red;
}

input:focus {
  outline: 2px solid blue;
}

li:first-child {
  font-weight: bold;
}

tr:nth-child(even) {
  background: #f0f0f0;
}`,
              language: 'css'
            }
          ]
        },
        {
          id: 'flexbox',
          title: 'Flexbox Layout',
          content: [
            {
              subtitle: 'Flex Container',
              description: 'Control layout with flexbox',
              code: `/* Basic flex container */
.container {
  display: flex;
  flex-direction: row; /* row | column */
  justify-content: space-between; /* flex-start | center | space-around */
  align-items: center; /* flex-start | flex-end | stretch */
  gap: 20px;
}

/* Flex wrap */
.wrap-container {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

/* Center content */
.center-box {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}`,
              language: 'css'
            },
            {
              subtitle: 'Flex Items',
              description: 'Control individual flex items',
              code: `/* Flex item properties */
.item {
  flex: 1; /* flex-grow: 1, flex-shrink: 1, flex-basis: 0 */
}

.item-grow {
  flex-grow: 2; /* Takes 2x space */
}

.item-fixed {
  flex: 0 0 200px; /* Fixed width */
}

.item-order {
  order: -1; /* Move to start */
}

.item-align {
  align-self: flex-end; /* Override container alignment */
}`,
              language: 'css'
            }
          ]
        },
        {
          id: 'grid',
          title: 'CSS Grid Layout',
          content: [
            {
              subtitle: 'Grid Container',
              description: 'Create powerful grid layouts',
              code: `/* Basic grid */
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto;
  gap: 20px;
}

/* Named grid areas */
.layout {
  display: grid;
  grid-template-areas:
    "header header header"
    "sidebar main main"
    "footer footer footer";
  grid-template-columns: 200px 1fr 1fr;
  gap: 10px;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }`,
              language: 'css'
            },
            {
              subtitle: 'Responsive Grid',
              description: 'Auto-fit and minmax for responsive layouts',
              code: `/* Auto-fit columns */
.responsive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

/* Grid item spanning */
.span-item {
  grid-column: span 2;
  grid-row: span 2;
}

/* Explicit placement */
.placed-item {
  grid-column: 1 / 3;
  grid-row: 2 / 4;
}`,
              language: 'css'
            }
          ]
        },
        {
          id: 'responsive',
          title: 'Responsive Design',
          content: [
            {
              subtitle: 'Media Queries',
              description: 'Adapt layouts for different screen sizes',
              code: `/* Mobile first approach */
.container {
  padding: 10px;
}

/* Tablet */
@media (min-width: 768px) {
  .container {
    padding: 20px;
    max-width: 720px;
    margin: 0 auto;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .container {
    max-width: 960px;
  }
}

/* Large desktop */
@media (min-width: 1280px) {
  .container {
    max-width: 1200px;
  }
}`,
              language: 'css'
            }
          ]
        },
        {
          id: 'animations',
          title: 'Animations & Transitions',
          content: [
            {
              subtitle: 'Transitions',
              description: 'Smooth property changes',
              code: `/* Basic transition */
.button {
  background: blue;
  transition: background 0.3s ease;
}

.button:hover {
  background: darkblue;
}

/* Multiple properties */
.card {
  transform: scale(1);
  opacity: 1;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.card:hover {
  transform: scale(1.05);
  opacity: 0.9;
}`,
              language: 'css'
            },
            {
              subtitle: 'Keyframe Animations',
              description: 'Complex animations with keyframes',
              code: `/* Define animation */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Apply animation */
.fade-in {
  animation: fadeIn 0.5s ease-out;
}

/* Infinite animation */
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.spinner {
  animation: spin 1s linear infinite;
}`,
              language: 'css'
            }
          ]
        }
      ]
    },
    'docker-basics': {
      id: 'docker-basics',
      title: 'Docker Essentials',
      category: 'Docker',
      categoryColor: 'bg-blue-600/10 text-blue-700 border-blue-600/20',
      description: 'Container management, Dockerfile syntax, and Docker Compose orchestration',
      tags: ['Containers', 'Images', 'Dockerfile', 'Compose'],
      lastUpdated: '2026-01-09',
      difficulty: 'Intermediate',
      views: 25400,
      rating: 4.8,
      sections: [
        {
          id: 'basics',
          title: 'Docker Basics',
          content: [
            {
              subtitle: 'Container Management',
              description: 'Run and manage Docker containers',
              code: `# Run a container
docker run nginx
docker run -d nginx  # Detached mode
docker run -d -p 8080:80 nginx  # Port mapping
docker run -d --name my-nginx nginx  # Named container

# List containers
docker ps  # Running containers
docker ps -a  # All containers

# Stop and start containers
docker stop my-nginx
docker start my-nginx
docker restart my-nginx

# Remove containers
docker rm my-nginx
docker rm -f my-nginx  # Force remove
docker container prune  # Remove all stopped`,
              language: 'bash'
            },
            {
              subtitle: 'Image Management',
              description: 'Work with Docker images',
              code: `# Pull images
docker pull nginx
docker pull nginx:1.21

# List images
docker images
docker image ls

# Remove images
docker rmi nginx
docker image prune  # Remove unused

# Build image from Dockerfile
docker build -t my-app:1.0 .
docker build -t my-app:latest --no-cache .

# Tag images
docker tag my-app:1.0 my-app:latest

# Push to registry
docker push username/my-app:1.0`,
              language: 'bash'
            }
          ]
        },
        {
          id: 'dockerfile',
          title: 'Dockerfile',
          content: [
            {
              subtitle: 'Basic Dockerfile',
              description: 'Create custom Docker images',
              code: `# Node.js application
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application code
COPY . .

# Expose port
EXPOSE 3000

# Start application
CMD ["npm", "start"]`,
              language: 'dockerfile'
            },
            {
              subtitle: 'Multi-stage Build',
              description: 'Optimize image size with multi-stage builds',
              code: `# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=builder /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]`,
              language: 'dockerfile'
            }
          ]
        },
        {
          id: 'compose',
          title: 'Docker Compose',
          content: [
            {
              subtitle: 'docker-compose.yml',
              description: 'Define multi-container applications',
              code: `version: '3.8'

services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgres://db:5432/myapp
    depends_on:
      - db
    volumes:
      - ./src:/app/src

  db:
    image: postgres:14-alpine
    environment:
      - POSTGRES_PASSWORD=secret
      - POSTGRES_DB=myapp
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:alpine
    ports:
      - "6379:6379"

volumes:
  postgres_data:`,
              language: 'yaml'
            },
            {
              subtitle: 'Compose Commands',
              description: 'Manage multi-container applications',
              code: `# Start services
docker-compose up
docker-compose up -d  # Detached mode
docker-compose up --build  # Rebuild images

# Stop services
docker-compose down
docker-compose down -v  # Remove volumes

# View logs
docker-compose logs
docker-compose logs -f web  # Follow logs

# Execute commands
docker-compose exec web sh
docker-compose exec db psql -U postgres

# Scale services
docker-compose up -d --scale web=3`,
              language: 'bash'
            }
          ]
        },
        {
          id: 'volumes',
          title: 'Volumes & Networking',
          content: [
            {
              subtitle: 'Volume Management',
              description: 'Persist data with volumes',
              code: `# Create volume
docker volume create my-data

# List volumes
docker volume ls

# Inspect volume
docker volume inspect my-data

# Use volume in container
docker run -d -v my-data:/app/data nginx

# Bind mount (development)
docker run -d -v $(pwd):/app node:18

# Remove volumes
docker volume rm my-data
docker volume prune  # Remove unused`,
              language: 'bash'
            },
            {
              subtitle: 'Networking',
              description: 'Connect containers with networks',
              code: `# Create network
docker network create my-network

# List networks
docker network ls

# Run container in network
docker run -d --network my-network --name web nginx
docker run -d --network my-network --name api node:18

# Inspect network
docker network inspect my-network

# Connect existing container
docker network connect my-network container-name

# Remove network
docker network rm my-network`,
              language: 'bash'
            }
          ]
        }
      ]
    },
    'java-basics': {
      id: 'java-basics',
      title: 'Java Fundamentals',
      category: 'Java',
      categoryColor: 'bg-red-500/10 text-red-600 border-red-500/20',
      description: 'Java syntax, OOP principles, collections framework, and common design patterns',
      tags: ['Syntax', 'OOP', 'Collections', 'Streams'],
      lastUpdated: '2026-01-06',
      difficulty: 'Intermediate',
      views: 35200,
      rating: 4.7,
      sections: [
        {
          id: 'basics',
          title: 'Java Basics',
          content: [
            {
              subtitle: 'Variables & Data Types',
              description: 'Primitive types and variable declarations',
              code: `// Primitive types
int age = 25;
long population = 7800000000L;
float price = 19.99f;
double pi = 3.14159265359;
boolean isActive = true;
char grade = 'A';

// String (reference type)
String name = "Alice";
String message = "Hello, World!";

// Constants
final int MAX_SIZE = 100;
final double PI = 3.14159;

// Type casting
int num = (int) 3.14;  // Explicit
double d = 10;  // Implicit`,
              language: 'java'
            },
            {
              subtitle: 'Control Flow',
              description: 'Conditional statements and loops',
              code: `// If-else
if (age >= 18) {
    System.out.println("Adult");
} else if (age >= 13) {
    System.out.println("Teenager");
} else {
    System.out.println("Child");
}

// Switch statement
switch (day) {
    case "Monday": System.out.println("Start of week");
        break;
    case "Friday": System.out.println("End of week");
        break;
    default:
        System.out.println("Midweek");
}

// For loop
for (int i = 0; i < 5; i++) {
    System.out.println(i);
}

// Enhanced for loop
int[] numbers = {1, 2, 3, 4, 5};
for (int num : numbers) {
    System.out.println(num);
}

// While loop
int count = 0;
while (count < 5) {
    System.out.println(count);
    count++;
}`,
              language: 'java'
            }
          ]
        },
        {
          id: 'methods',
          title: 'Methods & Functions',
          content: [
            {
              subtitle: 'Method Basics',
              description: 'Define and call methods',
              code: `// Instance method
public class Calculator {
    public int add(int a, int b) {
        return a + b;
    }

    public double divide(double a, double b) {
        if (b == 0) {
            throw new IllegalArgumentException("Cannot divide by zero");
        }
        return a / b;
    }

    // Method overloading
    public int multiply(int a, int b) {
        return a * b;
    }

    public double multiply(double a, double b) {
        return a * b;
    }
}

Calculator calc = new Calculator();
int result1 = calc.add(5, 3);  // 8
double result2 = calc.divide(10.0, 2.0);  // 5.0

// Static methods
public class MathUtils {
    public static int max(int a, int b) {
        return a > b ? a : b;
    }

    public static double power(double base, double exponent) {
        return Math.pow(base, exponent);
    }
}

int max = MathUtils.max(10, 20);  // 20
double result = MathUtils.power(2, 3);  // 8.0`,
              language: 'java'
            },
            {
              subtitle: 'Method Parameters & Return Types',
              description: 'Pass parameters and return values',
              code: `// Method with multiple parameters
public void printInfo(String name, int age, String city) {
    System.out.println(name + " is " + age + " years old, lives in " + city);
}

// Method with array parameter
public int sum(int[] numbers) {
    int total = 0;
    for (int num : numbers) {
        total += num;
    }
    return total;
}

// Varargs (variable arguments)
public int sumAll(int... numbers) {
    int total = 0;
    for (int num : numbers) {
        total += num;
    }
    return total;
}

int result1 = sumAll(1, 2, 3);  // 6
int result2 = sumAll(1, 2, 3, 4, 5);  // 15

// Return multiple values (using object)
public class Pair {
    public int min;
    public int max;
    
    public Pair(int min, int max) {
        this.min = min;
        this.max = max;
    }
}

public Pair getMinMax(int[] numbers) {
    int min = numbers[0];
    int max = numbers[0];
    for (int num : numbers) {
        if (num < min) min = num;
        if (num > max) max = num;
    }
    return new Pair(min, max);
}`,
              language: 'java'
            },
            {
              subtitle: 'Lambda Expressions & Method References',
              description: 'Functional programming features',
              code: `import java.util.*;
import java.util.function.*;

// Lambda expressions
List<String> names = Arrays.asList("Alice", "Bob", "Charlie");

// Lambda with forEach
names.forEach(name -> System.out.println(name));

// Lambda with filter and map
List<String> filtered = names.stream()
    .filter(name -> name.length() > 4)
    .map(String::toUpperCase)
    .collect(Collectors.toList());

// Functional interfaces
Function<Integer, Integer> square = x -> x * x;
System.out.println(square.apply(5));  // 25

Predicate<Integer> isEven = x -> x % 2 == 0;
System.out.println(isEven.test(4));  // true

Consumer<String> printer = s -> System.out.println(s);
printer.accept("Hello");  // Prints "Hello"

// Method references
List<String> names = Arrays.asList("Alice", "Bob", "Charlie");
names.forEach(System.out::println);  // Method reference

// Constructor reference
Supplier<List<String>> listSupplier = ArrayList::new;
List<String> newList = listSupplier.get();`,
              language: 'java'
            }
          ]
        },
        {
          id: 'oop',
          title: 'Object-Oriented Programming',
          content: [
            {
              subtitle: 'Classes & Objects',
              description: 'Define classes and create instances',
              code: `// Class definition
public class Person {
    // Fields
    private String name;
    private int age;
    
    // Constructor
    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
    
    // Getter methods
    public String getName() {
        return name;
    }
    
    public int getAge() {
        return age;
    }
    
    // Setter methods
    public void setAge(int age) {
        if (age > 0) {
            this.age = age;
        }
    }
    
    // Method
    public void greet() {
        System.out.println("Hello, I'm " + name);
    }
}

// Create instance
Person person = new Person("Alice", 30);
person.greet();
System.out.println(person.getName());`,
              language: 'java'
            },
            {
              subtitle: 'Inheritance & Polymorphism',
              description: 'Extend classes and override methods',
              code: `// Parent class
public abstract class Animal {
    protected String name;
    
    public Animal(String name) {
        this.name = name;
    }
    
    public abstract void makeSound();
    
    public void sleep() {
        System.out.println(name + " is sleeping");
    }
}

// Child class
public class Dog extends Animal {
    public Dog(String name) {
        super(name);
    }
    
    @Override
    public void makeSound() {
        System.out.println(name + " says Woof!");
    }
}

// Usage
Animal dog = new Dog("Buddy");
dog.makeSound();  // Polymorphism
dog.sleep();`,
              language: 'java'
            },
            {
              subtitle: 'Interfaces',
              description: 'Define contracts for classes',
              code: `// Interface definition
public interface Drawable {
    void draw();
    default void display() {
        System.out.println("Displaying...");
    }
}

// Implementation
public class Circle implements Drawable {
    private double radius;
    
    public Circle(double radius) {
        this.radius = radius;
    }
    
    @Override
    public void draw() {
        System.out.println("Drawing circle with radius " + radius);
    }
}

// Usage
Drawable shape = new Circle(5.0);
shape.draw();
shape.display();`,
              language: 'java'
            }
          ]
        },
        {
          id: 'collections',
          title: 'Collections Framework',
          content: [
            {
              subtitle: 'Lists',
              description: 'Ordered collections with duplicates',
              code: `import java.util.*;

// ArrayList
List<String> fruits = new ArrayList<>();
fruits.add("Apple");
fruits.add("Banana");
fruits.add("Cherry");

// Access elements
String first = fruits.get(0);
int size = fruits.size();

// Iterate
for (String fruit : fruits) {
    System.out.println(fruit);
}

// Lambda with forEach
fruits.forEach(fruit -> System.out.println(fruit));

// Remove elements
fruits.remove("Banana");
fruits.remove(0);

// LinkedList
List<Integer> numbers = new LinkedList<>();
numbers.add(1);
numbers.add(2);
numbers.add(3);`,
              language: 'java'
            },
            {
              subtitle: 'Sets & Maps',
              description: 'Unique collections and key-value pairs',
              code: `import java.util.*;

// HashSet - unique elements
Set<String> uniqueNames = new HashSet<>();
uniqueNames.add("Alice");
uniqueNames.add("Bob");
uniqueNames.add("Alice");  // Duplicate ignored

// HashMap - key-value pairs
Map<String, Integer> ages = new HashMap<>();
ages.put("Alice", 30);
ages.put("Bob", 25);
ages.put("Charlie", 35);

// Access map
int aliceAge = ages.get("Alice");
boolean hasKey = ages.containsKey("Bob");

// Iterate map
for (Map.Entry<String, Integer> entry : ages.entrySet()) {
    System.out.println(entry.getKey() + ": " + entry.getValue());
}

// Lambda iteration
ages.forEach((name, age) -> 
    System.out.println(name + " is " + age + " years old")
);`,
              language: 'java'
            }
          ]
        },
        {
          id: 'streams',
          title: 'Streams API',
          content: [
            {
              subtitle: 'Stream Operations',
              description: 'Functional-style operations on collections',
              code: `import java.util.*;
import java.util.stream.*;

List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

// Filter and collect
List<Integer> evens = numbers.stream()
    .filter(n -> n % 2 == 0)
    .collect(Collectors.toList());
// [2, 4, 6, 8, 10]

// Map transformation
List<Integer> squared = numbers.stream()
    .map(n -> n * n)
    .collect(Collectors.toList());
// [1, 4, 9, 16, 25, ...]

// Reduce to single value
int sum = numbers.stream()
    .reduce(0, (a, b) -> a + b);
// 55

// Find operations
Optional<Integer> first = numbers.stream()
    .filter(n -> n > 5)
    .findFirst();
// Optional[6]

// Count
long count = numbers.stream()
    .filter(n -> n > 5)
    .count();
// 5`,
              language: 'java'
            }
          ]
        },
        {
          id: 'exceptions',
          title: 'Exception Handling',
          content: [
            {
              subtitle: 'Try-Catch-Finally',
              description: 'Handle errors gracefully',
              code: `// Basic exception handling
try {
    int result = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero");
} finally {
    System.out.println("Cleanup code");
}

// Multiple catch blocks
try {
    String str = null;
    int length = str.length();
} catch (NullPointerException e) {
    System.out.println("Null pointer: " + e.getMessage());
} catch (Exception e) {
    System.out.println("General error: " + e.getMessage());
}

// Try-with-resources
try (BufferedReader br = new BufferedReader(new FileReader("file.txt"))) {
    String line = br.readLine();
} catch (IOException e) {
    e.printStackTrace();
}

// Throw exception
public void validateAge(int age) throws IllegalArgumentException {
    if (age < 0) {
        throw new IllegalArgumentException("Age cannot be negative");
    }
}`,
              language: 'java'
            }
          ]
        }
      ]
    },
    'cpp-basics': {
      id: 'cpp-basics',
      title: 'C++ Essentials',
      category: 'C++',
      categoryColor: 'bg-blue-700/10 text-blue-800 border-blue-700/20',
      description: 'C++ features, STL containers, templates, and object-oriented programming',
      tags: ['Syntax', 'STL', 'Pointers', 'Templates'],
      lastUpdated: '2026-01-05',
      difficulty: 'Advanced',
      views: 31500,
      rating: 4.8,
      sections: [
        {
          id: 'basics',
          title: 'C++ Basics',
          content: [
            {
              subtitle: 'Variables & Types',
              description: 'Basic data types and variable declarations',
              code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    // Basic types
    int age = 25;
    double price = 19.99;
    char grade = 'A';
    bool isActive = true;
    
    // String
    string name = "Alice";
    
    // Auto type inference
    auto x = 10;  // int
    auto y = 3.14;  // double
    
    // Constants
    const int MAX_SIZE = 100;
    constexpr double PI = 3.14159;
    
    // References
    int num = 42;
    int& ref = num;  // Reference to num
    ref = 50;  // Changes num to 50
    
    return 0;
}`,
              language: 'cpp'
            },
            {
              subtitle: 'Pointers & Memory',
              description: 'Work with pointers and dynamic memory',
              code: `#include <iostream>
using namespace std;

int main() {
    // Pointers
    int x = 10;
    int* ptr = &x;  // Pointer to x
    
    cout << *ptr << endl;  // Dereference: 10
    *ptr = 20;  // Modify through pointer
    
    // Dynamic memory
    int* arr = new int[5];  // Allocate array
    arr[0] = 1;
    arr[1] = 2;
    delete[] arr;  // Free memory
    
    // Smart pointers (C++11)
    #include <memory>
    unique_ptr<int> p1(new int(42));
    shared_ptr<int> p2 = make_shared<int>(100);
    
    // Null pointer
    int* nullPtr = nullptr;
    
    return 0;
}`,
              language: 'cpp'
            }
          ]
        },
        {
          id: 'functions',
          title: 'Functions & Function Types',
          content: [
            {
              subtitle: 'Function Basics',
              description: 'Define and call functions',
              code: `#include <iostream>
using namespace std;

// Basic function
int add(int a, int b) {
    return a + b;
}

// Function with default parameters
double calculate(double price, double tax = 0.1) {
    return price * (1 + tax);
}

// Function overloading
int multiply(int a, int b) {
    return a * b;
}

double multiply(double a, double b) {
    return a * b;
}

// Inline functions
inline int square(int x) {
    return x * x;
}

int main() {
    cout << add(5, 3) << endl;  // 8
    cout << calculate(100.0) << endl;  // 110.0 (uses default tax)
    cout << calculate(100.0, 0.2) << endl;  // 120.0
    cout << multiply(5, 3) << endl;  // 15 (int version)
    cout << multiply(5.5, 2.0) << endl;  // 11.0 (double version)
    return 0;
}`,
              language: 'cpp'
            },
            {
              subtitle: 'Function Parameters & References',
              description: 'Pass by value, reference, and pointer',
              code: `#include <iostream>
using namespace std;

// Pass by value (copy)
void incrementByValue(int x) {
    x++;  // Doesn't affect original
}

// Pass by reference
void incrementByReference(int& x) {
    x++;  // Modifies original
}

// Pass by pointer
void incrementByPointer(int* x) {
    (*x)++;  // Modifies original
}

// Const reference (efficient, read-only)
void printValue(const int& x) {
    cout << x << endl;
    // x = 10;  // Error! Cannot modify const reference
}

// Return by reference
int& getMax(int& a, int& b) {
    return (a > b) ? a : b;
}

int main() {
    int num = 5;
    
    incrementByValue(num);
    cout << num << endl;  // Still 5
    
    incrementByReference(num);
    cout << num << endl;  // Now 6
    
    incrementByPointer(&num);
    cout << num << endl;  // Now 7
    
    int x = 10, y = 20;
    getMax(x, y) = 100;  // Modifies y
    cout << y << endl;  // 100
    
    return 0;
}`,
              language: 'cpp'
            },
            {
              subtitle: 'Function Pointers & Lambdas',
              description: 'Advanced function types',
              code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

// Function pointer
int add(int a, int b) {
    return a + b;
}

int multiply(int a, int b) {
    return a * b;
}

int calculate(int a, int b, int (*operation)(int, int)) {
    return operation(a, b);
}

// Lambda expressions (C++11)
int main() {
    // Basic lambda
    auto greet = []() {
        cout << "Hello!" << endl;
    };
    greet();
    
    // Lambda with parameters
    auto add = [](int a, int b) {
        return a + b;
    };
    cout << add(5, 3) << endl;  // 8
    
    // Lambda with capture
    int multiplier = 10;
    auto multiply = [multiplier](int x) {
        return x * multiplier;
    };
    cout << multiply(5) << endl;  // 50
    
    // Capture by reference
    int count = 0;
    auto increment = [&count]() {
        count++;
    };
    increment();
    cout << count << endl;  // 1
    
    // Lambda with STL
    vector<int> numbers = {1, 2, 3, 4, 5};
    for_each(numbers.begin(), numbers.end(), [](int n) {
        cout << n * 2 << " ";
    });
    // Output: 2 4 6 8 10
    
    // Using function pointer
    int result1 = calculate(5, 3, add);
    int result2 = calculate(5, 3, multiply);
    
    return 0;
}`,
              language: 'cpp'
            }
          ]
        },
        {
          id: 'oop',
          title: 'Object-Oriented Programming',
          content: [
            {
              subtitle: 'Classes & Objects',
              description: 'Define classes with constructors and methods',
              code: `#include <iostream>
#include <string>
using namespace std;

class Person {
private:
    string name;
    int age;
    
public:
    // Constructor
    Person(string n, int a) : name(n), age(a) {}
    
    // Getter methods
    string getName() const { return name; }
    int getAge() const { return age; }
    
    // Setter method
    void setAge(int a) {
        if (a > 0) age = a;
    }
    
    // Method
    void greet() {
        cout << "Hello, I'm " << name << endl;
    }
    
    // Destructor
    ~Person() {
        cout << "Person destroyed" << endl;
    }
};

int main() {
    Person person("Alice", 30);
    person.greet();
    return 0;
}`,
              language: 'cpp'
            },
            {
              subtitle: 'Inheritance & Polymorphism',
              description: 'Extend classes with virtual functions',
              code: `#include <iostream>
using namespace std;

// Base class
class Animal {
protected:
    string name;
    
public:
    Animal(string n) : name(n) {}
    
    // Virtual function
    virtual void makeSound() {
        cout << "Some sound" << endl;
    }
    
    // Pure virtual (abstract)
    virtual void move() = 0;
    
    virtual ~Animal() {}  // Virtual destructor
};

// Derived class
class Dog : public Animal {
public:
    Dog(string n) : Animal(n) {}
    
    void makeSound() override {
        cout << name << " says Woof!" << endl;
    }
    
    void move() override {
        cout << name << " runs" << endl;
    }
};

int main() {
    Animal* dog = new Dog("Buddy");
    dog->makeSound();  // Polymorphism
    dog->move();
    delete dog;
    return 0;
}`,
              language: 'cpp'
            }
          ]
        },
        {
          id: 'stl',
          title: 'Standard Template Library',
          content: [
            {
              subtitle: 'Vectors & Arrays',
              description: 'Dynamic and fixed-size arrays',
              code: `#include <iostream>
#include <vector>
#include <array>
using namespace std;

int main() {
    // Vector (dynamic array)
    vector<int> nums;
    nums.push_back(1);
    nums.push_back(2);
    nums.push_back(3);
    
    // Access elements
    cout << nums[0] << endl;
    cout << nums.at(1) << endl;
    
    // Size and capacity
    cout << nums.size() << endl;
    cout << nums.capacity() << endl;
    
    // Iterate
    for (int num : nums) {
        cout << num << " ";
    }
    
    // Vector initialization
    vector<int> v1(5, 10);  // 5 elements, all 10
    vector<int> v2 = {1, 2, 3, 4, 5};
    
    // Array (fixed size)
    array<int, 5> arr = {1, 2, 3, 4, 5};
    cout << arr.size() << endl;
    
    return 0;
}`,
              language: 'cpp'
            },
            {
              subtitle: 'Maps & Sets',
              description: 'Associative containers',
              code: `#include <iostream>
#include <map>
#include <set>
#include <unordered_map>
using namespace std;

int main() {
    // Map (ordered key-value)
    map<string, int> ages;
    ages["Alice"] = 30;
    ages["Bob"] = 25;
    ages.insert({"Charlie", 35});
    
    // Access map
    cout << ages["Alice"] << endl;
    
    // Iterate map
    for (auto& pair : ages) {
        cout << pair.first << ": " << pair.second << endl;
    }
    
    // Unordered map (hash table)
    unordered_map<string, int> scores;
    scores["Alice"] = 95;
    
    // Set (unique elements)
    set<int> uniqueNums;
    uniqueNums.insert(1);
    uniqueNums.insert(2);
    uniqueNums.insert(1);  // Duplicate ignored
    
    // Check existence
    if (uniqueNums.count(1)) {
        cout << "Found" << endl;
    }
    
    return 0;
}`,
              language: 'cpp'
            }
          ]
        },
        {
          id: 'templates',
          title: 'Templates',
          content: [
            {
              subtitle: 'Function Templates',
              description: 'Generic functions',
              code: `#include <iostream>
using namespace std;

// Function template
template <typename T>
T maximum(T a, T b) {
    return (a > b) ? a : b;
}

// Multiple type parameters
template <typename T, typename U>
auto add(T a, U b) -> decltype(a + b) {
    return a + b;
}

int main() {
    cout << maximum(10, 20) << endl;  // int
    cout << maximum(3.14, 2.71) << endl;  // double
    cout << maximum('a', 'z') << endl;  // char
    
    cout << add(5, 3.14) << endl;  // Mixed types
    
    return 0;
}`,
              language: 'cpp'
            },
            {
              subtitle: 'Class Templates',
              description: 'Generic classes',
              code: `#include <iostream>
using namespace std;

template <typename T>
class Box {
private:
    T value;
    
public:
    Box(T v) : value(v) {}
    
    T getValue() const { return value; }
    
    void setValue(T v) { value = v; }
    
    void display() {
        cout << "Value: " << value << endl;
    }
};

int main() {
    Box<int> intBox(42);
    intBox.display();
    
    Box<string> strBox("Hello");
    strBox.display();
    
    Box<double> dblBox(3.14);
    dblBox.display();
    
    return 0;
}`,
              language: 'cpp'
            }
          ]
        },
        {
          id: 'modern-cpp',
          title: 'Modern C++ (C++11/14/17)',
          content: [
            {
              subtitle: 'Lambda Expressions',
              description: 'Anonymous functions',
              code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    // Basic lambda
    auto greet = []() {
        cout << "Hello!" << endl;
    };
    greet();
    
    // Lambda with parameters
    auto add = [](int a, int b) {
        return a + b;
    };
    cout << add(5, 3) << endl;
    
    // Capture by value
    int x = 10;
    auto addX = [x](int y) { return x + y; };
    
    // Capture by reference
    auto increment = [&x]() { x++; };
    
    // Use with algorithms
    vector<int> nums = {1, 2, 3, 4, 5};
    
    // For each
    for_each(nums.begin(), nums.end(), [](int n) {
        cout << n * 2 << " ";
    });
    
    // Find if
    auto it = find_if(nums.begin(), nums.end(), [](int n) {
        return n > 3;
    });
    
    return 0;
}`,
              language: 'cpp'
            }
          ]
        }
      ]
    },
    'go-basics': {
      id: 'go-basics',
      title: 'Go Programming',
      category: 'Go',
      categoryColor: 'bg-cyan-600/10 text-cyan-700 border-cyan-600/20',
      description: 'Go language syntax, concurrency patterns, and idiomatic Go programming',
      tags: ['Syntax', 'Goroutines', 'Channels', 'Packages'],
      lastUpdated: '2026-01-08',
      difficulty: 'Intermediate',
      views: 19800,
      rating: 4.7,
      sections: [
        {
          id: 'basics',
          title: 'Go Basics',
          content: [
            {
              subtitle: 'Variables & Types',
              description: 'Variable declarations and basic types',
              code: `package main

import "fmt"

func main() {
    // Variable declarations
    var name string = "Alice"
    var age int = 30
    var price float64 = 19.99
    var isActive bool = true
    
    // Short declaration
    city := "New York"
    count := 42
    
    // Multiple declarations
    var (
        firstName string = "John"
        lastName  string = "Doe"
        userAge   int    = 25
    )
    
    // Constants
    const Pi = 3.14159
    const MaxSize = 100
    
    // Type conversion
    var x int = 10
    var y float64 = float64(x)
    
    fmt.Println(name, age, city)
}`,
              language: 'go'
            },
            {
              subtitle: 'Control Flow',
              description: 'Conditionals and loops',
              code: `package main

import "fmt"

func main() {
    // If statement
    age := 18
    if age >= 18 {
        fmt.Println("Adult")
    } else {
        fmt.Println("Minor")
    }
    
    // If with initialization
    if num := 10; num > 5 {
        fmt.Println("Greater than 5")
    }
    
    // Switch
    day := "Monday"
    switch day {
    case "Monday": fmt.Println("Start of week")
    case "Friday": fmt.Println("End of week")
    default:
        fmt.Println("Midweek")
    }
    
    // For loop (only loop in Go)
    for i := 0; i < 5; i++ {
        fmt.Println(i)
    }
    
    // While-style loop
    count := 0
    for count < 5 {
        fmt.Println(count)
        count++
    }
    
    // Infinite loop
    for {
        // break to exit
        break
    }
    
    // Range over slice
    nums := []int{1, 2, 3, 4, 5}
    for index, value := range nums {
        fmt.Println(index, value)
    }
}`,
              language: 'go'
            }
          ]
        },
        {
          id: 'functions',
          title: 'Functions',
          content: [
            {
              subtitle: 'Function Basics',
              description: 'Define and call functions',
              code: `package main

import "fmt"

// Basic function
func greet(name string) {
    fmt.Println("Hello,", name)
}

// Function with return
func add(a int, b int) int {
    return a + b
}

// Multiple return values
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, fmt.Errorf("division by zero")
    }
    return a / b, nil
}

// Named return values
func getStats(nums []int) (min, max, sum int) {
    min = nums[0]
    max = nums[0]
    for _, n := range nums {
        if n < min {
            min = n
        }
        if n > max {
            max = n
        }
        sum += n
    }
    return  // Naked return
}

// Variadic function
func sum(nums ...int) int {
    total := 0
    for _, n := range nums {
        total += n
    }
    return total
}

func main() {
    greet("Alice")
    result := add(5, 3)
    fmt.Println(result)
    
    quotient, err := divide(10, 2)
    if err != nil {
        fmt.Println("Error:", err)
    } else {
        fmt.Println(quotient)
    }
    
    total := sum(1, 2, 3, 4, 5)
    fmt.Println(total)
}`,
              language: 'go'
            },
            {
              subtitle: 'Closures & Defer',
              description: 'Anonymous functions and deferred execution',
              code: `package main

import "fmt"

// Closure
func counter() func() int {
    count := 0
    return func() int {
        count++
        return count
    }
}

func main() {
    // Anonymous function
    add := func(a, b int) int {
        return a + b
    }
    fmt.Println(add(5, 3))
    
    // Closure usage
    increment := counter()
    fmt.Println(increment())  // 1
    fmt.Println(increment())  // 2
    fmt.Println(increment())  // 3
    
    // Defer (executes after function returns)
    defer fmt.Println("World")
    fmt.Println("Hello")
    // Output: Hello World
    
    // Multiple defers (LIFO order)
    defer fmt.Println("1")
    defer fmt.Println("2")
    defer fmt.Println("3")
    // Output: 3 2 1
}`,
              language: 'go'
            }
          ]
        },
        {
          id: 'data-structures',
          title: 'Data Structures',
          content: [
            {
              subtitle: 'Arrays & Slices',
              description: 'Fixed and dynamic arrays',
              code: `package main

import "fmt"

func main() {
    // Array (fixed size)
    var arr [5]int
    arr[0] = 1
    arr[1] = 2
    
    // Array literal
    nums := [5]int{1, 2, 3, 4, 5}
    
    // Slice (dynamic)
    var slice []int
    slice = []int{1, 2, 3}
    
    // Append to slice
    slice = append(slice, 4, 5)
    
    // Make slice with capacity
    s := make([]int, 5)      // len=5, cap=5
    s2 := make([]int, 0, 10) // len=0, cap=10
    
    // Slice operations
    numbers := []int{1, 2, 3, 4, 5}
    fmt.Println(numbers[1:3])   // [2 3]
    fmt.Println(numbers[:3])    // [1 2 3]
    fmt.Println(numbers[2:])    // [3 4 5]
    
    // Length and capacity
    fmt.Println(len(slice))
    fmt.Println(cap(slice))
}`,
              language: 'go'
            },
            {
              subtitle: 'Maps',
              description: 'Key-value pairs',
              code: `package main

import "fmt"

func main() {
    // Create map
    ages := make(map[string]int)
    ages["Alice"] = 30
    ages["Bob"] = 25
    
    // Map literal
    scores := map[string]int{
        "Alice":   95,
        "Bob":     87,
        "Charlie": 92,
    }
    
    // Access map
    age := ages["Alice"]
    fmt.Println(age)
    
    // Check if key exists
    value, exists := ages["Alice"]
    if exists {
        fmt.Println("Found:", value)
    }
    
    // Delete key
    delete(ages, "Bob")
    
    // Iterate map
    for name, age := range ages {
        fmt.Println(name, age)
    }
}`,
              language: 'go'
            }
          ]
        },
        {
          id: 'structs',
          title: 'Structs & Methods',
          content: [
            {
              subtitle: 'Struct Definition',
              description: 'Define custom types',
              code: `package main

import "fmt"

// Struct definition
type Person struct {
    Name string
    Age  int
    City string
}

// Method with value receiver
func (p Person) Greet() {
    fmt.Printf("Hello, I'm %s\n", p.Name)
}

// Method with pointer receiver
func (p *Person) Birthday() {
    p.Age++
}

func main() {
    // Create struct
    person1 := Person{
        Name: "Alice",
        Age:  30,
        City: "New York",
    }
    
    // Short form
    person2 := Person{"Bob", 25, "LA"}
    
    // Access fields
    fmt.Println(person1.Name)
    
    // Call methods
    person1.Greet()
    person1.Birthday()
    fmt.Println(person1.Age)  // 31
}`,
              language: 'go'
            },
            {
              subtitle: 'Interfaces',
              description: 'Define behavior contracts',
              code: `package main

import "fmt"

// Interface definition
type Shape interface {
    Area() float64
    Perimeter() float64
}

// Rectangle implements Shape
type Rectangle struct {
    Width  float64
    Height float64
}

func (r Rectangle) Area() float64 {
    return r.Width * r.Height
}

func (r Rectangle) Perimeter() float64 {
    return 2 * (r.Width + r.Height)
}

// Circle implements Shape
type Circle struct {
    Radius float64
}

func (c Circle) Area() float64 {
    return 3.14159 * c.Radius * c.Radius
}

func (c Circle) Perimeter() float64 {
    return 2 * 3.14159 * c.Radius
}

func printShapeInfo(s Shape) {
    fmt.Printf("Area: %.2f\n", s.Area())
    fmt.Printf("Perimeter: %.2f\n", s.Perimeter())
}

func main() {
    rect := Rectangle{Width: 10, Height: 5}
    circle := Circle{Radius: 7}
    
    printShapeInfo(rect)
    printShapeInfo(circle)
}`,
              language: 'go'
            }
          ]
        },
        {
          id: 'concurrency',
          title: 'Concurrency',
          content: [
            {
              subtitle: 'Goroutines',
              description: 'Lightweight concurrent functions',
              code: `package main

import (
    "fmt"
    "time"
)

func sayHello(name string) {
    for i := 0; i < 3; i++ {
        fmt.Println("Hello", name)
        time.Sleep(100 * time.Millisecond)
    }
}

func main() {
    // Run function concurrently
    go sayHello("Alice")
    go sayHello("Bob")
    
    // Anonymous goroutine
    go func() {
        fmt.Println("Anonymous goroutine")
    }()
    
    // Wait for goroutines
    time.Sleep(500 * time.Millisecond)
    
    fmt.Println("Main function")
}`,
              language: 'go'
            },
            {
              subtitle: 'Channels',
              description: 'Communicate between goroutines',
              code: `package main

import "fmt"

func main() {
    // Create channel
    ch := make(chan int)
    
    // Send to channel (in goroutine)
    go func() {
        ch <- 42  // Send value
    }()
    
    // Receive from channel
    value := <-ch
    fmt.Println(value)
    
    // Buffered channel
    buffered := make(chan string, 2)
    buffered <- "Hello"
    buffered <- "World"
    fmt.Println(<-buffered)
    fmt.Println(<-buffered)
    
    // Range over channel
    jobs := make(chan int, 5)
    go func() {
        for i := 1; i <= 5; i++ {
            jobs <- i
        }
        close(jobs)  // Close channel
    }()
    
    for job := range jobs {
        fmt.Println("Job:", job)
    }
    
    // Select statement
    ch1 := make(chan string)
    ch2 := make(chan string)
    
    go func() { ch1 <- "from ch1" }()
    go func() { ch2 <- "from ch2" }()
    
    select {
    case msg1 := <-ch1:
        fmt.Println(msg1)
    case msg2 := <-ch2:
        fmt.Println(msg2)
    }
}`,
              language: 'go'
            }
          ]
        }
      ]
    },
    'html-css-basics': {
      id: 'html-css-basics',
      title: 'HTML & CSS3',
      category: 'HTML & CSS3',
      categoryColor: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
      description: 'Semantic HTML5 elements, CSS Grid, Flexbox, and responsive design techniques',
      tags: ['HTML5', 'CSS3', 'Flexbox', 'Grid', 'Responsive'],
      lastUpdated: '2026-01-10',
      difficulty: 'Beginner',
      views: 45230,
      rating: 4.8,
      sections: [
        {
          id: 'html-basics',
          title: 'HTML5 Basics',
          content: [
            {
              subtitle: 'Semantic HTML Elements',
              description: 'Modern HTML5 semantic tags',
              code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <header>
        <nav>
            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
            </ul>
        </nav>
    </header>
    
    <main>
        <article>
            <h1>Article Title</h1>
            <section>
                <h2>Section Title</h2>
                <p>Content here</p>
            </section>
        </article>
        
        <aside>
            <h3>Sidebar</h3>
            <p>Additional content</p>
        </aside>
    </main>
    
    <footer>
        <p>&copy; 2026 Company</p>
    </footer>
</body>
</html>`,
              language: 'html'
            },
            {
              subtitle: 'Forms & Input Types',
              description: 'HTML5 form elements and validation',
              code: `<form action="/submit" method="POST">
    <label for="email">Email:</label>
    <input type="email" id="email" name="email" required>
    
    <label for="password">Password:</label>
    <input type="password" id="password" name="password" minlength="8" required>
    
    <label for="date">Date:</label>
    <input type="date" id="date" name="date">
    
    <label for="color">Color:</label>
    <input type="color" id="color" name="color">
    
    <label for="range">Range:</label>
    <input type="range" id="range" name="range" min="0" max="100">
    
    <label for="file">File:</label>
    <input type="file" id="file" name="file" accept="image/*">
    
    <select name="country">
        <option value="us">United States</option>
        <option value="uk">United Kingdom</option>
    </select>
    
    <textarea name="message" rows="4" cols="50"></textarea>
    
    <button type="submit">Submit</button>
</form>`,
              language: 'html'
            }
          ]
        },
        {
          id: 'css-basics',
          title: 'CSS3 Fundamentals',
          content: [
            {
              subtitle: 'CSS Selectors & Properties',
              description: 'Advanced selectors and CSS properties',
              code: `/* Element selector */
p { color: blue; }

/* Class selector */
.button { background: #007bff; }

/* ID selector */
#header { height: 60px; }

/* Attribute selector */
input[type="text"] { border: 1px solid #ccc; }

/* Pseudo-classes */
a:hover { color: red; }
li:first-child { font-weight: bold; }
tr:nth-child(even) { background: #f0f0f0; }

/* Pseudo-elements */
p::before { content: "→ "; }
p::after { content: " ←"; }

/* CSS Variables */
:root {
  --primary-color: #007bff;
  --spacing: 20px;
}

.button {
  background: var(--primary-color);
  padding: var(--spacing);
}`,
              language: 'css'
            },
            {
              subtitle: 'Flexbox Layout',
              description: 'Flexible box layout system',
              code: `.container {
  display: flex;
  flex-direction: row; /* row | column */
  justify-content: space-between; /* flex-start | center | space-around */
  align-items: center; /* flex-start | flex-end | stretch */
  gap: 20px;
  flex-wrap: wrap;
}

.item {
  flex: 1; /* flex-grow: 1, flex-shrink: 1, flex-basis: 0 */
}

.item-grow {
  flex-grow: 2; /* Takes 2x space */
}

.item-fixed {
  flex: 0 0 200px; /* Fixed width */
}

/* Center content */
.center-box {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}`,
              language: 'css'
            },
            {
              subtitle: 'CSS Grid Layout',
              description: 'Two-dimensional grid system',
              code: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto;
  gap: 20px;
}

/* Named grid areas */
.layout {
  display: grid;
  grid-template-areas:
    "header header header"
    "sidebar main main"
    "footer footer footer";
  grid-template-columns: 200px 1fr 1fr;
  gap: 10px;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }

/* Responsive grid */
.responsive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}`,
              language: 'css'
            },
            {
              subtitle: 'Responsive Design',
              description: 'Media queries and mobile-first approach',
              code: `/* Mobile first */
.container {
  padding: 10px;
}

/* Tablet */
@media (min-width: 768px) {
  .container {
    padding: 20px;
    max-width: 720px;
    margin: 0 auto;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .container {
    max-width: 960px;
  }
}

/* Large desktop */
@media (min-width: 1280px) {
  .container {
    max-width: 1200px;
  }
}

/* Orientation */
@media (orientation: landscape) {
  .container {
    flex-direction: row;
  }
}`,
              language: 'css'
            }
          ]
        }
      ]
    },
    'html-canvas-basics': {
      id: 'html-canvas-basics',
      title: 'HTML Canvas',
      category: 'HTML Canvas',
      categoryColor: 'bg-orange-500/10 text-orange-600 border-orange-500/20',
      description: 'Canvas API for 2D graphics, animations, and interactive visualizations',
      tags: ['Canvas', '2D Graphics', 'Animations', 'Drawing'],
      lastUpdated: '2026-01-10',
      difficulty: 'Advanced',
      views: 15200,
      rating: 4.6,
      sections: [
        {
          id: 'canvas-basics',
          title: 'Canvas Basics',
          content: [
            {
              subtitle: 'Setting Up Canvas',
              description: 'Initialize canvas and get 2D context',
              code: `<canvas id="myCanvas" width="800" height="600"></canvas>

<script>
const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size dynamically
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Get canvas dimensions
const width = canvas.width;
const height = canvas.height;
</script>`,
              language: 'javascript'
            },
            {
              subtitle: 'Drawing Shapes',
              description: 'Draw rectangles, circles, and paths',
              code: `const ctx = canvas.getContext('2d');

// Rectangle
ctx.fillStyle = 'blue';
ctx.fillRect(10, 10, 100, 50);

ctx.strokeStyle = 'red';
ctx.lineWidth = 2;
ctx.strokeRect(120, 10, 100, 50);

// Circle/Arc
ctx.beginPath();
ctx.arc(200, 200, 50, 0, Math.PI * 2);
ctx.fillStyle = 'green';
ctx.fill();
ctx.stroke();

// Path
ctx.beginPath();
ctx.moveTo(50, 50);
ctx.lineTo(150, 50);
ctx.lineTo(100, 150);
ctx.closePath();
ctx.fillStyle = 'purple';
ctx.fill();
ctx.stroke();`,
              language: 'javascript'
            },
            {
              subtitle: 'Text & Images',
              description: 'Render text and images on canvas',
              code: `const ctx = canvas.getContext('2d');

// Text
ctx.font = '30px Arial';
ctx.fillStyle = 'black';
ctx.fillText('Hello Canvas', 10, 50);

ctx.strokeStyle = 'blue';
ctx.strokeText('Outlined Text', 10, 100);

// Text alignment
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText('Centered', canvas.width / 2, canvas.height / 2);

// Images
const img = new Image();
img.onload = function() {
  ctx.drawImage(img, 0, 0);
  // Draw scaled
  ctx.drawImage(img, 100, 100, 200, 200);
  // Draw cropped
  ctx.drawImage(img, 50, 50, 100, 100, 0, 0, 200, 200);
};
img.src = 'image.png';`,
              language: 'javascript'
            },
            {
              subtitle: 'Animations',
              description: 'Create smooth animations with requestAnimationFrame',
              code: `let x = 0;
let y = 0;
let dx = 2;
let dy = 2;

function animate() {
  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Update position
  x += dx;
  y += dy;
  
  // Bounce off walls
  if (x + 50 > canvas.width || x < 0) dx = -dx;
  if (y + 50 > canvas.height || y < 0) dy = -dy;
  
  // Draw
  ctx.fillStyle = 'blue';
  ctx.fillRect(x, y, 50, 50);
  
  // Continue animation
  requestAnimationFrame(animate);
}

animate();`,
              language: 'javascript'
            }
          ]
        }
      ]
    },
    'php-basics': {
      id: 'php-basics',
      title: 'PHP Fundamentals',
      category: 'PHP',
      categoryColor: 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20',
      description: 'PHP syntax, functions, OOP, and Laravel framework basics',
      tags: ['Syntax', 'Functions', 'OOP', 'Laravel'],
      lastUpdated: '2026-01-10',
      difficulty: 'Intermediate',
      views: 32100,
      rating: 4.7,
      sections: [
        {
          id: 'php-basics',
          title: 'PHP Basics',
          content: [
            {
              subtitle: 'Variables & Data Types',
              description: 'PHP variable declarations and types',
              code: `<?php
// Variables
$name = "Alice";
$age = 30;
$price = 19.99;
$isActive = true;

// Arrays
$fruits = array("apple", "banana", "cherry");
$fruits = ["apple", "banana", "cherry"]; // Short syntax

// Associative arrays
$person = [
    "name" => "Alice",
    "age" => 30,
    "city" => "New York"
];

// Type checking
var_dump($name);  // string(5) "Alice"
gettype($age);    // "integer"
is_string($name); // true`,
              language: 'php'
            },
            {
              subtitle: 'Functions',
              description: 'Define and call functions',
              code: `<?php
// Basic function
function greet($name) {
    return "Hello, " . $name . "!";
}

echo greet("Alice");

// Function with default parameters
function power($base, $exponent = 2) {
    return pow($base, $exponent);
}

echo power(3);    // 9
echo power(3, 3); // 27

// Type declarations
function add(int $a, int $b): int {
    return $a + $b;
}

// Variable functions
$func = "greet";
echo $func("Bob");

// Anonymous functions (closures)
$multiply = function($a, $b) {
    return $a * $b;
};

echo $multiply(5, 3); // 15`,
              language: 'php'
            },
            {
              subtitle: 'Classes & Objects',
              description: 'Object-oriented programming in PHP',
              code: `<?php
class Person {
    // Properties
    public $name;
    private $age;
    protected $email;
    
    // Constructor
    public function __construct($name, $age, $email) {
        $this->name = $name;
        $this->age = $age;
        $this->email = $email;
    }
    
    // Methods
    public function greet() {
        return "Hello, I'm " . $this->name;
    }
    
    public function getAge() {
        return $this->age;
    }
}

// Create instance
$person = new Person("Alice", 30, "alice@example.com");
echo $person->greet();
echo $person->getAge();

// Inheritance
class Employee extends Person {
    private $salary;
    
    public function __construct($name, $age, $email, $salary) {
        parent::__construct($name, $age, $email);
        $this->salary = $salary;
    }
    
    public function getSalary() {
        return $this->salary;
    }
}`,
              language: 'php'
            }
          ]
        }
      ]
    },
    'c-basics': {
      id: 'c-basics',
      title: 'C Programming',
      category: 'C',
      categoryColor: 'bg-gray-600/10 text-gray-700 border-gray-600/20',
      description: 'C programming fundamentals, memory management, and system-level programming',
      tags: ['Syntax', 'Pointers', 'Memory', 'System Programming'],
      lastUpdated: '2026-01-10',
      difficulty: 'Advanced',
      views: 28500,
      rating: 4.8,
      sections: [
        {
          id: 'c-basics',
          title: 'C Basics',
          content: [
            {
              subtitle: 'Variables & Data Types',
              description: 'Basic C data types and declarations',
              code: `#include <stdio.h>

int main() {
    // Basic types
    int age = 25;
    float price = 19.99f;
    double pi = 3.14159;
    char grade = 'A';
    
    // Constants
    const int MAX_SIZE = 100;
    #define PI 3.14159
    
    // Arrays
    int numbers[5] = {1, 2, 3, 4, 5};
    char name[] = "Alice";
    
    // Strings
    char str[20] = "Hello, World!";
    
    printf("Age: %d\\n", age);
    printf("Price: %.2f\\n", price);
    printf("Grade: %c\\n", grade);
    printf("Name: %s\\n", name);
    
    return 0;
}`,
              language: 'c'
            },
            {
              subtitle: 'Pointers & Memory',
              description: 'Work with pointers and dynamic memory',
              code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10;
    int *ptr = &x;  // Pointer to x
    
    printf("Value: %d\\n", *ptr);  // 10
    printf("Address: %p\\n", ptr);
    
    *ptr = 20;  // Modify through pointer
    printf("x is now: %d\\n", x);  // 20
    
    // Dynamic memory allocation
    int *arr = (int*)malloc(5 * sizeof(int));
    if (arr != NULL) {
        for (int i = 0; i < 5; i++) {
            arr[i] = i + 1;
        }
        free(arr);  // Free memory
    }
    
    // Calloc (initialized to zero)
    int *zeros = (int*)calloc(5, sizeof(int));
    
    // Realloc (resize)
    zeros = (int*)realloc(zeros, 10 * sizeof(int));
    free(zeros);
    
    return 0;
}`,
              language: 'c'
            },
            {
              subtitle: 'Functions',
              description: 'Define and call functions',
              code: `#include <stdio.h>

// Function declaration
int add(int a, int b);
void printMessage(char *message);

int main() {
    int result = add(5, 3);
    printf("Sum: %d\\n", result);
    printMessage("Hello, C!");
    return 0;
}

// Function definition
int add(int a, int b) {
    return a + b;
}

void printMessage(char *message) {
    printf("%s\\n", message);
}

// Function with pointers
void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 10, y = 20;
    swap(&x, &y);
    printf("x: %d, y: %d\\n", x, y);  // x: 20, y: 10
    return 0;
}`,
              language: 'c'
            }
          ]
        }
      ]
    },
    'csharp-basics': {
      id: 'csharp-basics',
      title: 'C# Programming',
      category: 'C#',
      categoryColor: 'bg-purple-600/10 text-purple-700 border-purple-600/20',
      description: 'C# language features, .NET framework, LINQ, and async programming patterns',
      tags: ['Syntax', 'LINQ', 'Async', '.NET'],
      lastUpdated: '2026-01-10',
      difficulty: 'Intermediate',
      views: 29800,
      rating: 4.7,
      sections: [
        {
          id: 'csharp-basics',
          title: 'C# Basics',
          content: [
            {
              subtitle: 'Variables & Types',
              description: 'C# data types and variable declarations',
              code: `using System;

class Program {
    static void Main() {
        // Value types
        int age = 25;
        double price = 19.99;
        bool isActive = true;
        char grade = 'A';
        
        // Reference types
        string name = "Alice";
        object obj = new object();
        
        // Nullable types
        int? nullableInt = null;
        bool? nullableBool = null;
        
        // Var keyword (type inference)
        var count = 10;  // int
        var message = "Hello";  // string
        
        // Constants
        const int MAX_SIZE = 100;
        const double PI = 3.14159;
        
        Console.WriteLine($"Name: {name}, Age: {age}");
    }
}`,
              language: 'csharp'
            },
            {
              subtitle: 'Classes & Objects',
              description: 'Object-oriented programming in C#',
              code: `using System;

// Class definition
public class Person {
    // Properties
    public string Name { get; set; }
    private int age;
    
    // Constructor
    public Person(string name, int age) {
        Name = name;
        this.age = age;
    }
    
    // Method
    public void Greet() {
        Console.WriteLine($"Hello, I'm {Name}");
    }
    
    // Property with getter/setter
    public int Age {
        get { return age; }
        set {
            if (value > 0) {
                age = value;
            }
        }
    }
}

// Inheritance
public class Employee : Person {
    public decimal Salary { get; set; }
    
    public Employee(string name, int age, decimal salary) 
        : base(name, age) {
        Salary = salary;
    }
}

// Usage
var person = new Person("Alice", 30);
person.Greet();
person.Age = 31;`,
              language: 'csharp'
            },
            {
              subtitle: 'LINQ & Collections',
              description: 'Language Integrated Query',
              code: `using System;
using System.Linq;
using System.Collections.Generic;

var numbers = new List<int> { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 };

// LINQ query syntax
var evens = from n in numbers
            where n % 2 == 0
            select n;

// LINQ method syntax
var evens2 = numbers.Where(n => n % 2 == 0);
var doubled = numbers.Select(n => n * 2);
var sum = numbers.Sum();
var max = numbers.Max();
var min = numbers.Min();
var average = numbers.Average();

// Filter and transform
var result = numbers
    .Where(n => n > 5)
    .Select(n => n * n)
    .ToList();

// First/Last
var first = numbers.First();
var last = numbers.Last();
var firstOrDefault = numbers.FirstOrDefault(n => n > 100);`,
              language: 'csharp'
            },
            {
              subtitle: 'Async Programming',
              description: 'Asynchronous operations with async/await',
              code: `using System;
using System.Net.Http;
using System.Threading.Tasks;

// Async method
public async Task<string> FetchDataAsync() {
    using (var client = new HttpClient()) {
        var response = await client.GetStringAsync("https://api.example.com/data");
        return response;
    }
}

// Async Main (C# 7.1+)
static async Task Main(string[] args) {
    var data = await FetchDataAsync();
    Console.WriteLine(data);
}

// Multiple async operations
public async Task ProcessDataAsync() {
    var task1 = FetchDataAsync();
    var task2 = FetchDataAsync();
    
    var results = await Task.WhenAll(task1, task2);
    
    // Or wait for first to complete
    var firstResult = await Task.WhenAny(task1, task2);
}`,
              language: 'csharp'
            }
          ]
        }
      ]
    },
    'kotlin-basics': {
      id: 'kotlin-basics',
      title: 'Kotlin Programming',
      category: 'Kotlin',
      categoryColor: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
      description: 'Kotlin syntax, null safety, coroutines, and Android development essentials',
      tags: ['Syntax', 'Null Safety', 'Coroutines', 'Android'],
      lastUpdated: '2026-01-10',
      difficulty: 'Intermediate',
      views: 24500,
      rating: 4.8,
      sections: [
        {
          id: 'kotlin-basics',
          title: 'Kotlin Basics',
          content: [
            {
              subtitle: 'Variables & Types',
              description: 'Kotlin variable declarations and type system',
              code: `// Variables
var mutableVar = "Can change"
val immutableVal = "Cannot change"

// Type annotations
var name: String = "Alice"
var age: Int = 30
var price: Double = 19.99
var isActive: Boolean = true

// Null safety
var nullable: String? = null
var nonNullable: String = "Not null"

// Safe call operator
val length = nullable?.length  // Returns null if nullable is null

// Elvis operator
val result = nullable?.length ?: 0  // Default to 0 if null

// Not-null assertion (use carefully!)
val forced = nullable!!.length  // Throws if null

// Arrays and lists
val numbers = arrayOf(1, 2, 3)
val list = listOf("apple", "banana", "cherry")
val mutableList = mutableListOf(1, 2, 3)`,
              language: 'kotlin'
            },
            {
              subtitle: 'Functions',
              description: 'Function definitions and lambda expressions',
              code: `// Basic function
fun greet(name: String): String {
    return "Hello, $name!"
}

// Single expression function
fun add(a: Int, b: Int) = a + b

// Default parameters
fun power(base: Int, exponent: Int = 2) = Math.pow(base.toDouble(), exponent.toDouble())

// Named parameters
power(base = 3, exponent = 3)
power(exponent = 3, base = 3)  // Order doesn't matter

// Extension functions
fun String.removeSpaces(): String {
    return this.replace(" ", "")
}

val text = "Hello World".removeSpaces()  // "HelloWorld"

// Lambda expressions
val multiply = { a: Int, b: Int -> a * b }
val result = multiply(5, 3)  // 15

// Higher-order functions
fun operate(a: Int, b: Int, operation: (Int, Int) -> Int): Int {
    return operation(a, b)
}

val sum = operate(5, 3) { x, y -> x + y }`,
              language: 'kotlin'
            },
            {
              subtitle: 'Classes & Objects',
              description: 'Object-oriented programming in Kotlin',
              code: `// Data class
data class Person(val name: String, val age: Int)

val person = Person("Alice", 30)
println(person.name)  // Alice

// Regular class
class Employee(val name: String, val age: Int) {
    var salary: Double = 0.0
    
    fun greet() {
        println("Hello, I'm $name")
    }
}

// Inheritance
open class Animal(val name: String) {
    open fun makeSound() {
        println("Some sound")
    }
}

class Dog(name: String) : Animal(name) {
    override fun makeSound() {
        println("$name says Woof!")
    }
}

// Companion object (static)
class MathUtils {
    companion object {
        fun add(a: Int, b: Int) = a + b
    }
}

val result = MathUtils.add(5, 3)`,
              language: 'kotlin'
            },
            {
              subtitle: 'Coroutines',
              description: 'Asynchronous programming with coroutines',
              code: `import kotlinx.coroutines.*

// Suspend function
suspend fun fetchData(): String {
    delay(1000)  // Simulate network call
    return "Data"
}

// Launch coroutine
fun main() {
    GlobalScope.launch {
        val data = fetchData()
        println(data)
    }
    Thread.sleep(2000)  // Wait for coroutine
}

// Async/await pattern
suspend fun fetchMultiple(): List<String> {
    val deferred1 = GlobalScope.async { fetchData() }
    val deferred2 = GlobalScope.async { fetchData() }
    
    return listOf(deferred1.await(), deferred2.await())
}

// Coroutine scope
runBlocking {
    val data = fetchData()
    println(data)
}`,
              language: 'kotlin'
            }
          ]
        }
      ]
    },
    'rust-basics': {
      id: 'rust-basics',
      title: 'Rust Programming',
      category: 'Rust',
      categoryColor: 'bg-orange-600/10 text-orange-700 border-orange-600/20',
      description: 'Rust ownership model, borrowing, lifetimes, and safe systems programming',
      tags: ['Ownership', 'Borrowing', 'Lifetimes', 'Memory Safety'],
      lastUpdated: '2026-01-10',
      difficulty: 'Advanced',
      views: 18900,
      rating: 4.9,
      sections: [
        {
          id: 'rust-basics',
          title: 'Rust Basics',
          content: [
            {
              subtitle: 'Variables & Types',
              description: 'Rust variable declarations and type system',
              code: `// Variables (immutable by default)
let x = 5;
let name = "Alice";

// Mutable variables
let mut count = 0;
count += 1;

// Type annotations
let age: i32 = 30;
let price: f64 = 19.99;
let is_active: bool = true;

// Tuples
let tuple: (i32, f64, bool) = (10, 3.14, true);
let (x, y, z) = tuple;

// Arrays
let arr = [1, 2, 3, 4, 5];
let first = arr[0];

// Vectors
let mut vec = Vec::new();
vec.push(1);
vec.push(2);

let vec2 = vec![1, 2, 3];

// Strings
let s1 = "Hello";  // &str (string slice)
let s2 = String::from("World");  // String (owned)`,
              language: 'rust'
            },
            {
              subtitle: 'Ownership & Borrowing',
              description: 'Rust ownership system',
              code: `// Ownership
let s1 = String::from("hello");
let s2 = s1;  // s1 moved to s2, s1 no longer valid
// println!("{}", s1);  // Error! s1 no longer valid

// Clone (deep copy)
let s1 = String::from("hello");
let s2 = s1.clone();  // Both valid

// Borrowing (references)
let s1 = String::from("hello");
let len = calculate_length(&s1);  // Borrow s1
println!("{}", s1);  // Still valid

fn calculate_length(s: &String) -> usize {
    s.len()
}

// Mutable references
let mut s = String::from("hello");
change(&mut s);

fn change(s: &mut String) {
    s.push_str(", world");
}

// Only one mutable reference at a time
let mut s = String::from("hello");
let r1 = &mut s;
// let r2 = &mut s;  // Error!`,
              language: 'rust'
            },
            {
              subtitle: 'Functions & Structs',
              description: 'Functions and custom types',
              code: `// Functions
fn add(a: i32, b: i32) -> i32 {
    a + b  // No semicolon = return value
}

fn greet(name: &str) {
    println!("Hello, {}!", name);
}

// Structs
struct Person {
    name: String,
    age: u32,
}

let person = Person {
    name: String::from("Alice"),
    age: 30,
};

// Methods
impl Person {
    fn new(name: String, age: u32) -> Person {
        Person { name, age }
    }
    
    fn greet(&self) {
        println!("Hello, I'm {}", self.name);
    }
}

let person = Person::new(String::from("Alice"), 30);
person.greet();`,
              language: 'rust'
            }
          ]
        }
      ]
    },
    'swift-basics': {
      id: 'swift-basics',
      title: 'Swift Programming',
      category: 'Swift',
      categoryColor: 'bg-orange-500/10 text-orange-600 border-orange-500/20',
      description: 'Swift language features, optionals, protocols, and iOS development fundamentals',
      tags: ['Syntax', 'Optionals', 'Protocols', 'iOS'],
      lastUpdated: '2026-01-10',
      difficulty: 'Intermediate',
      views: 22300,
      rating: 4.7,
      sections: [
        {
          id: 'swift-basics',
          title: 'Swift Basics',
          content: [
            {
              subtitle: 'Variables & Types',
              description: 'Swift variable declarations and type system',
              code: `// Variables
var mutableVar = "Can change"
let immutableVal = "Cannot change"

// Type annotations
var name: String = "Alice"
var age: Int = 30
var price: Double = 19.99
var isActive: Bool = true

// Optionals
var optionalString: String? = nil
optionalString = "Hello"

// Optional binding
if let unwrapped = optionalString {
    print(unwrapped)
}

// Optional chaining
let length = optionalString?.count

// Nil coalescing
let result = optionalString ?? "Default"

// Force unwrap (use carefully!)
let forced = optionalString!

// Arrays
var numbers = [1, 2, 3, 4, 5]
numbers.append(6)

// Dictionaries
var person = ["name": "Alice", "age": "30"]
person["city"] = "New York"`,
              language: 'swift'
            },
            {
              subtitle: 'Functions & Closures',
              description: 'Function definitions and closures',
              code: `// Basic function
func greet(name: String) -> String {
    return "Hello, \\(name)!"
}

// Function with multiple return values
func getStats(numbers: [Int]) -> (min: Int, max: Int, sum: Int) {
    let min = numbers.min() ?? 0
    let max = numbers.max() ?? 0
    let sum = numbers.reduce(0, +)
    return (min, max, sum)
}

// Closures
let multiply = { (a: Int, b: Int) -> Int in
    return a * b
}

let result = multiply(5, 3)

// Trailing closure syntax
let numbers = [1, 2, 3, 4, 5]
let doubled = numbers.map { $0 * 2 }

// Escaping closures
func performAsync(completion: @escaping (String) -> Void) {
    DispatchQueue.main.async {
        completion("Done")
    }
}`,
              language: 'swift'
            },
            {
              subtitle: 'Classes & Protocols',
              description: 'Object-oriented programming and protocols',
              code: `// Class
class Person {
    var name: String
    var age: Int
    
    init(name: String, age: Int) {
        self.name = name
        self.age = age
    }
    
    func greet() {
        print("Hello, I'm \\(name)")
    }
}

// Struct (value type)
struct Point {
    var x: Double
    var y: Double
}

// Protocol
protocol Drawable {
    func draw()
    var area: Double { get }
}

// Protocol conformance
class Circle: Drawable {
    var radius: Double
    
    init(radius: Double) {
        self.radius = radius
    }
    
    func draw() {
        print("Drawing circle")
    }
    
    var area: Double {
        return Double.pi * radius * radius
    }
}

// Extension
extension String {
    func removeSpaces() -> String {
        return self.replacingOccurrences(of: " ", with: "")
    }
}`,
              language: 'swift'
            }
          ]
        }
      ]
    },
    'bash-basics': {
      id: 'bash-basics',
      title: 'Bash Scripting',
      category: 'Bash',
      categoryColor: 'bg-green-600/10 text-green-700 border-green-600/20',
      description: 'Shell scripting, command-line utilities, and automation with Bash',
      tags: ['Scripting', 'CLI', 'Automation', 'Shell'],
      lastUpdated: '2026-01-10',
      difficulty: 'Beginner',
      views: 31200,
      rating: 4.6,
      sections: [
        {
          id: 'bash-basics',
          title: 'Bash Basics',
          content: [
            {
              subtitle: 'Variables & Scripts',
              description: 'Bash variables and script structure',
              code: `#!/bin/bash

# Variables
name="Alice"
age=30
price=19.99

# Use variables
echo "Name: $name"
echo "Age: ${age}"

# Command substitution
current_date=$(date)
files=$(ls)

# Arrays
fruits=("apple" "banana" "cherry")
echo \${fruits[0]}  # apple
# To get all elements, use: echo \${fruits[*]}

# Read-only variables
readonly PI=3.14159

# Environment variables
echo $HOME
echo $PATH
export MY_VAR="value"`,
              language: 'bash'
            },
            {
              subtitle: 'Control Flow',
              description: 'Conditionals and loops',
              code: `#!/bin/bash

# If statement
if [ $age -ge 18 ]; then
    echo "Adult"
elif [ $age -ge 13 ]; then
    echo "Teenager"
else
    echo "Child"
fi

# Case statement
case $day in
    "Monday")
        echo "Start of week"
        ;;
    "Friday")
        echo "End of week"
        ;;
    *)
        echo "Midweek"
        ;;
esac

# For loop
for i in {1..5}; do
    echo $i
done

# For loop over array
for fruit in "apple" "banana" "cherry"; do
    echo $fruit
done

# While loop
count=0
while [ $count -lt 5 ]; do
    echo $count
    ((count++))
done

# Until loop
until [ $count -ge 10 ]; do
    echo $count
    ((count++))
done`,
              language: 'bash'
            },
            {
              subtitle: 'Functions & Scripts',
              description: 'Define functions and create scripts',
              code: `#!/bin/bash

# Function definition
greet() {
    local name=$1
    echo "Hello, $name!"
}

greet "Alice"

# Function with return value
add() {
    local a=$1
    local b=$2
    return $((a + b))
}

add 5 3
result=$?
echo "Sum: $result"

# Script arguments
echo "Script name: $0"
echo "First argument: $1"
echo "All arguments: $@"
echo "Number of arguments: $#"

# Check if file exists
if [ -f "file.txt" ]; then
    echo "File exists"
fi

# Check if directory exists
if [ -d "directory" ]; then
    echo "Directory exists"
fi`,
              language: 'bash'
            }
          ]
        }
      ]
    },
    'powershell-basics': {
      id: 'powershell-basics',
      title: 'PowerShell',
      category: 'PowerShell',
      categoryColor: 'bg-blue-600/10 text-blue-700 border-blue-600/20',
      description: 'PowerShell cmdlets, scripting, and Windows system administration',
      tags: ['Cmdlets', 'Scripting', 'Windows', 'Automation'],
      lastUpdated: '2026-01-10',
      difficulty: 'Intermediate',
      views: 18700,
      rating: 4.5,
      sections: [
        {
          id: 'powershell-basics',
          title: 'PowerShell Basics',
          content: [
            {
              subtitle: 'Variables & Types',
              description: 'PowerShell variables and data types',
              code: `# Variables
$name = "Alice"
$age = 30
$price = 19.99
$isActive = $true

# Type casting
[int]$count = "42"
[string]$number = 100

# Arrays
$fruits = @("apple", "banana", "cherry")
$numbers = 1, 2, 3, 4, 5

# Hashtables
$person = @{
    Name = "Alice"
    Age = 30
    City = "New York"
}

$person.Name
$person["Age"] = 31

# Variables scope
$script:globalVar = "Global"
$local:localVar = "Local"`,
              language: 'powershell'
            },
            {
              subtitle: 'Cmdlets & Pipelines',
              description: 'PowerShell cmdlets and pipeline operations',
              code: `# Get cmdlets
Get-Process
Get-Service
Get-ChildItem

# Set cmdlets
Set-Location C:\\Users
Set-Content file.txt "Content"

# Pipeline
Get-Process | Where-Object {$_.CPU -gt 100}
Get-Service | Select-Object Name, Status
Get-ChildItem | Sort-Object Length -Descending

# Filtering
Get-Process | Where-Object {$_.Name -like "*chrome*"}
Get-Service | Where-Object {$_.Status -eq "Running"}

# Selecting properties
Get-Process | Select-Object Name, Id, CPU
Get-Service | Select-Object -First 5

# Sorting
Get-Process | Sort-Object CPU -Descending
Get-ChildItem | Sort-Object Length`,
              language: 'powershell'
            },
            {
              subtitle: 'Functions & Scripts',
              description: 'PowerShell functions and scripts',
              code: `# Function definition
function Greet {
    param(
        [string]$Name
    )
    Write-Host "Hello, $Name!"
}

Greet -Name "Alice"

# Function with return value
function Add {
    param(
        [int]$A,
        [int]$B
    )
    return $A + $B
}

$result = Add -A 5 -B 3

# Advanced function
function Get-UserInfo {
    [CmdletBinding()]
    param(
        [Parameter(Mandatory=$true)]
        [string]$UserName,
        
        [Parameter(Mandatory=$false)]
        [switch]$Detailed
    )
    
    if ($Detailed) {
        Write-Host "Detailed info for $UserName"
    } else {
        Write-Host "Basic info for $UserName"
    }
}

Get-UserInfo -UserName "Alice" -Detailed`,
              language: 'powershell'
            }
          ]
        }
      ]
    },
    'markdown-basics': {
      id: 'markdown-basics',
      title: 'Markdown',
      category: 'Markdown',
      categoryColor: 'bg-gray-500/10 text-gray-600 border-gray-500/20',
      description: 'Markdown syntax for documentation, README files, and content formatting',
      tags: ['Syntax', 'Documentation', 'Formatting', 'README'],
      lastUpdated: '2026-01-10',
      difficulty: 'Beginner',
      views: 45200,
      rating: 4.8,
      sections: [
        {
          id: 'markdown-basics',
          title: 'Markdown Syntax',
          content: [
            {
              subtitle: 'Text Formatting',
              description: 'Basic text formatting',
              code: `# Heading 1
## Heading 2
### Heading 3

**Bold text**
*Italic text*
***Bold and italic***

~~Strikethrough~~

> Blockquote

Inline code with backticks

Code block (javascript):
// Code block
function hello() {
  console.log("Hello");
}

- Unordered list item
- Another item
  - Nested item

1. Ordered list
2. Second item
3. Third item

[Link text](https://example.com)
![Alt text](image.jpg)`,
              language: 'markdown'
            },
            {
              subtitle: 'Tables & More',
              description: 'Advanced Markdown features',
              code: `| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Row 1    | Data     | Data     |
| Row 2    | Data     | Data     |

---

Horizontal rule

- [x] Completed task
- [ ] Incomplete task

Code block (diff):
+ Added line
- Removed line`,
              language: 'markdown'
            }
          ]
        }
      ]
    },
    'json-basics': {
      id: 'json-basics',
      title: 'JSON',
      category: 'JSON',
      categoryColor: 'bg-green-500/10 text-green-600 border-green-500/20',
      description: 'JSON structure, parsing, and data interchange format best practices',
      tags: ['Data Format', 'API', 'Parsing', 'Structure'],
      lastUpdated: '2026-01-10',
      difficulty: 'Beginner',
      views: 52100,
      rating: 4.9,
      sections: [
        {
          id: 'json-basics',
          title: 'JSON Basics',
          content: [
            {
              subtitle: 'JSON Structure',
              description: 'JSON syntax and data types',
              code: `{
  "string": "value",
  "number": 42,
  "float": 3.14,
  "boolean": true,
  "null": null,
  "array": [1, 2, 3],
  "object": {
    "nested": "value"
  }
}

// Array of objects
[
  {
    "name": "Alice",
    "age": 30
  },
  {
    "name": "Bob",
    "age": 25
  }
]`,
              language: 'json'
            },
            {
              subtitle: 'JSON in JavaScript',
              description: 'Parse and stringify JSON',
              code: `// Parse JSON string
const jsonString = '{"name":"Alice","age":30}';
const obj = JSON.parse(jsonString);
console.log(obj.name);  // "Alice"

// Stringify object
const person = { name: "Alice", age: 30 };
const json = JSON.stringify(person);
console.log(json);  // '{"name":"Alice","age":30}'

// Pretty print
const pretty = JSON.stringify(person, null, 2);

// Parse with error handling
try {
  const data = JSON.parse(jsonString);
} catch (e) {
  console.error("Invalid JSON:", e);
}`,
              language: 'javascript'
            }
          ]
        }
      ]
    },
    'latex-basics': {
      id: 'latex-basics',
      title: 'LaTeX',
      category: 'LaTeX',
      categoryColor: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      description: 'LaTeX document preparation, mathematical typesetting, and academic writing',
      tags: ['Documentation', 'Math', 'Typesetting', 'Academic'],
      lastUpdated: '2026-01-10',
      difficulty: 'Intermediate',
      views: 18900,
      rating: 4.7,
      sections: [
        {
          id: 'latex-basics',
          title: 'LaTeX Basics',
          content: [
            {
              subtitle: 'Document Structure',
              description: 'Basic LaTeX document setup',
              code: `\\documentclass{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath}

\\title{My Document}
\\author{Author Name}
\\date{\\today}

\\begin{document}
\\maketitle

\\section{Introduction}
This is the introduction.

\\section{Main Content}
\\subsection{Subsection}
Content here.

\\end{document}`,
              language: 'latex'
            },
            {
              subtitle: 'Mathematical Expressions',
              description: 'Math mode and equations',
              code: `Inline math: $E = mc^2$

Display math:
\\[E = mc^2\\]

Numbered equation:
\\begin{equation}
\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}
\\end{equation}

Fractions: $\\frac{a}{b}$

Sum: $\\sum_{i=1}^{n} i$

Greek letters: $\\alpha, \\beta, \\gamma, \\pi$`,
              language: 'latex'
            }
          ]
        }
      ]
    },
    'matlab-basics': {
      id: 'matlab-basics',
      title: 'MATLAB',
      category: 'MATLAB',
      categoryColor: 'bg-yellow-600/10 text-yellow-700 border-yellow-600/20',
      description: 'MATLAB syntax, matrix operations, and scientific computing techniques',
      tags: ['Math', 'Matrices', 'Scientific Computing', 'Simulation'],
      lastUpdated: '2026-01-10',
      difficulty: 'Intermediate',
      views: 15200,
      rating: 4.6,
      sections: [
        {
          id: 'matlab-basics',
          title: 'MATLAB Basics',
          content: [
            {
              subtitle: 'Variables & Matrices',
              description: 'MATLAB variables and matrix operations',
              code: `% Variables
x = 10;
name = 'Alice';
isActive = true;

% Matrices
A = [1, 2, 3; 4, 5, 6];
B = [1 2 3; 4 5 6];  % Same as above

% Matrix operations
C = A + B;
D = A * B';
E = A .* B;  % Element-wise

% Special matrices
zeros(3, 3)  % 3x3 matrix of zeros
ones(2, 2)   % 2x2 matrix of ones
eye(3)       % 3x3 identity matrix
rand(3, 3)   % Random matrix`,
              language: 'matlab'
            },
            {
              subtitle: 'Functions & Scripts',
              description: 'MATLAB functions and scripts',
              code: `% Function definition
function result = add(a, b)
    result = a + b;
end

% Script file
% myScript.m
x = 1:10;
y = x.^2;
plot(x, y);

% Anonymous functions
f = @(x) x^2 + 2*x + 1;
result = f(5);

% Built-in functions
max(A)      % Maximum of each column
min(A)      % Minimum of each column
sum(A)      % Sum of each column
mean(A)     % Mean of each column`,
              language: 'matlab'
            }
          ]
        }
      ]
    },
    'sass-basics': {
      id: 'sass-basics',
      title: 'Sass',
      category: 'Sass',
      categoryColor: 'bg-pink-500/10 text-pink-600 border-pink-500/20',
      description: 'Sass preprocessor features, mixins, functions, and CSS architecture',
      tags: ['Preprocessor', 'Mixins', 'Variables', 'CSS'],
      lastUpdated: '2026-01-10',
      difficulty: 'Beginner',
      views: 28900,
      rating: 4.7,
      sections: [
        {
          id: 'sass-basics',
          title: 'Sass Basics',
          content: [
            {
              subtitle: 'Variables & Nesting',
              description: 'Sass variables and nested selectors',
              code: `// Variables
$primary-color: #007bff;
$font-size: 16px;
$spacing: 20px;

.button {
  background: $primary-color;
  font-size: $font-size;
  padding: $spacing;
  
  // Nesting
  &:hover {
    background: darken($primary-color, 10%);
  }
  
  &.active {
    background: lighten($primary-color, 10%);
  }
  
  .icon {
    margin-right: 10px;
  }
}`,
              language: 'scss'
            },
            {
              subtitle: 'Mixins & Functions',
              description: 'Reusable code with mixins',
              code: `// Mixin
@mixin flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

.container {
  @include flex-center;
}

// Mixin with parameters
@mixin button($bg-color, $text-color) {
  background: $bg-color;
  color: $text-color;
  padding: 10px 20px;
  border: none;
}

.primary-button {
  @include button(#007bff, white);
}

// Functions
@function calculate-rem($px) {
  @return $px / 16px * 1rem;
}

.text {
  font-size: calculate-rem(24px);
}`,
              language: 'scss'
            }
          ]
        }
      ]
    },
    'jquery-basics': {
      id: 'jquery-basics',
      title: 'jQuery',
      category: 'jQuery',
      categoryColor: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      description: 'jQuery selectors, DOM manipulation, AJAX, and common plugin patterns',
      tags: ['DOM', 'AJAX', 'Selectors', 'Plugins'],
      lastUpdated: '2026-01-10',
      difficulty: 'Beginner',
      views: 35200,
      rating: 4.6,
      sections: [
        {
          id: 'jquery-basics',
          title: 'jQuery Basics',
          content: [
            {
              subtitle: 'Selectors & DOM',
              description: 'jQuery selectors and DOM manipulation',
              code: `// Selectors
$('#myId')           // ID selector
$('.myClass')         // Class selector
$('div')              // Element selector
$('div.myClass')      // Combined

// DOM manipulation
$('#element').text('New text');
$('#element').html('<strong>HTML</strong>');
$('#element').val('Input value');

// CSS
$('#element').css('color', 'red');
$('#element').addClass('active');
$('#element').removeClass('inactive');
$('#element').toggleClass('active');

// Attributes
$('#element').attr('href', 'https://example.com');
$('#element').data('key', 'value');`,
              language: 'javascript'
            },
            {
              subtitle: 'Events & AJAX',
              description: 'Event handling and AJAX requests',
              code: `// Events
$('#button').click(function() {
  alert('Clicked!');
});

$('#input').on('keyup', function() {
  console.log($(this).val());
});

// AJAX
$.ajax({
  url: '/api/data',
  method: 'GET',
  success: function(data) {
    console.log(data);
  },
  error: function(error) {
    console.error(error);
  }
});

// Shorthand
$.get('/api/data', function(data) {
  console.log(data);
});

$.post('/api/data', { name: 'Alice' }, function(response) {
  console.log(response);
});`,
              language: 'javascript'
            }
          ]
        }
      ]
    },
    'ruby-basics': {
      id: 'ruby-basics',
      title: 'Ruby',
      category: 'Ruby',
      categoryColor: 'bg-red-500/10 text-red-600 border-red-500/20',
      description: 'Ruby syntax, blocks, iterators, and object-oriented programming in Ruby',
      tags: ['Syntax', 'Blocks', 'Iterators', 'OOP'],
      lastUpdated: '2026-01-10',
      difficulty: 'Intermediate',
      views: 22100,
      rating: 4.7,
      sections: [
        {
          id: 'ruby-basics',
          title: 'Ruby Basics',
          content: [
            {
              subtitle: 'Variables & Types',
              description: 'Ruby variables and data types',
              code: `# Variables
name = "Alice"
age = 30
price = 19.99
is_active = true

# Symbols
:status
:name

# Arrays
fruits = ["apple", "banana", "cherry"]
numbers = [1, 2, 3, 4, 5]

# Hashes
person = {
  name: "Alice",
  age: 30,
  city: "New York"
}

person[:name]  # "Alice"
person["name"] = "Bob"`,
              language: 'ruby'
            },
            {
              subtitle: 'Blocks & Iterators',
              description: 'Ruby blocks and iteration',
              code: `# Blocks
5.times do |i|
  puts i
end

# Block with curly braces
[1, 2, 3].each { |n| puts n * 2 }

# Map
doubled = [1, 2, 3].map { |n| n * 2 }

# Select
evens = [1, 2, 3, 4, 5].select { |n| n.even? }

# Reduce
sum = [1, 2, 3, 4, 5].reduce(0) { |acc, n| acc + n }

# Yield
def greet
  yield "Alice"
end

greet { |name| puts "Hello, #{name}!" }`,
              language: 'ruby'
            },
            {
              subtitle: 'Classes & Methods',
              description: 'Object-oriented programming',
              code: `class Person
  attr_accessor :name, :age
  
  def initialize(name, age)
    @name = name
    @age = age
  end
  
  def greet
    "Hello, I'm #{@name}"
  end
  
  def self.create(name, age)
    new(name, age)
  end
end

person = Person.new("Alice", 30)
puts person.greet

# Inheritance
class Employee < Person
  def initialize(name, age, salary)
    super(name, age)
    @salary = salary
  end
end`,
              language: 'ruby'
            }
          ]
        }
      ]
    },
    'flask-basics': {
      id: 'flask-basics',
      title: 'Flask',
      category: 'Flask',
      categoryColor: 'bg-green-500/10 text-green-600 border-green-500/20',
      description: 'Flask web framework, routing, templates, and RESTful API development',
      tags: ['Web Framework', 'Python', 'Routing', 'API'],
      lastUpdated: '2026-01-10',
      difficulty: 'Beginner',
      views: 32100,
      rating: 4.7,
      sections: [
        {
          id: 'flask-basics',
          title: 'Flask Basics',
          content: [
            {
              subtitle: 'Basic Flask App',
              description: 'Create a Flask application',
              code: `from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def index():
    return 'Hello, World!'

@app.route('/user/<username>')
def show_user(username):
    return f'User: {username}'

@app.route('/api/data', methods=['GET', 'POST'])
def api_data():
    if request.method == 'POST':
        data = request.json
        return jsonify({'status': 'success', 'data': data})
    return jsonify({'data': 'some data'})

if __name__ == '__main__':
    app.run(debug=True)`,
              language: 'python'
            },
            {
              subtitle: 'Templates & Forms',
              description: 'Jinja2 templates and form handling',
              code: `# app.py
from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/form', methods=['GET', 'POST'])
def form():
    if request.method == 'POST':
        name = request.form['name']
        email = request.form['email']
        return f'Hello {name}, email: {email}'
    return render_template('form.html')

# templates/form.html
"""
<form method="POST">
    <input type="text" name="name" placeholder="Name">
    <input type="email" name="email" placeholder="Email">
    <button type="submit">Submit</button>
</form>
"""`,
              language: 'python'
            }
          ]
        }
      ]
    },
    'django-basics': {
      id: 'django-basics',
      title: 'Django',
      category: 'Django',
      categoryColor: 'bg-green-600/10 text-green-700 border-green-600/20',
      description: 'Django framework, ORM, admin interface, and full-stack web development',
      tags: ['Web Framework', 'Python', 'ORM', 'Admin'],
      lastUpdated: '2026-01-10',
      difficulty: 'Intermediate',
      views: 28900,
      rating: 4.8,
      sections: [
        {
          id: 'django-basics',
          title: 'Django Basics',
          content: [
            {
              subtitle: 'Models & ORM',
              description: 'Django models and database operations',
              code: `from django.db import models

class Person(models.Model):
    name = models.CharField(max_length=100)
    age = models.IntegerField()
    email = models.EmailField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.name

# Queries
Person.objects.all()
Person.objects.get(id=1)
Person.objects.filter(age__gte=18)
Person.objects.create(name="Alice", age=30, email="alice@example.com")

# Update
person = Person.objects.get(id=1)
person.age = 31
person.save()

# Delete
person.delete()`,
              language: 'python'
            },
            {
              subtitle: 'Views & URLs',
              description: 'Django views and URL routing',
              code: `# views.py
from django.shortcuts import render
from django.http import JsonResponse
from .models import Person

def index(request):
    return render(request, 'index.html')

def api_persons(request):
    persons = Person.objects.all()
    data = [{'name': p.name, 'age': p.age} for p in persons]
    return JsonResponse({'data': data})

# urls.py
from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('api/persons/', views.api_persons, name='api_persons'),
]`,
              language: 'python'
            }
          ]
        }
      ]
    },
    'fastapi-basics': {
      id: 'fastapi-basics',
      title: 'FastAPI',
      category: 'FastAPI',
      categoryColor: 'bg-teal-500/10 text-teal-600 border-teal-500/20',
      description: 'FastAPI framework, async endpoints, automatic documentation, and type hints',
      tags: ['Web Framework', 'Python', 'Async', 'API'],
      lastUpdated: '2026-01-10',
      difficulty: 'Intermediate',
      views: 24500,
      rating: 4.9,
      sections: [
        {
          id: 'fastapi-basics',
          title: 'FastAPI Basics',
          content: [
            {
              subtitle: 'Basic FastAPI App',
              description: 'Create FastAPI application with type hints',
              code: `from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Item(BaseModel):
    name: str
    price: float
    is_available: bool = True

@app.get("/")
def read_root():
    return {"message": "Hello World"}

@app.get("/items/{item_id}")
def read_item(item_id: int):
    return {"item_id": item_id}

@app.post("/items/")
def create_item(item: Item):
    return {"item": item}

@app.put("/items/{item_id}")
def update_item(item_id: int, item: Item):
    return {"item_id": item_id, "item": item}`,
              language: 'python'
            },
            {
              subtitle: 'Async Endpoints',
              description: 'Asynchronous route handlers',
              code: `from fastapi import FastAPI
import asyncio

app = FastAPI()

@app.get("/async")
async def async_endpoint():
    await asyncio.sleep(1)
    return {"message": "Async response"}

@app.get("/users/{user_id}")
async def get_user(user_id: int):
    # Simulate database call
    await asyncio.sleep(0.1)
    return {"user_id": user_id, "name": "Alice"}`,
              language: 'python'
            }
          ]
        }
      ]
    },
    'selenium-basics': {
      id: 'selenium-basics',
      title: 'Selenium',
      category: 'Selenium',
      categoryColor: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
      description: 'Web automation, browser testing, and element interaction with Selenium',
      tags: ['Automation', 'Testing', 'Web Scraping', 'Browser'],
      lastUpdated: '2026-01-10',
      difficulty: 'Intermediate',
      views: 19800,
      rating: 4.6,
      sections: [
        {
          id: 'selenium-basics',
          title: 'Selenium Basics',
          content: [
            {
              subtitle: 'Browser Setup & Navigation',
              description: 'Initialize browser and navigate',
              code: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

# Chrome driver
driver = webdriver.Chrome()

# Navigate
driver.get("https://example.com")

# Get page title
title = driver.title

# Get current URL
url = driver.current_url

# Navigate back/forward
driver.back()
driver.forward()

# Refresh
driver.refresh()

# Close browser
driver.quit()`,
              language: 'python'
            },
            {
              subtitle: 'Finding Elements',
              description: 'Locate and interact with elements',
              code: `from selenium.webdriver.common.by import By

# Find elements
element = driver.find_element(By.ID, "myId")
element = driver.find_element(By.CLASS_NAME, "myClass")
element = driver.find_element(By.TAG_NAME, "div")
element = driver.find_element(By.CSS_SELECTOR, "#myId")
element = driver.find_element(By.XPATH, "//div[@id='myId']")

# Multiple elements
elements = driver.find_elements(By.TAG_NAME, "div")

# Interact with elements
element.click()
element.send_keys("text")
text = element.text
attribute = element.get_attribute("href")`,
              language: 'python'
            }
          ]
        }
      ]
    },
    'kubernetes-basics': {
      id: 'kubernetes-basics',
      title: 'Kubernetes',
      category: 'Kubernetes',
      categoryColor: 'bg-blue-600/10 text-blue-700 border-blue-600/20',
      description: 'Container orchestration, pods, services, and Kubernetes cluster management',
      tags: ['Orchestration', 'Containers', 'Pods', 'Services'],
      lastUpdated: '2026-01-10',
      difficulty: 'Advanced',
      views: 16200,
      rating: 4.7,
      sections: [
        {
          id: 'kubernetes-basics',
          title: 'Kubernetes Basics',
          content: [
            {
              subtitle: 'Pods & Deployments',
              description: 'Create and manage pods and deployments',
              code: `# pod.yaml
apiVersion: v1
kind: Pod
metadata:
  name: my-pod
spec:
  containers:
  - name: nginx
    image: nginx:latest
    ports:
    - containerPort: 80

# deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-deployment
spec:
  replicas: 3
  selector:
    matchLabels:
      app: nginx
  template:
    metadata:
      labels:
        app: nginx
    spec:
      containers:
      - name: nginx
        image: nginx:latest
        ports:
        - containerPort: 80

# Apply
kubectl apply -f deployment.yaml
kubectl get pods
kubectl get deployments`,
              language: 'yaml'
            },
            {
              subtitle: 'Services & Ingress',
              description: 'Expose applications with services',
              code: `# service.yaml
apiVersion: v1
kind: Service
metadata:
  name: my-service
spec:
  selector:
    app: nginx
  ports:
  - protocol: TCP
    port: 80
    targetPort: 80
  type: LoadBalancer

# ingress.yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: my-ingress
spec:
  rules:
  - host: example.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: my-service
            port:
              number: 80`,
              language: 'yaml'
            }
          ]
        }
      ]
    },
    'terraform-basics': {
      id: 'terraform-basics',
      title: 'Terraform',
      category: 'Terraform',
      categoryColor: 'bg-purple-600/10 text-purple-700 border-purple-600/20',
      description: 'Infrastructure as code, resource provisioning, and cloud automation',
      tags: ['IaC', 'Infrastructure', 'Cloud', 'Automation'],
      lastUpdated: '2026-01-10',
      difficulty: 'Advanced',
      views: 14200,
      rating: 4.8,
      sections: [
        {
          id: 'terraform-basics',
          title: 'Terraform Basics',
          content: [
            {
              subtitle: 'Basic Configuration',
              description: 'Terraform configuration files',
              code: `# main.tf
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 4.0"
    }
  }
}

provider "aws" {
  region = "us-east-1"
}

resource "aws_instance" "web" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"

  tags = {
    Name = "WebServer"
  }
}

# Variables
variable "instance_type" {
  description = "EC2 instance type"
  type        = string
  default     = "t2.micro"
}

# Outputs
output "instance_id" {
  value = aws_instance.web.id
}`,
              language: 'hcl'
            },
            {
              subtitle: 'Terraform Commands',
              description: 'Common Terraform commands',
              code: `# Initialize
terraform init

# Plan changes
terraform plan

# Apply changes
terraform apply

# Destroy infrastructure
terraform destroy

# Format code
terraform fmt

# Validate configuration
terraform validate

# Show state
terraform show

# Output values
terraform output`,
              language: 'bash'
            }
          ]
        }
      ]
    },
    'mysql-basics': {
      id: 'mysql-basics',
      title: 'MySQL',
      category: 'MySQL',
      categoryColor: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      description: 'SQL queries, database design, indexing, and MySQL-specific features',
      tags: ['Database', 'SQL', 'Queries', 'Indexing'],
      lastUpdated: '2026-01-10',
      difficulty: 'Intermediate',
      views: 45200,
      rating: 4.7,
      sections: [
        {
          id: 'mysql-basics',
          title: 'MySQL Basics',
          content: [
            {
              subtitle: 'Database & Tables',
              description: 'Create databases and tables',
              code: `-- Create database
CREATE DATABASE mydb;
USE mydb;

-- Create table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    age INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert data
INSERT INTO users (name, email, age) 
VALUES ('Alice', 'alice@example.com', 30);

INSERT INTO users (name, email, age) 
VALUES ('Bob', 'bob@example.com', 25),
       ('Charlie', 'charlie@example.com', 35);

-- Select data
SELECT * FROM users;
SELECT name, email FROM users WHERE age > 25;
SELECT * FROM users ORDER BY age DESC;
SELECT * FROM users LIMIT 10;`,
              language: 'sql'
            },
            {
              subtitle: 'Queries & Joins',
              description: 'Advanced queries and joins',
              code: `-- Update
UPDATE users SET age = 31 WHERE id = 1;

-- Delete
DELETE FROM users WHERE id = 2;

-- Join
SELECT u.name, p.title 
FROM users u
INNER JOIN posts p ON u.id = p.user_id;

-- Left join
SELECT u.name, COUNT(p.id) as post_count
FROM users u
LEFT JOIN posts p ON u.id = p.user_id
GROUP BY u.id;

-- Aggregate functions
SELECT COUNT(*) FROM users;
SELECT AVG(age) FROM users;
SELECT MAX(age) FROM users;
SELECT MIN(age) FROM users;
SELECT SUM(age) FROM users;`,
              language: 'sql'
            }
          ]
        }
      ]
    },
    'postgresql-basics': {
      id: 'postgresql-basics',
      title: 'PostgreSQL',
      category: 'PostgreSQL',
      categoryColor: 'bg-blue-600/10 text-blue-700 border-blue-600/20',
      description: 'Advanced SQL, JSONB operations, and PostgreSQL administration',
      tags: ['Database', 'SQL', 'JSONB', 'Advanced'],
      lastUpdated: '2026-01-10',
      difficulty: 'Intermediate',
      views: 32100,
      rating: 4.8,
      sections: [
        {
          id: 'postgresql-basics',
          title: 'PostgreSQL Basics',
          content: [
            {
              subtitle: 'PostgreSQL Features',
              description: 'PostgreSQL-specific features',
              code: `-- Create table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    profile JSONB,
    created_at TIMESTAMP DEFAULT NOW()
);

-- JSONB operations
INSERT INTO users (name, email, profile) 
VALUES ('Alice', 'alice@example.com', 
        '{"age": 30, "city": "New York"}'::jsonb);

-- Query JSONB
SELECT name, profile->>'city' as city 
FROM users 
WHERE profile->>'age' > '25';

-- Array type
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    tags TEXT[]
);

INSERT INTO products (name, tags) 
VALUES ('Product 1', ARRAY['tag1', 'tag2']);

-- Full text search
SELECT * FROM products 
WHERE to_tsvector('english', name) @@ to_tsquery('english', 'product');`,
              language: 'sql'
            }
          ]
        }
      ]
    },
    'mongodb-basics': {
      id: 'mongodb-basics',
      title: 'MongoDB',
      category: 'MongoDB',
      categoryColor: 'bg-green-500/10 text-green-600 border-green-500/20',
      description: 'NoSQL document database, aggregation pipeline, and MongoDB queries',
      tags: ['NoSQL', 'Document Database', 'Aggregation', 'Queries'],
      lastUpdated: '2026-01-10',
      difficulty: 'Intermediate',
      views: 28900,
      rating: 4.7,
      sections: [
        {
          id: 'mongodb-basics',
          title: 'MongoDB Basics',
          content: [
            {
              subtitle: 'CRUD Operations',
              description: 'Create, read, update, delete operations',
              code: `// Create database and collection
use mydb

// Insert documents
db.users.insertOne({
  name: "Alice",
  age: 30,
  email: "alice@example.com"
})

db.users.insertMany([
  { name: "Bob", age: 25, email: "bob@example.com" },
  { name: "Charlie", age: 35, email: "charlie@example.com" }
])

// Find documents
db.users.find()
db.users.findOne({ name: "Alice" })
db.users.find({ age: { $gte: 30 } })
db.users.find({ age: { $gte: 25, $lte: 35 } })

// Update
db.users.updateOne(
  { name: "Alice" },
  { $set: { age: 31 } }
)

db.users.updateMany(
  { age: { $lt: 30 } },
  { $set: { status: "young" } }
)

// Delete
db.users.deleteOne({ name: "Bob" })
db.users.deleteMany({ age: { $gt: 40 } })`,
              language: 'javascript'
            },
            {
              subtitle: 'Aggregation Pipeline',
              description: 'MongoDB aggregation framework',
              code: `// Aggregation pipeline
db.orders.aggregate([
  // Match stage
  { $match: { status: "completed" } },
  
  // Group stage
  {
    $group: {
      _id: "$customer",
      total: { $sum: "$amount" },
      count: { $sum: 1 }
    }
  },
  
  // Sort stage
  { $sort: { total: -1 } },
  
  // Limit stage
  { $limit: 10 }
])

// Lookup (join)
db.orders.aggregate([
  {
    $lookup: {
      from: "customers",
      localField: "customer_id",
      foreignField: "_id",
      as: "customer"
    }
  }
])`,
              language: 'javascript'
            }
          ]
        }
      ]
    },
    'redis-basics': {
      id: 'redis-basics',
      title: 'Redis',
      category: 'Redis',
      categoryColor: 'bg-red-500/10 text-red-600 border-red-500/20',
      description: 'In-memory data structures, caching strategies, and Redis commands',
      tags: ['Cache', 'In-Memory', 'Data Structures', 'Performance'],
      lastUpdated: '2026-01-10',
      difficulty: 'Intermediate',
      views: 22100,
      rating: 4.6,
      sections: [
        {
          id: 'redis-basics',
          title: 'Redis Basics',
          content: [
            {
              subtitle: 'Basic Commands',
              description: 'Redis string and key operations',
              code: `# Strings
SET key "value"
GET key
SETEX key 60 "value"  # Set with expiration
TTL key  # Time to live

# Lists
LPUSH mylist "item1"
RPUSH mylist "item2"
LPOP mylist
RPOP mylist
LRANGE mylist 0 -1  # Get all items

# Sets
SADD myset "member1"
SADD myset "member2"
SMEMBERS myset
SISMEMBER myset "member1"  # Check membership

# Hashes
HSET user:1 name "Alice"
HSET user:1 age 30
HGET user:1 name
HGETALL user:1

# Keys
KEYS pattern
DEL key
EXISTS key
EXPIRE key 60`,
              language: 'bash'
            },
            {
              subtitle: 'Advanced Data Structures',
              description: 'Sorted sets and more',
              code: `# Sorted Sets
ZADD leaderboard 100 "player1"
ZADD leaderboard 200 "player2"
ZRANGE leaderboard 0 -1 WITHSCORES
ZREVRANGE leaderboard 0 9  # Top 10

# Pub/Sub
PUBLISH channel "message"
SUBSCRIBE channel

# Transactions
MULTI
SET key1 "value1"
SET key2 "value2"
EXEC

# Lua scripting
EVAL "return redis.call('GET', KEYS[1])" 1 mykey`,
              language: 'bash'
            }
          ]
        }
      ]
    },
    'neo4j-basics': {
      id: 'neo4j-basics',
      title: 'Neo4j',
      category: 'Neo4j',
      categoryColor: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      description: 'Graph database queries, Cypher language, and relationship modeling',
      tags: ['Graph Database', 'Cypher', 'Relationships', 'Graph'],
      lastUpdated: '2026-01-10',
      difficulty: 'Advanced',
      views: 11200,
      rating: 4.7,
      sections: [
        {
          id: 'neo4j-basics',
          title: 'Neo4j Basics',
          content: [
            {
              subtitle: 'Cypher Queries',
              description: 'Create nodes and relationships',
              code: `// Create nodes
CREATE (a:Person {name: "Alice", age: 30})
CREATE (b:Person {name: "Bob", age: 25})

// Create relationship
MATCH (a:Person {name: "Alice"}), (b:Person {name: "Bob"})
CREATE (a)-[:FRIENDS_WITH]->(b)

// Query nodes
MATCH (p:Person)
RETURN p

// Query with conditions
MATCH (p:Person)
WHERE p.age > 25
RETURN p.name, p.age

// Query relationships
MATCH (a:Person)-[:FRIENDS_WITH]->(b:Person)
RETURN a.name, b.name

// Update
MATCH (p:Person {name: "Alice"})
SET p.age = 31

// Delete
MATCH (p:Person {name: "Bob"})
DELETE p`,
              language: 'cypher'
            },
            {
              subtitle: 'Advanced Queries',
              description: 'Complex graph queries',
              code: `// Shortest path
MATCH path = shortestPath(
  (a:Person {name: "Alice"})-[*]-(b:Person {name: "Bob"})
)
RETURN path

// Pattern matching
MATCH (a:Person)-[:FRIENDS_WITH*2..3]-(b:Person)
RETURN a, b

// Aggregation
MATCH (p:Person)
RETURN p.name, count{(p)-[:FRIENDS_WITH]->()} as friend_count

// Order and limit
MATCH (p:Person)
RETURN p.name, p.age
ORDER BY p.age DESC
LIMIT 10`,
              language: 'cypher'
            }
          ]
        }
      ]
    }
  };

  const sheet = cheatSheets?.[id] || cheatSheets?.['python-basics'];

  const getDifficultyColor = (level) => {
    const colors = {
      'Beginner': 'bg-success/10 text-success border-success/20',
      'Intermediate': 'bg-warning/10 text-warning border-warning/20',
      'Advanced': 'bg-error/10 text-error border-error/20'
    };
    return colors?.[level] || colors?.['Beginner'];
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = sheet?.sections || [];
      for (const section of sections) {
        const element = document.getElementById(section?.id);
        if (element) {
          const rect = element?.getBoundingClientRect();
          if (rect?.top <= 100 && rect?.bottom >= 100) {
            setActiveSection(section?.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sheet]);

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader onSearch={() => {}} onCategoryFilter={() => {}} />

      <div className="container mx-auto px-4 py-6 md:py-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/home-dashboard" className="hover:text-foreground transition-colors">
            <Icon name="Home" size={16} />
          </Link>
          <Icon name="ChevronRight" size={14} />
          <Link to="/home-dashboard" className="hover:text-foreground transition-colors">
            Categories
          </Link>
          <Icon name="ChevronRight" size={14} />
          <span className="text-foreground font-medium">{sheet?.category}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-9">
            {/* Header */}
            <div className="bg-card border border-input rounded-lg p-6 md:p-8 mb-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1">
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                    {sheet?.title}
                  </h1>
                  <p className="text-base text-muted-foreground mb-4">
                    {sheet?.description}
                  </p>
                </div>
                <button
                  onClick={() => navigate('/home-dashboard')}
                  className="flex items-center justify-center w-10 h-10 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                  aria-label="Close"
                >
                  <Icon name="X" size={20} />
                </button>
              </div>

              {/* Metadata */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className={cn('px-3 py-1 text-sm font-medium border rounded', sheet?.categoryColor)}>
                  {sheet?.category}
                </span>
                <span className={cn('px-3 py-1 text-sm font-medium border rounded', getDifficultyColor(sheet?.difficulty))}>
                  {sheet?.difficulty}
                </span>
                {sheet?.tags?.map((tag, index) => (
                  <span key={index} className="px-3 py-1 text-sm bg-muted text-muted-foreground rounded">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-input">
                <div className="flex items-center gap-2">
                  <Icon name="Eye" size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    {sheet?.views?.toLocaleString()} views
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="Star" size={16} className="text-warning fill-warning" />
                  <span className="text-sm text-muted-foreground">
                    {sheet?.rating} rating
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="Calendar" size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    Updated {formatDate(sheet?.lastUpdated)}
                  </span>
                </div>
              </div>
            </div>

            {/* Content Sections */}
            {sheet?.sections?.map((section) => (
              <div key={section?.id} id={section?.id} className="mb-8 scroll-mt-24">
                <div className="bg-card border border-input rounded-lg p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                    <div className="w-1 h-8 bg-primary rounded-full" />
                    {section?.title}
                  </h2>

                  <div className="space-y-8">
                    {section?.content?.map((item, index) => (
                      <div key={index}>
                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          {item?.subtitle}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          {item?.description}
                        </p>
                        <CodeBlock code={item?.code} language={item?.language} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-3">
            <div className="sticky top-24 space-y-6">
              {/* Table of Contents */}
              <div className="bg-card border border-input rounded-lg p-4">
                <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Icon name="List" size={16} />
                  Contents
                </h3>
                <nav className="space-y-1">
                  {sheet?.sections?.map((section) => (
                    <a
                      key={section?.id}
                      href={`#${section?.id}`}
                      className={cn(
                        'block px-3 py-2 text-sm rounded transition-colors',
                        activeSection === section?.id
                          ? 'bg-primary/10 text-primary font-medium' :'text-muted-foreground hover:bg-muted hover:text-foreground'
                      )}
                    >
                      {section?.title}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Quick Actions */}
              <div className="bg-card border border-input rounded-lg p-4">
                <h3 className="text-sm font-semibold text-foreground mb-3">Quick Actions</h3>
                <div className="space-y-2">
                  <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground rounded transition-colors">
                    <Icon name="Download" size={16} />
                    Download PDF
                  </button>
                  <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground rounded transition-colors">
                    <Icon name="Share2" size={16} />
                    Share
                  </button>
                  <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground rounded transition-colors">
                    <Icon name="Bookmark" size={16} />
                    Bookmark
                  </button>
                </div>
              </div>

              {/* Related Sheets */}
              <RelatedSheets currentCategory={sheet?.category} currentId={sheet?.id} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndividualCheatSheetPage;