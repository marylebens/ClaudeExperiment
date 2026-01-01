/**
 * Python Quiz Questions
 * Each question has:
 * - question: The question text
 * - code: Optional code snippet
 * - options: Array of answer options
 * - correct: Index of the correct answer (0-based)
 * - explanation: Explanation of the correct answer
 */

const quizQuestions = [
    {
        question: "What will be the output of the following code?",
        code: `x = [1, 2, 3]
y = x
y.append(4)
print(len(x))`,
        options: ["3", "4", "Error", "None"],
        correct: 1,
        explanation: "Lists are mutable and passed by reference. When y is assigned to x, both variables point to the same list object. Appending to y also modifies x, so len(x) returns 4."
    },
    {
        question: "Which of the following is the correct way to define a function in Python?",
        code: null,
        options: [
            "function myFunc():",
            "def myFunc():",
            "define myFunc():",
            "func myFunc():"
        ],
        correct: 1,
        explanation: "In Python, functions are defined using the 'def' keyword followed by the function name and parentheses."
    },
    {
        question: "What is the output of this code?",
        code: `print(type([]) == list)`,
        options: ["True", "False", "list", "Error"],
        correct: 0,
        explanation: "The type() function returns the type of an object. [] is an empty list, so type([]) returns <class 'list'>. Comparing it with 'list' using == returns True."
    },
    {
        question: "What will this code print?",
        code: `for i in range(3):
    print(i, end=' ')`,
        options: ["0 1 2", "1 2 3", "0 1 2 3", "1 2"],
        correct: 0,
        explanation: "range(3) generates numbers from 0 to 2 (3 is not included). The end=' ' parameter makes print use a space instead of a newline, so the output is '0 1 2'."
    },
    {
        question: "What is the result of the following expression?",
        code: `result = '3' + '2'
print(result)`,
        options: ["5", "'5'", "32", "'32'"],
        correct: 2,
        explanation: "In Python, the + operator concatenates strings. '3' + '2' produces the string '32', not the integer 5. The output is displayed without quotes."
    },
    {
        question: "What will be the output?",
        code: `my_dict = {'a': 1, 'b': 2}
print(my_dict.get('c', 0))`,
        options: ["None", "Error", "0", "'c'"],
        correct: 2,
        explanation: "The get() method returns the value for a key if it exists, or the default value (second argument) if the key doesn't exist. Since 'c' is not in the dictionary, it returns 0."
    },
    {
        question: "Which statement about Python lists is FALSE?",
        code: null,
        options: [
            "Lists are mutable",
            "Lists can contain different data types",
            "Lists are indexed starting at 0",
            "Lists cannot contain other lists"
        ],
        correct: 3,
        explanation: "Lists can definitely contain other lists (nested lists). All other statements are true: lists are mutable, can contain mixed data types, and use zero-based indexing."
    },
    {
        question: "What is the output of this code?",
        code: `x = [1, 2, 3, 4, 5]
print(x[1:4])`,
        options: ["[1, 2, 3]", "[2, 3, 4]", "[1, 2, 3, 4]", "[2, 3, 4, 5]"],
        correct: 1,
        explanation: "Slicing with [1:4] starts at index 1 (inclusive) and ends at index 4 (exclusive). So x[1:4] returns elements at indices 1, 2, and 3, which are [2, 3, 4]."
    },
    {
        question: "What will this code print?",
        code: `def func(a, b=[]):
    b.append(a)
    return b

print(func(1))
print(func(2))`,
        options: [
            "[1] and [2]",
            "[1] and [1, 2]",
            "[1, 2] and [1, 2]",
            "Error"
        ],
        correct: 1,
        explanation: "Default mutable arguments in Python are evaluated once when the function is defined, not each time it's called. The same list object is reused, so the first call appends 1, returning [1]. The second call appends 2 to the same list, returning [1, 2]."
    },
    {
        question: "What is the correct way to open a file for reading in Python?",
        code: null,
        options: [
            "file = open('file.txt', 'r')",
            "file = read('file.txt')",
            "file = open('file.txt', 'read')",
            "file = file.open('file.txt')"
        ],
        correct: 0,
        explanation: "The open() function is used to open files in Python. The second argument 'r' specifies read mode. This is the standard way to open a file for reading."
    },
    {
        question: "What will be the output?",
        code: `numbers = [1, 2, 3, 4, 5]
result = [x * 2 for x in numbers if x % 2 == 0]
print(result)`,
        options: ["[2, 4, 6, 8, 10]", "[4, 8]", "[2, 4]", "[1, 2, 3, 4, 5]"],
        correct: 1,
        explanation: "This is a list comprehension with a filter. It multiplies each even number by 2. The even numbers in the list are 2 and 4, so doubling them gives [4, 8]."
    },
    {
        question: "What does the 'pass' statement do in Python?",
        code: null,
        options: [
            "Skips the current iteration of a loop",
            "Exits the function",
            "Does nothing (null operation)",
            "Passes a variable to a function"
        ],
        correct: 2,
        explanation: "'pass' is a null operation that does nothing. It's used as a placeholder when a statement is syntactically required but you don't want to execute any code."
    },
    {
        question: "What is the output of this code?",
        code: `x = 5
y = 2
print(x // y, x / y)`,
        options: ["2 2.5", "2.5 2.5", "2 2", "3 2.5"],
        correct: 0,
        explanation: "The // operator performs floor division (integer division), giving 2. The / operator performs true division, giving 2.5. So the output is '2 2.5'."
    },
    {
        question: "What will this code print?",
        code: `my_tuple = (1, 2, 3)
my_tuple[0] = 4
print(my_tuple)`,
        options: ["(4, 2, 3)", "(1, 2, 3)", "Error", "[4, 2, 3]"],
        correct: 2,
        explanation: "Tuples are immutable in Python, meaning their elements cannot be modified after creation. Attempting to assign a new value to a tuple element raises a TypeError."
    },
    {
        question: "What is the output?",
        code: `text = "Hello World"
print(text.split()[1])`,
        options: ["Hello", "World", "o", "Error"],
        correct: 1,
        explanation: "The split() method without arguments splits the string by whitespace, returning ['Hello', 'World']. Index [1] accesses the second element, which is 'World'."
    },
    {
        question: "Which of the following is NOT a valid Python data type?",
        code: null,
        options: ["int", "float", "boolean", "str"],
        correct: 2,
        explanation: "In Python, the boolean type is called 'bool', not 'boolean'. The other options (int, float, str) are all valid Python data types."
    },
    {
        question: "What will be the output?",
        code: `def modify_list(lst):
    lst = lst + [4]
    return lst

original = [1, 2, 3]
new = modify_list(original)
print(len(original))`,
        options: ["3", "4", "Error", "None"],
        correct: 0,
        explanation: "The + operator creates a new list rather than modifying the existing one. Inside the function, lst = lst + [4] creates a new list and assigns it to lst, leaving the original list unchanged. So len(original) is still 3."
    },
    {
        question: "What is the result of this expression?",
        code: `print(bool([]))`,
        options: ["True", "False", "[]", "Error"],
        correct: 1,
        explanation: "In Python, empty containers (including empty lists) are considered 'falsy' values. bool([]) converts an empty list to its boolean value, which is False."
    },
    {
        question: "What will this code print?",
        code: `x = {1, 2, 3, 3, 4}
print(len(x))`,
        options: ["5", "4", "3", "Error"],
        correct: 1,
        explanation: "The curly braces with values create a set. Sets automatically remove duplicate values, so {1, 2, 3, 3, 4} becomes {1, 2, 3, 4}, which has a length of 4."
    },
    {
        question: "What is the output of this code?",
        code: `name = "Python"
print(name[::-1])`,
        options: ["Python", "nohtyP", "Pytho", "Error"],
        correct: 1,
        explanation: "The slice [::-1] reverses a string. It starts from the end and steps backward by 1, effectively reversing 'Python' to 'nohtyP'."
    },
    {
        question: "Which keyword is used to create an anonymous function in Python?",
        code: null,
        options: ["def", "lambda", "function", "anonymous"],
        correct: 1,
        explanation: "The 'lambda' keyword is used to create small anonymous functions in Python. Lambda functions can have any number of arguments but only one expression."
    },
    {
        question: "What will be the output?",
        code: `try:
    result = 10 / 0
except ZeroDivisionError:
    result = 0
finally:
    result = -1
print(result)`,
        options: ["10", "0", "-1", "Error"],
        correct: 2,
        explanation: "The finally block always executes, regardless of whether an exception occurred. Even though result is set to 0 in the except block, the finally block sets it to -1, which is the final value printed."
    },
    {
        question: "What is the output?",
        code: `my_list = [1, 2, 3]
my_list.extend([4, 5])
print(my_list)`,
        options: ["[1, 2, 3, [4, 5]]", "[1, 2, 3, 4, 5]", "[[1, 2, 3], [4, 5]]", "Error"],
        correct: 1,
        explanation: "The extend() method adds all elements from the iterable to the end of the list. Unlike append(), which would add [4, 5] as a single element, extend() adds 4 and 5 individually, resulting in [1, 2, 3, 4, 5]."
    },
    {
        question: "What will this code print?",
        code: `x = 10
if x > 5:
    print("A")
elif x > 8:
    print("B")
else:
    print("C")`,
        options: ["A", "B", "AB", "C"],
        correct: 0,
        explanation: "In an if-elif-else chain, only the first condition that evaluates to True is executed. Since x > 5 is True, 'A' is printed and the rest of the chain is skipped, even though x > 8 is also True."
    },
    {
        question: "What is the correct way to import only the sqrt function from the math module?",
        code: null,
        options: [
            "import math.sqrt",
            "from math import sqrt",
            "import sqrt from math",
            "using math import sqrt"
        ],
        correct: 1,
        explanation: "The correct syntax is 'from math import sqrt'. This imports only the sqrt function from the math module, allowing you to use sqrt() directly without the math. prefix."
    }
];
