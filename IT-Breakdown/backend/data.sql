CREATE DATABASE Breakdown_db;
USE Breakdown_db;

CREATE TABLE user_master(
    User_id INT AUTO_INCREMENT PRIMARY KEY,
    User_name VARCHAR(100),
    User_pwd VARCHAR(100),
    User_dept VARCHAR(60),
    User_email VARCHAR(100),
    User_rights VARCHAR(10)
);

CREATE TABLE Department_master(
    Dept_id INT PRIMARY KEY,
    Dept_name VARCHAR(60),
    Dept_Code VARCHAR(40),
    Dept_created DATE,
    Dept_modified DATE
);

CREATE TABLE OS_master(
    OS_id INT PRIMARY KEY,
    OS_type VARCHAR(100),
    OS_flavour VARCHAR(100),
    OS_version VARCHAR(100)
);

CREATE TABLE Category_master(
    Cat_id INT AUTO_INCREMENT PRIMARY KEY,
    Cat_dept VARCHAR(20),
    Cat_dept_code VARCHAR(20),
    Cat_code VARCHAR(20),
    Cat_name VARCHAR(80)
);

CREATE TABLE Asset_master(
    Asset_id INT AUTO_INCREMENT PRIMARY KEY,
    Asset_dept VARCHAR(50),
    Asset_Category VARCHAR(50),
    Ping VARCHAR(20),
    Brand VARCHAR(100),
    Model VARCHAR(100),
    Purchased_Date DATE,
    Price DECIMAL(10,2),
    Operating_system VARCHAR(40),
    OS_flavour VARCHAR(40),
    IP_Address VARCHAR(50),
    CPU VARCHAR(50),
    Memory VARCHAR(50),
    HardDisk VARCHAR(50),
    Asset_associated DATE,
    Asset_User VARCHAR(50)
);


CREATE TABLE Complaint_Login (
    Comp_id INT AUTO_INCREMENT PRIMARY KEY,
    Comp_Dept VARCHAR(50),
    Comp_category VARCHAR(50),
    Comp_description TEXT,
    Comp_status VARCHAR(20),
    Comp_date DATE
);
