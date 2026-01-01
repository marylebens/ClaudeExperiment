# Python Programming Quiz - SCORM Package

A comprehensive Python programming quiz designed for students to test their knowledge. This quiz is packaged as a SCORM 1.2 compliant learning object that integrates seamlessly with Learning Management Systems like D2L/Brightspace.

## Features

- **25 Comprehensive Questions**: Covering fundamental to intermediate Python concepts
- **Interactive Quiz Interface**: Clean, modern UI with syntax highlighting for code
- **Immediate Feedback**: Students see explanations for correct and incorrect answers
- **Progress Tracking**: Visual progress bar and score tracking
- **SCORM 1.2 Compliant**: Automatically syncs scores with LMS gradebook
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Standalone Mode**: Can be tested locally without an LMS

## Topics Covered

- Python basics (variables, data types, operators)
- Control flow (if/else, loops)
- Data structures (lists, tuples, sets, dictionaries)
- Functions (regular and lambda functions)
- String manipulation and slicing
- File operations
- Exception handling
- List comprehensions
- Object-oriented concepts
- Common Python gotchas (mutable default arguments, etc.)

## Package Structure

```
python-quiz-scorm/
├── imsmanifest.xml          # SCORM manifest file
├── index.html                # Main quiz page
├── css/
│   └── styles.css            # Quiz styling
├── js/
│   ├── scorm-api.js          # SCORM API wrapper
│   ├── questions.js          # Quiz questions database
│   └── quiz.js               # Quiz logic
└── README.md                 # This file
```

## How to Package for LMS Upload

### Method 1: Using Command Line (Linux/Mac)

1. Navigate to the parent directory:
   ```bash
   cd /path/to/parent/directory
   ```

2. Create a ZIP file:
   ```bash
   zip -r python-quiz-scorm.zip python-quiz-scorm/
   ```

### Method 2: Using Command Line (Windows)

1. Navigate to the parent directory:
   ```cmd
   cd C:\path\to\parent\directory
   ```

2. Create a ZIP file using PowerShell:
   ```powershell
   Compress-Archive -Path python-quiz-scorm -DestinationPath python-quiz-scorm.zip
   ```

### Method 3: Using File Explorer/Finder

1. Right-click on the `python-quiz-scorm` folder
2. Select "Compress" (Mac) or "Send to > Compressed (zipped) folder" (Windows)
3. Rename the ZIP file to `python-quiz-scorm.zip`

**Important**: The ZIP file must contain the folder contents directly, with `imsmanifest.xml` at the root level of the ZIP.

## Uploading to D2L/Brightspace

1. **Log in to D2L** as an instructor

2. **Navigate to your course** content area

3. **Add a SCORM package**:
   - Click "New" or "Upload"
   - Select "SCORM Package" or "External Learning Tool"
   - Choose the `python-quiz-scorm.zip` file
   - Click "Upload"

4. **Configure settings** (optional):
   - Set the activity name (e.g., "Python Knowledge Quiz")
   - Set the mastery score (default is 70%)
   - Configure grade book integration
   - Set availability dates if needed

5. **Publish** the activity

6. **Test** the quiz as a student to ensure:
   - Quiz loads correctly
   - Questions display properly
   - Answers can be submitted
   - Score is recorded in gradebook

## Testing Locally (Without LMS)

You can test the quiz locally before uploading to an LMS:

1. Open `index.html` in a web browser
2. The quiz will run in "standalone mode"
3. SCORM API calls will be logged to the browser console
4. All functionality works except gradebook integration

To view console logs:
- **Chrome/Edge**: Press F12 > Console tab
- **Firefox**: Press F12 > Console tab
- **Safari**: Develop > Show JavaScript Console

## Grading Information

- **Total Questions**: 25
- **Passing Score**: 70% (18 out of 25 correct)
- **Score Reporting**: Automatically sent to LMS gradebook
- **Completion Status**:
  - "Passed" if score ≥ 70%
  - "Failed" if score < 70%
  - "Incomplete" if not all questions answered

## Customization

### Adding or Modifying Questions

Edit the `js/questions.js` file. Each question follows this format:

```javascript
{
    question: "What will be the output?",
    code: `x = 5\nprint(x)`,  // Optional code snippet
    options: ["5", "'5'", "x", "Error"],
    correct: 0,  // Index of correct answer (0-based)
    explanation: "The print function outputs the value of x, which is 5."
}
```

### Changing the Passing Score

Edit `imsmanifest.xml` and modify the `masteryscore` value:

```xml
<adlcp:masteryscore>70</adlcp:masteryscore>
```

Also update the percentage check in `js/quiz.js`:

```javascript
if (percentage >= 70) {  // Change 70 to your desired passing score
```

### Styling

Modify `css/styles.css` to change colors, fonts, or layout. The quiz uses:
- CSS Grid and Flexbox for layout
- CSS custom properties for easy theming
- Responsive design for mobile compatibility

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Troubleshooting

### Quiz doesn't load in LMS
- Ensure `imsmanifest.xml` is at the root of the ZIP file
- Check that all file paths in the manifest match actual files
- Verify ZIP file isn't corrupted

### Scores not appearing in gradebook
- Confirm SCORM package is properly configured in LMS
- Check that grade book integration is enabled
- Verify student completed all questions
- Review LMS SCORM logs for errors

### Questions not displaying correctly
- Clear browser cache
- Check browser console for JavaScript errors
- Ensure all JavaScript files are loaded (check Network tab)

### Code snippets not formatted
- Verify `css/styles.css` is loaded
- Check for CSS conflicts with LMS theme
- Ensure monospace font is available

## Technical Details

- **SCORM Version**: 1.2 (compatible with most LMS platforms)
- **Package Type**: SCO (Sharable Content Object)
- **Data Model**: Uses cmi.core.* elements
- **Dependencies**: None (pure HTML/CSS/JavaScript)

## Support

For issues or questions:
1. Check the browser console for error messages
2. Review LMS SCORM upload logs
3. Verify all files are included in the ZIP package
4. Test in standalone mode first

## License

This educational resource is provided as-is for teaching purposes.

## Version History

- **v1.0** - Initial release with 25 Python questions
  - SCORM 1.2 compliance
  - D2L/Brightspace integration
  - Responsive design
  - Detailed explanations
