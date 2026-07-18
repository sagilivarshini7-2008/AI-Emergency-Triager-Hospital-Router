-- Create Database

CREATE DATABASE emergency_triage;

USE emergency_triage;


-- Patient Details Table

CREATE TABLE patients (

    patient_id INT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(50),

    age INT,

    gender VARCHAR(10),

    phone VARCHAR(15),

    blood_group VARCHAR(5),

    symptoms VARCHAR(255),

    medical_history VARCHAR(255),

    emergency_level VARCHAR(20)

);



-- Hospital Details Table

CREATE TABLE hospitals (

    hospital_id INT AUTO_INCREMENT PRIMARY KEY,

    hospital_name VARCHAR(100),

    location VARCHAR(100),

    distance INT,

    emergency_available VARCHAR(10)

);



-- Insert Sample Hospitals

INSERT INTO hospitals
(hospital_name, location, distance, emergency_available)

VALUES

("Apollo Emergency Hospital", "Hyderabad", 3, "Yes"),

("City Care Hospital", "Hyderabad", 5, "Yes"),

("Global Health Hospital", "Hyderabad", 7, "Yes");



-- Insert Sample Patient

INSERT INTO patients
(name, age, gender, phone, blood_group, symptoms, medical_history, emergency_level)

VALUES

("Rahul", 45, "Male", "9876543210", "O+",
"Chest pain and breathing problem",
"Heart disease",
"Critical");



-- View Patient Details

SELECT * FROM patients;


-- Find Nearest Emergency Hospital

SELECT hospital_name, distance

FROM hospitals

WHERE emergency_available="Yes"

ORDER BY distance

LIMIT 1;