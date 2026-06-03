from flask import Flask,Blueprint,request,jsonify
from flask_cors import CORS
from config import get_connection

department_bp=Blueprint('departments',__name__)

@department_bp.route('/department',methods=['GET'])
def get_dept():
    conn=get_connection()
    cursor=conn.cursor()

    cursor.execute("SELECT*FROM Department_master")
    r=cursor.fetchall()

    result=[]
    for row in r:
        result.append({
            "Dept_id":row[0],
            "Dept_name":row[1],
            "Dept_code":row[2],
            "Dept_created":row[3],
            "Dept_modified":row[4]
        })

    conn.commit()
    cursor.close()
    conn.close()
    
    return jsonify(result)


@department_bp.route('/adddept',methods=['POST'])
def add_dept():
    data=request.json
    conn=get_connection()
    cursor=conn.cursor()

    Dept_id=data['dept_id']
    Dept_name=data['dept_name']
    Dept_code=data['dept_code']
    Dept_created=data['dept_created']
    Dept_modified=data['dept_modified']

    cursor.execute("INSERT INTO Department_master(Dept_id,Dept_name,Dept_code,Dept_created,Dept_modified) VALUES(%s,%s,%s,%s,%s)",
                   (Dept_id,Dept_name,Dept_code,Dept_created,Dept_modified))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message":"Added successfully"})


@department_bp.route('/updatedept/<int:id>',methods=['PUT'])
def update_dept(id):
    data=request.json
    conn=get_connection()
    cursor=conn.cursor()

    Dept_id=data['dept_id']
    Dept_name=data['dept_name']
    Dept_code=data['dept_code']
    Dept_created=data['dept_created']
    Dept_modified=data['dept_modified']

    cursor.execute("UPDATE Department_master SET  Dept_id=%s, Dept_name=%s, Dept_code=%s, Dept_created=%s, Dept_modified=%s WHERE  Dept_id=%s",
                   (Dept_id,Dept_name,Dept_code,Dept_created,Dept_modified,id))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message":"Updated"})


@department_bp.route('/deletedept/<int:id>',methods=['DELETE'])
def delete_dept(id):
    conn=get_connection()
    cursor=conn.cursor()

    cursor.execute("DELETE FROM Department_master WHERE Dept_id=%s",(id,))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message":"Deleted"})
