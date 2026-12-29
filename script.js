// ======================================================
// Sports Tournament Fixture Generator
// Author: Aravind Velsamy — Roll No: 2024239027
// ======================================================

// ---------- Global arrays ----------
let teams = [];
let matches = [];

// ======================================================
// MODULE 1 — TEAM CATALOGUE
// ======================================================

// ---------- Team Constructor ----------
function Team(id, name, captain, sport, city, strength, email, phone, pinCode, dob) {
  this.id = id;
  this.name = name;
  this.captain = captain;
  this.sport = sport;
  this.city = city;
  this.strength = strength;
  this.email = email;
  this.phone = phone;
  this.pinCode = pinCode;
  this.dob = dob;
}

// ---------- Default 10 Teams (fallback if XAMPP not running) ----------
teams.push(new Team(1, "Chennai Kings",      "Ravi Kumar",    "Cricket",    "Chennai",   11, "ravi@kings.com",    "9876543210", "600001", "2000-05-14"));
teams.push(new Team(2, "Mumbai Titans",      "Arjun Mehta",   "Cricket",    "Mumbai",    11, "arjun@titans.com",  "9823456781", "400001", "1998-08-22"));
teams.push(new Team(3, "Delhi Dynamos",      "Rohit Sharma",  "Football",   "Delhi",     11, "rohit@dynamos.com", "9811223344", "110001", "1999-01-10"));
teams.push(new Team(4, "Bangalore Blasters", "Kiran Rao",     "Football",   "Bangalore", 11, "kiran@blast.com",   "9845567788", "560001", "1997-11-30"));
teams.push(new Team(5, "Kolkata Warriors",   "Sourav Das",    "Badminton",  "Kolkata",    2, "sourav@war.com",    "9830011223", "700001", "2001-03-18"));
teams.push(new Team(6, "Pune Panthers",      "Nikhil Joshi",  "Badminton",  "Pune",       2, "nikhil@pan.com",    "9822003344", "411001", "2000-07-07"));
teams.push(new Team(7, "Hyderabad Hawks",    "Imran Khan",    "Basketball", "Hyderabad",  5, "imran@hawks.com",   "9848011223", "500001", "1999-09-25"));
teams.push(new Team(8, "Jaipur Jaguars",     "Vikram Singh",  "Tennis",     "Jaipur",     1, "vikram@jag.com",    "9829004455", "302001", "2002-12-05"));
teams.push(new Team(9, "Kochi Chargers",     "Anand Menon",   "Cricket",    "Kochi",     11, "anand@chg.com",     "9847011223", "682001", "1996-04-17"));
teams.push(new Team(10,"Goa Gladiators",     "Ryan Fernandes","Football",   "Goa",       11, "ryan@gla.com",      "9823009988", "403001", "2000-10-02"));

// ---------- Render teams into table ----------
function renderTeams(list) {
  const tbody = document.getElementById("catalogueBody");
  tbody.innerHTML = "";

  if (list.length === 0) {
    document.getElementById("noResults").style.display = "block";
    return;
  } else {
    document.getElementById("noResults").style.display = "none";
  }

  for (let i = 0; i < list.length; i++) {
    const t = list[i];

    const tr = document.createElement("tr");

    const tdId       = document.createElement("td");
    const tdName     = document.createElement("td");
    const tdCaptain  = document.createElement("td");
    const tdSport    = document.createElement("td");
    const tdCity     = document.createElement("td");
    const tdStrength = document.createElement("td");

    tdId.textContent       = t.id;
    tdName.textContent     = t.name;
    tdCaptain.textContent  = t.captain;
    tdSport.textContent    = t.sport;
    tdCity.textContent     = t.city;
    tdStrength.textContent = t.strength;

    tr.appendChild(tdId);
    tr.appendChild(tdName);
    tr.appendChild(tdCaptain);
    tr.appendChild(tdSport);
    tr.appendChild(tdCity);
    tr.appendChild(tdStrength);

    tbody.appendChild(tr);
  }
}

// ---------- Live search ----------
function liveSearch() {
  const query = document.getElementById("searchBox").value.trim();
  const pattern = new RegExp(query, "i");

  const filtered = teams.filter(function (t) {
    return pattern.test(t.name) || pattern.test(t.captain);
  });

  renderTeams(filtered);
}

// ---------- Sport dropdown filter ----------
function filterBySport() {
  const sport = document.getElementById("sportFilter").value;

  switch (sport) {
    case "all":        renderTeams(teams); break;
    case "Cricket":    renderTeams(teams.filter(t => t.sport === "Cricket")); break;
    case "Football":   renderTeams(teams.filter(t => t.sport === "Football")); break;
    case "Badminton":  renderTeams(teams.filter(t => t.sport === "Badminton")); break;
    case "Basketball": renderTeams(teams.filter(t => t.sport === "Basketball")); break;
    case "Tennis":     renderTeams(teams.filter(t => t.sport === "Tennis")); break;
    default:           renderTeams(teams);
  }
}

// ---------- Tab switching ----------
function setupTabs() {
  const btns = document.querySelectorAll(".tab-btn");
  const contents = document.querySelectorAll(".tab-content");

  btns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      btns.forEach(b => b.classList.remove("active"));
      contents.forEach(c => c.classList.remove("active"));

      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });
}

// ---------- Initial load ----------
window.addEventListener("DOMContentLoaded", function () {
  renderTeams(teams);
  setupTabs();

  // ---------- Try loading teams from MySQL ----------
  fetch("get_teams.php")
    .then(res => res.json())
    .then(data => {
      if (data.success && data.teams && data.teams.length > 0) {
        teams = data.teams.map(t => new Team(
          t.id, t.name, t.captain, t.sport, t.city,
          t.strength, t.email, t.phone, t.pinCode, t.dob
        ));
        renderTeams(teams);
        console.log("✅ Loaded " + teams.length + " teams from MySQL");
      } else {
        console.log("ℹ️ Using default teams (DB empty or not available)");
      }
    })
    .catch(err => {
      console.log("ℹ️ XAMPP not running — using local teams only");
    });
});

// ======================================================
// MODULE 2 — TEAM REGISTRATION FORM
// ======================================================

// ---------- RegExp patterns ----------
const REGEX = {
  teamName:    /^[A-Za-z ]{3,30}$/,
  captainName: /^[A-Za-z ]{3,30}$/,
  email:       /^[\w.-]+@[\w.-]+\.[A-Za-z]{2,}$/,
  phone:       /^[6-9]\d{9}$/,
  password:    /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/,
  pinCode:     /^\d{6}$/,
  city:        /^[A-Za-z ]{2,30}$/,
  strength:    /^\d+$/
};

// ---------- validateField() ----------
function validateField(fieldId) {
  const input = document.getElementById(fieldId);
  const errEl = document.getElementById("err-" + fieldId);
  let value = input.value.trim();
  let error = "";

  switch (fieldId) {

    case "teamName":
      if (value === "") error = "Team name is required.";
      else if (!REGEX.teamName.test(value))
        error = "Letters and spaces only, 3-30 characters.";
      break;

    case "captainName":
      if (value === "") error = "Captain name is required.";
      else if (!REGEX.captainName.test(value))
        error = "Letters and spaces only, 3-30 characters.";
      break;

    case "email":
      if (value === "") error = "Email is required.";
      else if (!REGEX.email.test(value))
        error = "Enter a valid email address.";
      break;

    case "phone":
      if (value === "") error = "Phone number is required.";
      else if (!REGEX.phone.test(value))
        error = "Enter a valid 10-digit number starting with 6-9.";
      break;

    case "password":
      if (value === "") error = "Password is required.";
      else if (!REGEX.password.test(value))
        error = "Min 8 chars with an uppercase letter, a number and a special character.";
      break;

    case "confirmPassword":
      const pwd = document.getElementById("password").value;
      if (value === "") error = "Please confirm your password.";
      else if (value !== pwd) error = "Passwords do not match.";
      break;

    case "pinCode":
      if (value === "") error = "PIN code is required.";
      else if (!REGEX.pinCode.test(value))
        error = "Enter a valid 6-digit PIN code.";
      break;

    case "dob":
      if (value === "") {
        error = "Date of birth is required.";
      } else {
        const dobDate = new Date(value);
        const today = new Date();
        let age = today.getFullYear() - dobDate.getFullYear();
        const m = today.getMonth() - dobDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < dobDate.getDate())) {
          age--;
        }
        if (isNaN(dobDate.getTime())) error = "Enter a valid date.";
        else if (age < 18) error = "Captain must be at least 18 years old.";
      }
      break;

    case "city":
      if (value === "") error = "City is required.";
      else if (!REGEX.city.test(value))
        error = "City name should be letters only (2-30 chars).";
      break;

    case "sport":
      if (value === "") error = "Please select a sport.";
      break;

    case "strength":
      if (value === "") error = "Team strength is required.";
      else if (!REGEX.strength.test(value) || parseInt(value) < 1)
        error = "Team strength must be a positive number.";
      break;

    default:
      error = "";
  }

  if (error) {
    errEl.textContent = error;
    input.classList.add("invalid");
    input.classList.remove("valid");
    return false;
  } else {
    errEl.textContent = "";
    input.classList.remove("invalid");
    input.classList.add("valid");
    return true;
  }
}

// ---------- handleSubmit() ----------
function handleSubmit(event) {
  event.preventDefault();

  const fields = [
    "teamName", "captainName", "email", "phone",
    "password", "confirmPassword", "pinCode",
    "dob", "city", "sport", "strength"
  ];

  let allValid = true;
  for (let i = 0; i < fields.length; i++) {
    if (!validateField(fields[i])) {
      allValid = false;
    }
  }

  if (!allValid) {
    document.getElementById("successMsg").style.display = "none";
    return false;
  }

  const newTeam = new Team(
    teams.length + 1,
    document.getElementById("teamName").value.trim(),
    document.getElementById("captainName").value.trim(),
    document.getElementById("sport").value,
    document.getElementById("city").value.trim(),
    parseInt(document.getElementById("strength").value),
    document.getElementById("email").value.trim(),
    document.getElementById("phone").value.trim(),
    document.getElementById("pinCode").value.trim(),
    document.getElementById("dob").value
  );

  teams.push(newTeam);

  // ---------- Save to MySQL via XAMPP ----------
  fetch("save_team.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      teamName:    newTeam.name,
      captainName: newTeam.captain,
      sport:       newTeam.sport,
      city:        newTeam.city,
      strength:    newTeam.strength,
      email:       newTeam.email,
      phone:       newTeam.phone,
      pinCode:     newTeam.pinCode,
      dob:         newTeam.dob
    })
  })
  .then(r => r.json())
  .then(d => {
    if (d.success) console.log("✅ Team saved to DB with ID:", d.id);
    else           console.error("❌ DB error:", d.error);
  })
  .catch(e => console.log("ℹ️ XAMPP not running — team saved locally only"));

  renderTeams(teams);
  document.getElementById("successMsg").style.display = "block";
  document.getElementById("registerForm").reset();

  document.querySelectorAll(".form-group input, .form-group select")
    .forEach(el => el.classList.remove("valid", "invalid"));
  document.querySelectorAll(".error").forEach(el => el.textContent = "");

  setTimeout(function () {
    document.getElementById("successMsg").style.display = "none";
  }, 3000);

  return true;
}

// ======================================================
// MODULE 3 — FIXTURE GENERATION
// ======================================================

function Match(id, teamA, teamB, venue, date) {
  this.id = id;
  this.teamA = teamA;
  this.teamB = teamB;
  this.venue = venue;
  this.date = date;
}

function generateFixture() {
  const errorEl = document.getElementById("fixtureError");
  const infoEl  = document.getElementById("fixtureInfo");
  const table   = document.getElementById("fixtureTable");
  const noFix   = document.getElementById("noFixture");

  errorEl.textContent = "";
  infoEl.style.display = "none";

  try {
    const type = document.getElementById("tournamentType").value;
    const countRaw = document.getElementById("teamCount").value;

    if (countRaw === "") {
      throw new Error("Please enter the number of teams.");
    }

    const count = parseInt(countRaw);

    if (isNaN(count)) {
      throw new Error("Number of teams must be a number.");
    }

    if (count < 2) {
      throw new Error("Number of teams must be at least 2.");
    }

    if (count > teams.length) {
      throw new Error(
        "Requested number of teams exceeds available capacity (" +
        teams.length + " teams in catalogue)."
      );
    }

    const selected = teams.slice(0, count);

    matches = [];
    let matchId = 1;
    const today = new Date();

    if (type === "roundrobin") {
      for (let i = 0; i < selected.length; i++) {
        for (let j = i + 1; j < selected.length; j++) {
          const matchDate = new Date(today);
          matchDate.setDate(today.getDate() + matchId);

          matches.push(new Match(
            matchId,
            selected[i].name,
            selected[j].name,
            selected[i].city,
            matchDate.toISOString().split("T")[0]
          ));
          matchId++;
        }
      }
    } else {
      for (let i = 0; i < selected.length - 1; i += 2) {
        const matchDate = new Date(today);
        matchDate.setDate(today.getDate() + matchId);

        matches.push(new Match(
          matchId,
          selected[i].name,
          selected[i + 1].name,
          selected[i].city,
          matchDate.toISOString().split("T")[0]
        ));
        matchId++;
      }
      if (selected.length % 2 !== 0) {
        matches.push(new Match(
          matchId,
          selected[selected.length - 1].name,
          "BYE",
          selected[selected.length - 1].city,
          "—"
        ));
      }
    }

    renderFixture();
    table.style.display = "table";
    noFix.style.display = "none";

    infoEl.textContent = "✅ " + matches.length + " matches generated for " +
                         count + " teams (" + type + ").";
    infoEl.style.display = "block";

    // ---------- Save fixture to MySQL ----------
    fetch("save_fixture.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ matches: matches })
    })
    .then(r => r.json())
    .then(d => console.log("Fixture saved to DB:", d))
    .catch(e => console.log("ℹ️ XAMPP not running — fixture saved locally only"));

  } catch (err) {
    errorEl.textContent = "❌ " + err.message;
    table.style.display = "none";
    noFix.style.display = "block";
    console.warn("Fixture error caught:", err.message);
  }
}

function renderFixture() {
  const tbody = document.getElementById("fixtureBody");
  tbody.innerHTML = "";

  for (let i = 0; i < matches.length; i++) {
    const m = matches[i];
    const tr = document.createElement("tr");

    const tdId     = document.createElement("td");
    const tdA      = document.createElement("td");
    const tdB      = document.createElement("td");
    const tdVenue  = document.createElement("td");
    const tdDate   = document.createElement("td");
    const tdAction = document.createElement("td");

    tdId.textContent    = m.id;
    tdA.textContent     = m.teamA;
    tdB.textContent     = m.teamB;
    tdVenue.textContent = m.venue;
    tdDate.textContent  = m.date;

    const btn = document.createElement("button");
    btn.textContent = "Remove";
    btn.className = "btn-remove";
    btn.setAttribute("onclick", "removeMatch(" + m.id + ")");
    tdAction.appendChild(btn);

    tr.appendChild(tdId);
    tr.appendChild(tdA);
    tr.appendChild(tdB);
    tr.appendChild(tdVenue);
    tr.appendChild(tdDate);
    tr.appendChild(tdAction);

    tbody.appendChild(tr);
  }
}

function removeMatch(id) {
  const ok = confirm("Are you sure you want to remove match #" + id + "?");
  if (!ok) return;

  let index = -1;
  for (let i = 0; i < matches.length; i++) {
    if (matches[i].id === id) {
      index = i;
      break;
    }
  }

  if (index !== -1) {
    matches.splice(index, 1);
    renderFixture();

    if (matches.length === 0) {
      document.getElementById("fixtureTable").style.display = "none";
      document.getElementById("noFixture").style.display = "block";
      document.getElementById("fixtureInfo").style.display = "none";
    }
  }
}

function clearFixture() {
  if (matches.length === 0) return;
  const ok = confirm("Clear the entire fixture?");
  if (!ok) return;

  matches = [];
  document.getElementById("fixtureBody").innerHTML = "";
  document.getElementById("fixtureTable").style.display = "none";
  document.getElementById("noFixture").style.display = "block";
  document.getElementById("fixtureError").textContent = "";
  document.getElementById("fixtureInfo").style.display = "none";
}

// ======================================================
// MODULE 4 — POINTS TABLE ENGINE
// ======================================================

function loadResultsForm() {
  const tbody = document.getElementById("resultsBody");
  const noM   = document.getElementById("noMatches");
  const tbl   = document.getElementById("resultsTable");
  const ptbl  = document.getElementById("pointsTable");
  const errEl = document.getElementById("pointsError");

  tbody.innerHTML = "";
  errEl.textContent = "";
  if (ptbl) ptbl.style.display = "none";

  if (matches.length === 0) {
    tbl.style.display = "none";
    noM.style.display = "block";
    return;
  }

  tbl.style.display = "table";
  noM.style.display = "none";

  for (let i = 0; i < matches.length; i++) {
    const m = matches[i];

    let sport = "—";
    for (let j = 0; j < teams.length; j++) {
      if (teams[j].name === m.teamA) { sport = teams[j].sport; break; }
    }

    const tr = document.createElement("tr");

    const tdId     = document.createElement("td");
    const tdA      = document.createElement("td");
    const tdScoreA = document.createElement("td");
    const tdB      = document.createElement("td");
    const tdScoreB = document.createElement("td");
    const tdSport  = document.createElement("td");

    tdId.textContent    = m.id;
    tdA.textContent     = m.teamA;
    tdB.textContent     = m.teamB;
    tdSport.textContent = sport;

    const inA = document.createElement("input");
    inA.type = "number";
    inA.min = "0";
    inA.className = "score-input";
    inA.id = "scoreA-" + m.id;
    inA.placeholder = "0";
    tdScoreA.appendChild(inA);

    if (m.teamB === "BYE") {
      tdB.textContent = "BYE";
      const byeMsg = document.createElement("span");
      byeMsg.textContent = "— (auto-win)";
      byeMsg.style.color = "#888";
      byeMsg.style.fontSize = "0.8rem";
      tdScoreB.appendChild(byeMsg);
    } else {
      const inB = document.createElement("input");
      inB.type = "number";
      inB.min = "0";
      inB.className = "score-input";
      inB.id = "scoreB-" + m.id;
      inB.placeholder = "0";
      tdScoreB.appendChild(inB);
    }

    tr.appendChild(tdId);
    tr.appendChild(tdA);
    tr.appendChild(tdScoreA);
    tr.appendChild(tdB);
    tr.appendChild(tdScoreB);
    tr.appendChild(tdSport);

    tbody.appendChild(tr);
  }
}

function calculatePointsTable() {
  const errorEl = document.getElementById("pointsError");
  const pointsBody  = document.getElementById("pointsBody");
  const pointsTable = document.getElementById("pointsTable");
  const couponInfo  = document.getElementById("couponInfo");

  errorEl.textContent = "";
  if (couponInfo) couponInfo.style.display = "none";

  try {
    if (matches.length === 0) {
      throw new Error("No matches available. Generate a fixture first.");
    }

    const stats = {};

    for (let i = 0; i < matches.length; i++) {
      const m = matches[i];

      if (!stats[m.teamA]) {
        stats[m.teamA] = { played: 0, won: 0, drawn: 0, lost: 0, basePoints: 0, sport: "" };
      }
      if (m.teamB !== "BYE" && !stats[m.teamB]) {
        stats[m.teamB] = { played: 0, won: 0, drawn: 0, lost: 0, basePoints: 0, sport: "" };
      }

      for (let j = 0; j < teams.length; j++) {
        if (teams[j].name === m.teamA) stats[m.teamA].sport = teams[j].sport;
        if (teams[j].name === m.teamB) stats[m.teamB].sport = teams[j].sport;
      }
    }

    for (let i = 0; i < matches.length; i++) {
      const m = matches[i];

      if (m.teamB === "BYE") {
        stats[m.teamA].played++;
        stats[m.teamA].won++;
        stats[m.teamA].basePoints += 3;
        continue;
      }

      const sA = document.getElementById("scoreA-" + m.id).value.trim();
      const sB = document.getElementById("scoreB-" + m.id).value.trim();

      if (sA === "" || sB === "") {
        throw new Error("Please enter scores for all matches (Match #" + m.id + ").");
      }

      const scoreA = parseInt(sA);
      const scoreB = parseInt(sB);

      if (isNaN(scoreA) || isNaN(scoreB) || scoreA < 0 || scoreB < 0) {
        throw new Error("Scores must be non-negative numbers (Match #" + m.id + ").");
      }

      stats[m.teamA].played++;
      stats[m.teamB].played++;

      if (scoreA > scoreB) {
        stats[m.teamA].won++;
        stats[m.teamA].basePoints += 3;
        stats[m.teamB].lost++;
      } else if (scoreB > scoreA) {
        stats[m.teamB].won++;
        stats[m.teamB].basePoints += 3;
        stats[m.teamA].lost++;
      } else {
        stats[m.teamA].drawn++;
        stats[m.teamB].drawn++;
        stats[m.teamA].basePoints += 1;
        stats[m.teamB].basePoints += 1;
      }
    }

    const teamList = [];
    for (const name in stats) {
      const s = stats[name];

      let bonus = 0;
      if (s.basePoints >= 12)      bonus = 5;
      else if (s.basePoints >= 9)  bonus = 3;
      else if (s.basePoints >= 6)  bonus = 2;
      else if (s.basePoints >= 3)  bonus = 1;
      else                         bonus = 0;

      let sportBonus = 0;
      switch (s.sport) {
        case "Cricket":    sportBonus = 2;   break;
        case "Football":   sportBonus = 1;   break;
        case "Badminton":  sportBonus = 0.5; break;
        case "Basketball": sportBonus = 1.5; break;
        case "Tennis":     sportBonus = 0.5; break;
        default:           sportBonus = 0;
      }

      const total = s.basePoints + bonus + sportBonus;

      teamList.push({
        name: name,
        played: s.played,
        won: s.won,
        drawn: s.drawn,
        lost: s.lost,
        basePoints: s.basePoints,
        bonus: bonus + sportBonus,
        total: total,
        sport: s.sport
      });
    }

    const code = prompt("Enter bonus code (or leave blank to skip):", "");

    if (code && code.trim().toUpperCase() === "BONUS5") {
      for (let i = 0; i < teamList.length; i++) {
        teamList[i].total += 5;
        teamList[i].bonus += 5;
      }
      couponInfo.textContent = "🎁 Coupon BONUS5 applied — +5 points to every team!";
      couponInfo.style.display = "block";
    } else if (code && code.trim() !== "") {
      couponInfo.textContent = "⚠️ Invalid coupon code — no bonus applied.";
      couponInfo.style.display = "block";
    } else {
      couponInfo.style.display = "none";
    }

    teamList.sort(function (a, b) {
      if (b.total !== a.total) return b.total - a.total;
      return b.won - a.won;
    });

    pointsBody.innerHTML = "";

    for (let i = 0; i < teamList.length; i++) {
      const t = teamList[i];
      const tr = document.createElement("tr");
      if (i === 0) tr.className = "rank-1";
      else if (i === 1) tr.className = "rank-2";

      const tdRank = document.createElement("td");
      const tdName = document.createElement("td");
      const tdP    = document.createElement("td");
      const tdW    = document.createElement("td");
      const tdD    = document.createElement("td");
      const tdL    = document.createElement("td");
      const tdBase = document.createElement("td");
      const tdBon  = document.createElement("td");
      const tdTot  = document.createElement("td");
      const tdStat = document.createElement("td");

      tdRank.textContent = i + 1;
      tdName.textContent = t.name;
      tdP.textContent    = t.played;
      tdW.textContent    = t.won;
      tdD.textContent    = t.drawn;
      tdL.textContent    = t.lost;

      tdBase.textContent = t.basePoints.toFixed(2);
      tdBon.textContent  = t.bonus.toFixed(2);
      tdTot.textContent  = t.total.toFixed(2);

      const qualified = t.total >= 6;
      const span = document.createElement("span");
      span.className = qualified ? "badge-qualified" : "badge-eliminated";
      span.textContent = qualified ? "Qualified" : "Eliminated";
      tdStat.appendChild(span);

      tr.appendChild(tdRank);
      tr.appendChild(tdName);
      tr.appendChild(tdP);
      tr.appendChild(tdW);
      tr.appendChild(tdD);
      tr.appendChild(tdL);
      tr.appendChild(tdBase);
      tr.appendChild(tdBon);
      tr.appendChild(tdTot);
      tr.appendChild(tdStat);

      pointsBody.appendChild(tr);
    }

    pointsTable.style.display = "table";

    // ---------- Save results to MySQL ----------
    fetch("save_results.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ results: teamList })
    })
    .then(r => r.json())
    .then(d => console.log("Results saved to DB:", d))
    .catch(e => console.log("ℹ️ XAMPP not running — results saved locally only"));

  } catch (err) {
    errorEl.textContent = "❌ " + err.message;
    pointsTable.style.display = "none";
    console.warn("Points error caught:", err.message);
  }
}

document.addEventListener("click", function (e) {
  if (e.target.classList &&
      e.target.classList.contains("tab-btn") &&
      e.target.dataset.tab === "tab-points") {
    loadResultsForm();
  }
});

// ======================================================
// MODULE 5 — INVOICE / PRINTABLE REPORT
// ======================================================

function refreshInvoiceSummary() {
  const today = new Date();
  document.getElementById("invTeams").textContent = teams.length;
  document.getElementById("invMatches").textContent = matches.length;
  document.getElementById("invDate").textContent = today.toLocaleDateString("en-GB");
  document.getElementById("invoiceError").textContent = "";
  document.getElementById("invoiceSuccess").style.display = "none";
}

function generateInvoice() {
  const errorEl = document.getElementById("invoiceError");
  const successEl = document.getElementById("invoiceSuccess");
  errorEl.textContent = "";
  successEl.style.display = "none";

  try {
    if (teams.length === 0) {
      throw new Error("No teams registered. Register at least one team first.");
    }
    if (matches.length === 0) {
      throw new Error("No fixture generated. Generate a fixture first (Module 3).");
    }

    const randomPart = Math.floor(Math.random() * 900000) + 100000;
    const invoiceNo = "INV-" + new Date().getFullYear() + "-" + randomPart;

    const today = new Date();
    const todayStr = today.toLocaleDateString("en-GB", {
      day: "2-digit", month: "short", year: "numeric"
    });

    let latestStr = matches[0].date;
    for (let i = 0; i < matches.length; i++) {
      if (matches[i].date && matches[i].date !== "—" && matches[i].date > latestStr) {
        latestStr = matches[i].date;
      }
    }
    let endDate;
    if (latestStr && latestStr !== "—") {
      endDate = new Date(latestStr);
      endDate.setDate(endDate.getDate() + 1);
    } else {
      endDate = new Date(today);
      endDate.setDate(endDate.getDate() + 1);
    }
    const endDateStr = endDate.toLocaleDateString("en-GB", {
      day: "2-digit", month: "short", year: "numeric"
    });

    let fixtureRows = "";
    for (let i = 0; i < matches.length; i++) {
      const m = matches[i];
      fixtureRows +=
        "<tr>" +
          "<td>" + m.id + "</td>" +
          "<td>" + m.teamA + "</td>" +
          "<td>" + m.teamB + "</td>" +
          "<td>" + m.venue + "</td>" +
          "<td>" + m.date + "</td>" +
        "</tr>";
    }

    const stats = {};
    for (let i = 0; i < matches.length; i++) {
      const m = matches[i];
      if (!stats[m.teamA]) stats[m.teamA] = { played: 0, won: 0, drawn: 0, lost: 0, basePoints: 0, sport: "" };
      if (m.teamB !== "BYE" && !stats[m.teamB]) stats[m.teamB] = { played: 0, won: 0, drawn: 0, lost: 0, basePoints: 0, sport: "" };
      for (let j = 0; j < teams.length; j++) {
        if (teams[j].name === m.teamA) stats[m.teamA].sport = teams[j].sport;
        if (teams[j].name === m.teamB) stats[m.teamB].sport = teams[j].sport;
      }
    }

    for (let i = 0; i < matches.length; i++) {
      const m = matches[i];
      if (m.teamB === "BYE") {
        stats[m.teamA].played++;
        stats[m.teamA].won++;
        stats[m.teamA].basePoints += 3;
        continue;
      }
      const sA = document.getElementById("scoreA-" + m.id);
      const sB = document.getElementById("scoreB-" + m.id);
      if (!sA || !sB) continue;

      const scoreA = parseInt(sA.value);
      const scoreB = parseInt(sB.value);
      if (isNaN(scoreA) || isNaN(scoreB)) continue;

      stats[m.teamA].played++;
      stats[m.teamB].played++;

      if (scoreA > scoreB) {
        stats[m.teamA].won++; stats[m.teamA].basePoints += 3; stats[m.teamB].lost++;
      } else if (scoreB > scoreA) {
        stats[m.teamB].won++; stats[m.teamB].basePoints += 3; stats[m.teamA].lost++;
      } else {
        stats[m.teamA].drawn++; stats[m.teamB].drawn++;
        stats[m.teamA].basePoints += 1; stats[m.teamB].basePoints += 1;
      }
    }

    const teamList = [];
    for (const name in stats) {
      const s = stats[name];
      let bonus = 0;
      if (s.basePoints >= 12) bonus = 5;
      else if (s.basePoints >= 9) bonus = 3;
      else if (s.basePoints >= 6) bonus = 2;
      else if (s.basePoints >= 3) bonus = 1;

      let sportBonus = 0;
      switch (s.sport) {
        case "Cricket":    sportBonus = 2;   break;
        case "Football":   sportBonus = 1;   break;
        case "Badminton":  sportBonus = 0.5; break;
        case "Basketball": sportBonus = 1.5; break;
        case "Tennis":     sportBonus = 0.5; break;
      }
      const total = s.basePoints + bonus + sportBonus;
      teamList.push({
        name: name, played: s.played, won: s.won, drawn: s.drawn,
        lost: s.lost, basePoints: s.basePoints,
        bonus: bonus + sportBonus, total: total
      });
    }

    teamList.sort(function (a, b) {
      if (b.total !== a.total) return b.total - a.total;
      return b.won - a.won;
    });

    let pointsRows = "";
    for (let i = 0; i < teamList.length; i++) {
      const t = teamList[i];
      const qual = t.total >= 6 ? "Qualified" : "Eliminated";
      const qualClass = t.total >= 6 ? "q" : "e";
      pointsRows +=
        "<tr>" +
          "<td>" + (i + 1) + "</td>" +
          "<td>" + t.name + "</td>" +
          "<td>" + t.played + "</td>" +
          "<td>" + t.won + "</td>" +
          "<td>" + t.drawn + "</td>" +
          "<td>" + t.lost + "</td>" +
          "<td>" + t.basePoints.toFixed(2) + "</td>" +
          "<td>" + t.bonus.toFixed(2) + "</td>" +
          "<td><b>" + t.total.toFixed(2) + "</b></td>" +
          "<td class='" + qualClass + "'>" + qual + "</td>" +
        "</tr>";
    }

    const invoiceHTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Tournament Invoice - ${invoiceNo}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box;
        font-family: "Segoe UI", Tahoma, sans-serif; }
    body { padding: 30px; color: #222; background: #f5f7fb; }
    .sheet { max-width: 900px; margin: 0 auto; background: #fff;
             padding: 30px 40px; border-radius: 10px;
             box-shadow: 0 4px 20px rgba(0,0,0,0.08); }

    .head { display: flex; justify-content: space-between;
            align-items: flex-start;
            border-bottom: 3px solid #1e3c72; padding-bottom: 16px;
            margin-bottom: 20px; }
    .head h1 { color: #1e3c72; font-size: 1.5rem; }
    .head .sub { color: #666; font-size: 0.85rem; margin-top: 4px; }
    .meta { text-align: right; font-size: 0.85rem; color: #444; }
    .meta b { color: #1e3c72; }

    h2 { color: #1e3c72; font-size: 1.05rem; margin: 22px 0 10px; }

    table { width: 100%; border-collapse: collapse; margin-bottom: 8px; }
    th, td { padding: 9px 10px; font-size: 0.85rem;
             border-bottom: 1px solid #e5e9f0; text-align: left; }
    th { background: #1e3c72; color: #fff; font-weight: 600; }
    tr:nth-child(even) td { background: #f7f9fc; }

    .q { color: #2e7d32; font-weight: 700; }
    .e { color: #c62828; font-weight: 700; }

    .footer { margin-top: 30px; padding-top: 14px;
              border-top: 1px dashed #c7d2e0;
              font-size: 0.8rem; color: #666;
              display: flex; justify-content: space-between; }

    .badge { display: inline-block; background: #e8f0fe; color: #1e3c72;
             padding: 3px 10px; border-radius: 10px;
             font-size: 0.75rem; font-weight: 600; margin-left: 6px; }

    @media print {
      body { background: #fff; padding: 0; }
      .sheet { box-shadow: none; border-radius: 0; padding: 20px; }
      .no-print { display: none; }
    }

    .print-bar { text-align: right; margin-bottom: 16px; }
    .print-bar button { background: #1e3c72; color: #fff; border: none;
                        padding: 10px 22px; border-radius: 6px;
                        cursor: pointer; font-weight: 600; }
  </style>
</head>
<body>
  <div class="sheet">

    <div class="print-bar no-print">
      <button onclick="window.print()">🖨️ Print / Save as PDF</button>
    </div>

    <div class="head">
      <div>
        <h1>🏆 Sports Tournament Invoice</h1>
        <p class="sub">Sports Tournament Fixture Generator</p>
      </div>
      <div class="meta">
        <p><b>Invoice No:</b> ${invoiceNo}</p>
        <p><b>Issued On:</b> ${todayStr}</p>
        <p><b>Tournament Ends:</b> ${endDateStr}</p>
      </div>
    </div>

    <h2>Tournament Summary</h2>
    <p style="font-size:0.9rem;color:#444;">
      Total Teams: <b>${teams.length}</b>
      <span class="badge">${matches.length} Matches</span>
    </p>

    <h2>Fixture</h2>
    <table>
      <thead>
        <tr>
          <th>Match #</th><th>Team A</th><th>Team B</th>
          <th>Venue</th><th>Date</th>
        </tr>
      </thead>
      <tbody>${fixtureRows}</tbody>
    </table>

    <h2>Final Points Table</h2>
    <table>
      <thead>
        <tr>
          <th>Rank</th><th>Team</th><th>P</th><th>W</th><th>D</th><th>L</th>
          <th>Base</th><th>Bonus</th><th>Total</th><th>Status</th>
        </tr>
      </thead>
      <tbody>${pointsRows}</tbody>
    </table>

    <div class="footer">
      <span>Generated on ${todayStr} at ${today.toLocaleTimeString("en-GB")}</span>
      <span>Authorised Signature: ______________</span>
    </div>

  </div>
</body>
</html>
    `;

    const invoiceWindow = window.open("", "_blank", "width=1000,height=800");
    if (!invoiceWindow) {
      throw new Error("Popup blocked. Please allow popups for this site.");
    }
    invoiceWindow.document.open();
    invoiceWindow.document.write(invoiceHTML);
    invoiceWindow.document.close();

    successEl.textContent = "✅ Invoice " + invoiceNo + " opened in a new window.";
    successEl.style.display = "block";

    refreshInvoiceSummary();

  } catch (err) {
    errorEl.textContent = "❌ " + err.message;
    console.warn("Invoice error caught:", err.message);
  }
}

document.addEventListener("click", function (e) {
  if (e.target.classList &&
      e.target.classList.contains("tab-btn") &&
      e.target.dataset.tab === "tab-invoice") {
    refreshInvoiceSummary();
  }
});