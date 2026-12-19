# Week 4 Report – Enhancing Web Page Performance and Accessibility

## Project
**NovaSpace – Accessible Workspace**

## 1. Objective
The purpose of this task was to improve a webpage's loading efficiency, structure and accessibility. The page was developed with semantic HTML, optimised CSS and lightweight JavaScript so that it can be used across devices and with different input methods.

## 2. Technologies Used
- HTML5 for semantic structure.
- CSS3 for responsive layout, reusable variables and reduced styling duplication.
- Vanilla JavaScript for task interactions and dynamic content.
- Browser developer tools and Lighthouse, WAVE or axe DevTools for suggested evaluation.

## 3. Performance Improvements
1. Removed external image dependencies and decorative image downloads; the page uses CSS styling and text symbols instead.
2. Kept JavaScript in a separate file and loaded it with `defer`, so HTML parsing is not blocked by script execution.
3. Used system fonts to avoid extra font download requests.
4. Used concise CSS variables and shared component rules to reduce repeated declarations.
5. Avoided unnecessary JavaScript libraries and frameworks.
6. Added responsive CSS breakpoints so the layout adapts to mobile, tablet and desktop screens.
7. Used native browser controls and APIs rather than custom heavy components.

## 4. Accessibility Improvements
1. Added semantic landmarks: `header`, `nav`, `main`, `section` and `footer`.
2. Added a skip link so keyboard users can jump directly to main content.
3. Used descriptive headings in a logical hierarchy.
4. Added visible keyboard focus styles with `:focus-visible`.
5. Added accessible names and states to interactive buttons using labels and ARIA attributes where helpful.
6. Added a live status region (`role="status"` and `aria-live="polite"`) to announce task changes.
7. Used labels connected to form fields with `for` and `id`.
8. Used clear text labels instead of relying on colour or icons alone.
9. Included a `prefers-reduced-motion` rule to respect users who request reduced motion.
10. Maintained readable text, clear spacing and responsive layouts.

## 5. JavaScript Functionality
- Add tasks with a task name and priority.
- Complete or reactivate tasks.
- Delete tasks.
- Search tasks by name.
- Filter tasks by all, active or completed.
- Update total, completed, pending and progress statistics.
- Switch between light and dark themes.

Task names are inserted using `textContent` rather than `innerHTML`, so user-entered text is treated as text instead of markup.

## 6. Testing Plan
The following tests should be performed before submission:

### Performance
- Open Chrome DevTools and run Lighthouse in a new Incognito window.
- Review Performance and Accessibility results.
- Check the Network panel for unnecessary requests.
- Reload the page and compare results after changes.
- Test at mobile and desktop viewport sizes.

### Accessibility
- Navigate the full page using only Tab, Shift+Tab, Enter and Space.
- Confirm the skip link appears when focused.
- Check that all form controls have visible labels.
- Run WAVE or axe DevTools and review any reported issues.
- Test browser zoom at 200%.
- Check contrast using a contrast checker.
- Confirm task updates are announced by a screen reader or accessibility inspector.

**Important:** Lighthouse, WAVE and axe scores must be measured on the actual running page. No test score is claimed in this report.

## 7. Challenges and Solutions
- **Keyboard accessibility:** visible focus indicators and a skip link were added.
- **Screen-reader feedback:** a polite live region announces task changes.
- **Responsive design:** CSS grid and media queries adjust the layout for smaller screens.
- **Avoiding unnecessary downloads:** external images, icon libraries and web fonts were removed.
- **Safe dynamic content:** JavaScript uses `textContent` for task titles.

## 8. Conclusion
The NovaSpace webpage demonstrates how performance and accessibility can be improved together. Semantic HTML, responsive CSS, deferred JavaScript, reduced external requests and keyboard-friendly controls create a simpler and more inclusive user experience.

**Internship Task:** Week 4 – Enhancing Web Page Performance and Accessibility  
**Project:** NovaSpace – Accessible Workspace
