
1) What is the difference between var, let, and const?
The main difference lies in scope and reassignment.
•var is function-scoped and can be re-declared and reassigned.
•let is block-scoped and can be reassigned but not re-declared.
•const is also block-scoped but cannot be reassigned or re-declared.

2) What is the difference between map(), forEach(), and filte()?
These are array methods used for different purposes:
•map() creates a new array by transforming each element of the original array.
•forEach() executes a function for each element but doesn't return anything; it's used for side effects.
•filter() creates a new array containing only the elements that pass a specific condition.

3) What are arrow functions in ES6?
Arrow functions (=>) are a concise way to write function expressions in ES6. They have a shorter syntax and don't bind their own this value, inheriting it from the surrounding code instead.

4) How does destructuring assignment work in ES6?
Destructuring is a syntax that allows you to unpack values from arrays or properties from objects into distinct variables. It's a convenient way to extract data, making code cleaner and more readable.

5) Explain template literals in ES6. How are they different from string concatenation?
Template literals are strings enclosed in backticks ( ) that allow for embedded expressions (${...}) and multi-line strings. They are different from traditional string concatenation, which uses the + operator, because they offer a much cleaner syntax for combining strings with variables.


