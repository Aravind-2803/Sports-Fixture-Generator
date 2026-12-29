# 🏆 Sports Tournament Fixture Generator

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![PHP](https://img.shields.io/badge/PHP-7.x%2B-777BB4?style=for-the-badge&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-5.7%2B-4479A1?style=for-the-badge&logo=mysql&logoColor=white)

A complete web-based **Sports Tournament Fixture Generator** built with PHP and MySQL. It allows tournament organizers to register teams, generate fixtures (round robin or knockout), calculate points tables with bonus rules, and produce printable tournament invoices — all from a single-page tabbed interface.

---

## 📋 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Database Schema](#-database-schema)
- [Installation](#-installation)
- [Usage](#-usage)
- [How It Works](#-how-it-works)
- [API Endpoints](#-api-endpoints)
- [Points Table Rules](#-points-table-rules)
- [Validation Rules](#-validation-rules)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

---

## ✨ Features

### 🗂️ Module 1 — Team Catalogue
- Displays all registered teams in a clean, responsive table
- **Live search** by team name or captain name (case-insensitive)
- **Sport filter** dropdown (All / Cricket / Football / Badminton / Basketball / Tennis)
- Auto-loads teams from MySQL; falls back to 10 hardcoded teams if DB is offline

### 📝 Module 2 — Team Registration
- 11-field registration form with **real-time validation on blur**
- Regex-powered checks for name, email, phone, password, PIN, city, strength
- Enforces **captain age ≥ 18** via date-of-birth validation
- Password strength: ≥8 chars, 1 uppercase, 1 digit, 1 special character
- Persists new teams to MySQL via `save_team.php`

### ⚔️ Module 3 — Fixture Generator
- Two tournament formats:
  - **Round Robin** — every team plays every other team
  - **Knockout** — single elimination with automatic BYE handling
- Auto-assigns match dates (one day apart from today) and venues (Team A's city)
- Remove individual matches or clear the entire fixture
- Persists fixtures to MySQL via `save_fixture.php`

### 📊 Module 4 — Points Table Engine
- Dynamically builds a score-entry form from the generated fixture
- **BYE auto-wins** — 3 points awarded automatically
- Computes Played / Won / Drawn / Lost / Base / Bonus / Total
- **Threshold bonus**: ≥12 → +5, ≥9 → +3, ≥6 → +2, ≥3 → +1
- **Sport bonus**: Cricket +2 · Football +1 · Badminton +0.5 · Basketball +1.5 · Tennis +0.5
- **Coupon code** `BONUS5` → +5 points to every team
- Ranks teams by total points (tie-breaker: wins)
- Qualified (≥6 pts) vs Eliminated badges, top-2 rows highlighted
- Persists results to MySQL via `save_results.php`

### 🧾 Module 5 — Invoice / Printable Report
- Summary card: teams registered · matches generated · invoice date
- Generates a **printable invoice** in a new window with:
  - Auto-generated invoice number (`INV-YYYY-XXXXXX`)
  - Tournament summary + full fixture table
  - Final points table with Qualified/Eliminated status
  - Print / Save-as-PDF button with `@media print` styling

### 🎨 User Interface
- Clean, modern, responsive design
- Tabbed single-page layout (all 5 modules in one page)
- Color-coded status badges and rank highlights
- Smooth hover animations and transitions
- Mobile-friendly responsive grid

---

## 📸 Screenshots
```
/screenshots
├── catalogue.png
├── register.png
├── fixture.png
├── points.png
└── invoice.png
```

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | HTML5, CSS3, JavaScript (Vanilla, ES5-compatible) |
| **Backend** | PHP 7.4+ / 8.x (procedural, `mysqli`) |
| **Database** | MySQL / MariaDB |
| **AJAX** | `fetch()` API |
| **Layout** | Single-page tabbed interface |
| **Styling** | Custom CSS (no frameworks) |

---

## 📁 Project Structure
```
sports-fixture/
│
├── index.html # Main SPA — all 5 module tabs
├── style.css # Complete stylesheet
├── script.js # All frontend logic (modules 1–5)
│
├── config.php # Database connection (XAMPP defaults)
├── get_teams.php # GET → returns all teams as JSON
├── save_team.php # POST → inserts a new team
├── save_fixture.php # POST → replaces fixture in matches
├── save_results.php # POST → replaces points snapshot in results
│
├── sports_fixture.sql # Database schema + sample data
└── README.md # This file
```


---

## 🗄 Database Schema

### `teams`
| Column | Type | Description |
|--------|------|-------------|
| `id` | INT (PK, AI) | Team identifier |
| `team_name` | VARCHAR(100) | Team display name |
| `captain_name` | VARCHAR(100) | Captain's full name |
| `sport` | VARCHAR(50) | Sport discipline |
| `city` | VARCHAR(100) | Home city |
| `strength` | INT | Number of players |
| `email` | VARCHAR(100) | Captain's email |
| `phone` | VARCHAR(15) | Captain's phone |
| `pin_code` | VARCHAR(6) | Postal PIN code |
| `dob` | DATE | Captain's date of birth |
| `registered_at` | TIMESTAMP | Registration timestamp |

### `matches`
| Column | Type | Description |
|--------|------|-------------|
| `id` | INT (PK, AI) | Match identifier |
| `match_no` | INT | Match number within fixture |
| `team_a` | VARCHAR(100) | First team |
| `team_b` | VARCHAR(100) | Second team (may be `"BYE"`) |
| `venue` | VARCHAR(100) | Match venue |
| `match_date` | DATE | Scheduled date (nullable) |
| `score_a` | INT | Team A score (nullable) |
| `score_b` | INT | Team B score (nullable) |
| `created_at` | TIMESTAMP | Creation timestamp |

### `results`
| Column | Type | Description |
|--------|------|-------------|
| `id` | INT (PK, AI) | Result identifier |
| `team_name` | VARCHAR(100) | Team name |
| `played` | INT | Matches played |
| `won` | INT | Matches won |
| `drawn` | INT | Matches drawn |
| `lost` | INT | Matches lost |
| `base_points` | DECIMAL(6,2) | Points from results |
| `bonus_points` | DECIMAL(6,2) | Bonus + sport bonus |
| `total_points` | DECIMAL(6,2) | Final total |
| `updated_at` | TIMESTAMP | Last update time |

### Sample Data Included
- ✅ 10 teams across 5 sports
- ✅ 6 sample matches (Round Robin for first 4 teams)
- ✅ 4 sample result rows

---

## ⚙ Installation

### Prerequisites
- PHP 7.4 or higher (8.x recommended)
- MySQL 5.7+ or MariaDB 10.3+
- Apache / Nginx (or XAMPP / WAMP / MAMP)

### Step 1: Clone the Repository

```bash
git clone https://github.com/<your-username>/sports-fixture.git
```

### Step 2: Move to Web Server Directory
```bash
# For XAMPP (Windows)
copy sports-fixture C:\xampp\htdocs\

# For XAMPP (macOS)
cp -r sports-fixture /Applications/XAMPP/htdocs/

# For XAMPP (Linux)
cp -r sports-fixture /opt/lampp/htdocs/
```

### Step 3: Create the Database

1.Open phpMyAdmin or your MySQL client
2.Run the SQL file:
```bash
mysql -u root -p < sports_fixture.sql 
```
Or import `sports_fixture.sql` via phpMyAdmin.

### Step 4: Configure Database Connection

Edit `config.php` if your credentials differ:
```php
$DB_HOST = "localhost";
$DB_USER = "root";
$DB_PASS = "";              // XAMPP default: empty
$DB_NAME = "sports_fixture";
```

### Step 5: Start the Server

Make sure Apache and MySQL are running, then open:

```
http://localhost/sports-fixture/index.html
```

## 🚀 Usage
### 1. Browse Teams
- Open **🗂️ Team Catalogue tab**
- Use the search box or sport filter dropdown

### 2. Register a Team
- Go to **📝 Register Team tab**
- Fill all 11 fields — validation runs on blur
- Click Register Team → new team appears in catalogue immediately

### 3. Generate a Fixture
- Go to **⚔️ Fixture Generator tab**
- Choose Round Robin or Knockout
- Enter number of teams (≥2 and ≤ catalogue size)
- Click Generate Fixture → matches get sequential dates and venues

### 4. Calculate Points Table
- Go to **📊 Points Table tab** — matches load automatically
- Enter scores for both teams in every match
- Click Calculate Points Table
- Optionally enter coupon BONUS5 for +5 to all teams
- View the ranked table with Qualified/Eliminated badges

### 5. Generate Invoice
- Go to **🧾 Invoice tab**
- Click Generate Invoice — a new window opens with a printable report
- Click **🖨️ Print / Save as PDF** inside the invoice

---

## 🔄 How It Works

### Registration Flow

```
Fill form → validateField() on blur
        │
        ▼
  All fields valid?
   ├── No  → ❌ Show inline error, block submit
   └── Yes → ✅ Push to local `teams[]` array
        │
        ▼
POST save_team.php (JSON)
        │
        ▼
INSERT into `teams` → return new ID
```

### Fixture Generation Flow
```
Select type + team count
        │
        ▼
Round Robin: for i < j → match(i, j)
Knockout:   pair(i, i+1), odd → BYE
        │
        ▼
Assign dates (today + matchId) & venue (Team A city)
        │
        ▼
POST save_fixture.php → TRUNCATE + INSERT
```

### Points Calculation Flow
```
Load matches → render score inputs
        │
        ▼
Enter scores → Calculate Points Table
        │
        ├── BYE → auto-win (3 pts)
        ├── Win/Loss → 3/0 pts
        └── Draw → 1/1 pts
        │
        ▼
Apply threshold bonus + sport bonus
        │
        ▼
Prompt coupon (BONUS5 → +5 all)
        │
        ▼
Sort by total ↓, tie-break wins ↓
        │
        ▼
POST save_results.php → TRUNCATE + INSERT
```

### Status Workflow
```
pending ──▶ processing ──▶ completed
```

### AJAX Endpoints

| File | Purpose | Method |
|------|---------|------------|
| `get_teams.php` | Load all teams from MySQL | GET |
| `save_team.php` | Insert a new team | POST |
| `save_fixture.php` | Replace entire fixture | POST |
| `save_results.php` | Replace points snapshot | POST |

---

## 📡 API Endpoints
### GET get_teams.php
- Returns all teams ordered by id.

**Response:**
```json
{
  "success": true,
  "teams": [
    {
      "id": 1,
      "name": "Chennai Kings",
      "captain": "Ravi Kumar",
      "sport": "Cricket",
      "city": "Chennai",
      "strength": 11,
      "email": "ravi@kings.com",
      "phone": "9876543210",
      "pinCode": "600001",
      "dob": "2000-05-14"
    }
  ]
}
```
### POST save_team.php

**Request:**
```json
{
  "teamName": "New Team",
  "captainName": "Captain Name",
  "sport": "Cricket",
  "city": "Chennai",
  "strength": 11,
  "email": "captain@example.com",
  "phone": "9876543210",
  "pinCode": "600001",
  "dob": "2000-01-01"
}
```
**Response:**
```json
{ "success": true, "id": 11 }
```
### POST save_fixture.php
**Resuest:**
```json
{
  "matches": [
    {
      "id": 1,
      "teamA": "Chennai Kings",
      "teamB": "Mumbai Titans",
      "venue": "Chennai",
      "date": "2026-10-07"
    }
  ]
}
```
**Response:**
```json
{ "success": true, "inserted": 6 }
```
### POST save_results.php
**Request:**
```json
{
  "results": [
    {
      "name": "Chennai Kings",
      "played": 3, "won": 3, "drawn": 0, "lost": 0,
      "basePoints": 9, "bonus": 5, "total": 14
    }
  ]
}
```
**Response**
```json
{ "success": true, "inserted": 4 }
```
---

## 📐 Points Table Rules
### Base Points
| Result | Points |
|--------|--------|
| Win | 3 |
| Draw | 1 |
| Loss | 0 |
| BYE (opponent = "BYE") | 3 |

### Bonus Points (threshold-based)
| Base Points | Bonus |
|-------------|-------|
| ≥ 12 | +5 |
| ≥ 9 | +3 |
| ≥ 6 | +2 |
| ≥ 3 | +1 |
| < 3 | +0 |

### Sport Bonus (per team)
| Sport | Bonus |
|-------|-------|
| Cricket | +2 |
| Football | +1 |
| Badminton | +0.5 |
| Basketball | +1.5 |
| Tennis | +0.5 |

### Coupon Code

- Enter BONUS5 in the prompt → +5 points to every team (added to both bonus and total)
- Invalid codes apply no bonus but display a warning

### Ranking
1. Total points (descending)
2. Tie-breaker: wins (descending)
3. Total ≥ 6 → Qualified · otherwise → Eliminated
---

## ✅ Validation Rules
# All regexes live in script.js under the REGEX object.
| Field | Rule |
|-------|------|
| Team Name | `/^[A-Za-z ]{3,30}$/` — letters and spaces, 3–30 chars |
| Captain Name | `/^[A-Za-z ]{3,30}$/` |
| Email | `/^[\w.-]+@[\w.-]+\.[A-Za-z]{2,}$/` |
| Phone | `/^[6-9]\d{9}$/` — 10 digits starting 6–9 |
| Password | `/^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/` |
| Confirm Password | Must equal password field |
| PIN Code | `/^\d{6}$/` |
| DOB | Valid date · captain must be ≥18 |
| City | `/^[A-Za-z ]{2,30}$/` |
| Sport | Must select one from dropdown |
| Strength | `/^\d+$/` · must be ≥1 |

---

## 🤝 Contributing
Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch: git checkout -b feature/AmazingFeature
3. Commit your changes: git commit -m 'Add some AmazingFeature'
4. Push to the branch: git push origin feature/AmazingFeature
5. Open a Pull Request
---

## Ideas for Improvement

□ User authentication (admin login)

□ Support for multi-stage tournaments (groups + playoffs)

□ Real-time fixture bracket visualization

□ PDF export (beyond browser print)

□ Search & filter in points table and invoice

□ Edit team details

□ Booking cancellation / fixture reset per match

□ Payment / entry-fee tracking

□ Dark mode

---

## ⚠️ Known Issues & Security Notes

**Important: This project was built for learning/demo purposes. Before production use:**
- ⚠️ SQL queries use mysqli prepared statements in write endpoints — read endpoint is simple query()
- ⚠️ No authentication or authorization
- ⚠️ TRUNCATE in save_fixture.php / save_results.php wipes previous data
- ⚠️ No CSRF protection
- ⚠️ Error messages may expose database structure
- ⚠️ Client-side validation only (no server-side re-validation)

# Recommended fixes for production:

- Add server-side validation in all PHP endpoints
- Add user authentication
- Add CSRF tokens
- Sanitize and escape all outputs
- Implement soft-delete instead of TRUNCATE
---

## 📄 License
This project is licensed under the MIT License.

```
MIT License

Copyright (c) 2026 Aravind Velsamy

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```
---
## 👤 Author
**Aravind**
- GitHub: [Aravind-2803](https://github.com/Aravind-2803/Laundry-Management-System)
- Email: aravindv2803@gmail.com
---

## 🙏 Acknowledgments

- Built with ❤️ using PHP & MySQL
- Icons and emojis for visual indicators
- Inspired by real-world tournament management workflows
- Fallback default teams keep the demo functional even without XAMPP

---

<p align="center"> 
  <b>⭐ If you found this project helpful, please give it a star! ⭐</b> 
</p> 
