# Cron Expression Visualizer & Recurrence Pattern Generator

This project is a frontend task built using **React + TypeScript**.  
It contains two independent modules:

1. **Cron Expression Evaluator**
2. **Recurrence Pattern Generator**

The goal is to parse cron expressions, visualize their fields, and generate human-readable recurrence descriptions based on user selections.

---

## 🚀 Tech Stack

- React
- TypeScript
- Vite (boilerplate provided)
- No backend
- No external cron libraries

---

## 📁 Project Structure

```text
src/
 ├── App.tsx
 ├── components/
 │    ├── CronExpressionEvaluator.tsx
 │    └── RecurrencePatternGenerator.tsx
 ├── main.tsx
 └── index.css


🧩 Part 1: Cron Expression Evaluator
📌 Description

This module allows the user to input a cron expression and visually displays each cron field.

The cron expression format used in this task has 6 fields:

        Seconds Minutes Hours Days Month DayOfWeek


✅ Functional Requirements

Renders a single cron expression input field

Parses the cron expression into 6 individual fields

Displays all fields even if input is invalid

Marks fields as (active) when the value is not *

Resets all fields to * if the input is invalid

Handles extra spaces gracefully

🧪 Examples
Valid Input
0 15 12 1 JAN MON


Output:

Seconds: 0 (active)
Minutes: 15 (active)
Hours: 12 (active)
Days: 1 (active)
Month: JAN (active)
Day of Week: MON (active)

All Wildcards
* * * * * *


Output:

Seconds: *
Minutes: *
Hours: *
Days: *
Month: *
Day of Week: *

Invalid Input (less than 6 parts)
0 15 12 1 JAN


Output:

Seconds: *
Minutes: *
Hours: *
Days: *
Month: *
Day of Week: *

🧩 Part 2: Recurrence Pattern Generator
📌 Description

This module generates a human-readable schedule description based on user-selected recurrence patterns.

🔁 Supported Recurrence Patterns
1️⃣ Daily

Input: Time

Output:

Runs every day at 10:30.

2️⃣ Weekly

Inputs:

Time

Days of Week (multiple selection)

With selected days

Runs every week on Monday, Friday at 08:30.


Without selected days

Runs every week at 18:30.

3️⃣ Monthly

Inputs:

Day of Month (1–31)

Time

Output:

Runs every month on the 15th day at 09:00.


✔️ Ordinal suffixes are handled correctly (1st, 2nd, 3rd, 11th, etc.)

🖥️ UI Behavior Rules

Time input is always visible

Daily → only Time is shown

Weekly → Time + Days of Week checkboxes

Monthly → Time + Day of Month dropdown

Description updates in real time

🧪 How to Test the Application
1️⃣ Install dependencies
npm install

2️⃣ Run the project
npm run dev

🔍 Test Checklist
Cron Evaluator

Test valid cron input

Test wildcard input

Test invalid input

Test extra spaces

Recurrence Generator

Switch between Daily / Weekly / Monthly

Select multiple days in Weekly

Leave Weekly days unselected

Change Day of Month in Monthly

Verify generated description text