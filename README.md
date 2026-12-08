# Computer Science 11 – online course

A Stepik-style course for Grade 11 Computer Science (NIS Programme 2.0), classes **11C** and **11H**.
Students study the theory, answer check questions, practise, use the trainers, do exam tasks and homework, and take a unit test at the end of each unit. Every action is saved on the server, and the teacher sees everything in the teacher mode.

Current content:
- **Term 1** – Unit 11.1A *Computer systems: software* (10 topics + unit test), Unit 11.1B *Web design* (4 topics + unit test), Unit 11.1C *Project development: analysis* (4 topics + unit test).
- **Term 2** – Unit 11.2A *Information systems* (9 topics + unit test) and Unit 11.2B *Project development: design* (6 topics + unit test).
- **Term 3** – Unit 11.3A *Data presentation* (5 topics + unit test), Unit 11.3B *Web programming* (PHP + MySQL, 5 topics + unit test), Unit 11.3C *Network technologies* (6 topics + unit test).
- **Term 4** – Unit 11.4A *Project development: implementation* (6 topics + unit test), Unit 11.4B *Information security* (4 topics + unit test).

## How a topic works

| Step | What the student does | How it is checked |
| --- | --- | --- |
| Theory | reads the lesson (based on bzfar.org, rewritten for the course) with diagrams and memes, answers “Check yourself” questions | automatic |
| Practice | 5–6 questions (choice, true/false, fill in, order, match) with hints that open one at a time | automatic; tries and hints are recorded |
| Trainer(s) | works in the matching trainer on sql-trainer-omega.vercel.app with the same name and class | the teacher sees the trainer results in “Trainers” |
| Exam tasks | tasks from the NIS Grade 12 CS exam papers 2022–2025, written answers; the official mark scheme opens after submitting | teacher marks |
| Homework | a detailed written answer; each student gets a personal variant (one of three scenarios) | teacher marks with the rubric |

Unit test: 20–22 automatically marked questions in a different order for every student + 2 written exam questions, 40 minutes, one attempt, the timer keeps running after closing the page.

## Cheating checks

- Students log in with name, class and a personal 4-digit code (stored as a hash); nobody can open or submit work for another student.
- In written answers paste and drag-and-drop are blocked; every attempt is recorded.
- Recorded for every written answer: key presses, typing time, inserted blocks of text (auto-typers), leaving the page.
- Flags: paste attempts, text inserted without typing, more characters than key presses, typing faster than 45 words/min, leaving the page 4+ times; leaving the test page 2+ times.
- Flagged work is highlighted **orange** in the teacher mode; hover a cell to see why.
- Submitted answers and finished tests cannot be changed (the server refuses); the teacher can reopen them.

## Teacher mode

“Teacher” button → PIN (env `TEACHER_PIN`). Tabs:
- **Class overview** – students × topics/tests, percent of steps done, test scores, orange = possible cheating; CSV export.
- **Written work to mark** – all submitted written answers without a mark, oldest first, with the task, the official mark scheme / rubric, typing statistics and flags; enter a mark and a comment (students see them).
- **Student** – everything one student did: steps, written answers, activity log; reopen or delete a topic/test.
- **Trainers** – results of the sql-trainer trainers (DDL, DML, DFD, Normalisation, Validation, Database, Aggregates), matched by name and class.
- **Students & codes** – reset a forgotten code.

## Deploy on Vercel

1. Vercel → **Add New… → Project** → import `zhanar-moldabayeva/cs11-course` (Framework preset: *Other*, no build command).
2. Project → **Storage** → **Connect Database** → choose the **same Upstash Redis database** that the `sql-trainer` project uses. Then the teacher mode can show the trainer results. (A new database also works, but the “Trainers” tab will be empty.)
3. Project → **Settings → Environment Variables** → add `TEACHER_PIN` (and optionally `COURSE_SECRET`, any long random text).
4. **Redeploy**. Open the site, log in as a test student, then press “Teacher”.

The course data is kept in the Redis hashes `course:students` and `course:progress`; the trainers’ data (`results:*`) is only read.

## Local run

```powershell
copy .env.example .env   # set TEACHER_PIN
npm run dev              # http://localhost:3000
npm run check            # checks the content (ids, answers, images)
```

Without Upstash variables the data is saved to `.data/course.json`.

## Adding content

Each unit is one file in `content/` (`unit-1a.js` … `unit-2b.js`) that pushes a unit (with `term`) into `window.COURSE.units`; add the file to `index.html` and to `FILES` in `scripts/check-content.mjs`. A topic has `theory` (HTML strings and `{ check: question }`), `practice`, `trainers`, `exam` (with the official mark scheme in `ms`) and `homework` (`variants`, `rubric`, `minWords`, `marks`); a unit has a `test`. Question types: `mcq`, `tf`, `multi`, `fill` (accepted answers; `re:` for a regular expression), `order`, `match`. Run `npm run check` after editing.

## Sources

- Theory: based on the bzfar.org Grade 11 (NIS Programme 2.0) lessons linked at the end of every theory page.
- Exam tasks and mark schemes: NIS Grade 12 Computer Science exam papers 2022–2025 (Center for Pedagogical Measurements).
- Diagrams and memes are drawn for this course.
