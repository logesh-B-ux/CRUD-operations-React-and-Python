import mysql.connector

def get_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="loki007$$",
        database="Breakdown_db"
    )