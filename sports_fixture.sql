-- =====================================================
-- Sports Tournament Fixture Generator
-- Database Setup Script
-- Author: 2024239027
-- Course: XT3552 - Web Technology
-- =====================================================

-- ---------- 1. CREATE DATABASE ----------
DROP DATABASE IF EXISTS sports_fixture;
CREATE DATABASE sports_fixture
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_general_ci;

USE sports_fixture;

-- =====================================================
-- TABLE 1: teams
-- Stores registered team + captain details
-- =====================================================
CREATE TABLE teams (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    team_name     VARCHAR(100)  NOT NULL,
    captain_name  VARCHAR(100)  NOT NULL,
    sport         VARCHAR(50)   NOT NULL,
    city          VARCHAR(100)  NOT NULL,
    strength      INT           NOT NULL,
    email         VARCHAR(100)  NOT NULL,
    phone         VARCHAR(15)   NOT NULL,
    pin_code      VARCHAR(6)    NOT NULL,
    dob           DATE          NOT NULL,
    registered_at TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- TABLE 2: matches
-- Stores generated fixtures
-- =====================================================
CREATE TABLE matches (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    match_no    INT           NOT NULL,
    team_a      VARCHAR(100)  NOT NULL,
    team_b      VARCHAR(100)  NOT NULL,
    venue       VARCHAR(100)  NOT NULL,
    match_date  DATE,
    score_a     INT           DEFAULT NULL,
    score_b     INT           DEFAULT NULL,
    created_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- TABLE 3: results (optional — for points table history)
-- =====================================================
CREATE TABLE results (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    team_name     VARCHAR(100)  NOT NULL,
    played        INT           DEFAULT 0,
    won           INT           DEFAULT 0,
    drawn         INT           DEFAULT 0,
    lost          INT           DEFAULT 0,
    base_points   DECIMAL(6,2)  DEFAULT 0.00,
    bonus_points  DECIMAL(6,2)  DEFAULT 0.00,
    total_points  DECIMAL(6,2)  DEFAULT 0.00,
    updated_at    TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
                                       ON UPDATE CURRENT_TIMESTAMP
);

-- =====================================================
-- SAMPLE DATA: 10 Teams
-- Same teams used in the JavaScript catalogue
-- =====================================================
INSERT INTO teams
    (team_name, captain_name, sport, city, strength, email, phone, pin_code, dob)
VALUES
    ('Chennai Kings',      'Ravi Kumar',     'Cricket',    'Chennai',   11, 'ravi@kings.com',    '9876543210', '600001', '2000-05-14'),
    ('Mumbai Titans',      'Arjun Mehta',    'Cricket',    'Mumbai',    11, 'arjun@titans.com',  '9823456781', '400001', '1998-08-22'),
    ('Delhi Dynamos',      'Rohit Sharma',   'Football',   'Delhi',     11, 'rohit@dynamos.com', '9811223344', '110001', '1999-01-10'),
    ('Bangalore Blasters', 'Kiran Rao',      'Football',   'Bangalore', 11, 'kiran@blast.com',   '9845567788', '560001', '1997-11-30'),
    ('Kolkata Warriors',   'Sourav Das',     'Badminton',  'Kolkata',    2, 'sourav@war.com',    '9830011223', '700001', '2001-03-18'),
    ('Pune Panthers',      'Nikhil Joshi',   'Badminton',  'Pune',       2, 'nikhil@pan.com',    '9822003344', '411001', '2000-07-07'),
    ('Hyderabad Hawks',    'Imran Khan',     'Basketball', 'Hyderabad',  5, 'imran@hawks.com',   '9848011223', '500001', '1999-09-25'),
    ('Jaipur Jaguars',     'Vikram Singh',   'Tennis',     'Jaipur',     1, 'vikram@jag.com',    '9829004455', '302001', '2002-12-05'),
    ('Kochi Chargers',     'Anand Menon',    'Cricket',    'Kochi',     11, 'anand@chg.com',     '9847011223', '682001', '1996-04-17'),
    ('Goa Gladiators',     'Ryan Fernandes', 'Football',   'Goa',       11, 'ryan@gla.com',      '9823009988', '403001', '2000-10-02');

-- =====================================================
-- SAMPLE DATA: 6 Matches (Round Robin for first 4 teams)
-- =====================================================
INSERT INTO matches
    (match_no, team_a, team_b, venue, match_date, score_a, score_b)
VALUES
    (1, 'Chennai Kings',      'Mumbai Titans',      'Chennai',   '2026-10-07', 10, 5),
    (2, 'Chennai Kings',      'Delhi Dynamos',      'Chennai',   '2026-10-08', 20, 3),
    (3, 'Chennai Kings',      'Bangalore Blasters', 'Chennai',   '2026-10-09', 15, 8),
    (4, 'Mumbai Titans',      'Delhi Dynamos',      'Mumbai',    '2026-10-10', 2,  9),
    (5, 'Mumbai Titans',      'Bangalore Blasters', 'Mumbai',    '2026-10-11', 5,  7),
    (6, 'Delhi Dynamos',      'Bangalore Blasters', 'Delhi',     '2026-10-12', 10, 10);

-- =====================================================
-- SAMPLE DATA: 4 Team Results (Points Table snapshot)
-- =====================================================
INSERT INTO results
    (team_name, played, won, drawn, lost, base_points, bonus_points, total_points)
VALUES
    ('Chennai Kings',      3, 3, 0, 0, 9.00, 5.00, 14.00),
    ('Delhi Dynamos',      3, 1, 1, 1, 4.00, 2.00,  6.00),
    ('Bangalore Blasters', 3, 1, 1, 1, 4.00, 2.00,  6.00),
    ('Mumbai Titans',      3, 0, 0, 3, 0.00, 2.00,  2.00);

-- =====================================================
-- USEFUL QUERIES (for reference, not executed)
-- =====================================================
-- SELECT * FROM teams;
-- SELECT * FROM matches ORDER BY match_no;
-- SELECT * FROM results ORDER BY total_points DESC;