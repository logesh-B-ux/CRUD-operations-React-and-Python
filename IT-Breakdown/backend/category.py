from flask import Flask,Blueprint,request,jsonify
from flask_cors import CORS
from config import get_connection

category_bp=Blueprint('category',__name__)

@category_bp.route('/getcategory',methods=['GET'])
def get_category():
    conn=get_connection()
    cursor=conn.cursor()

    cursor.execute("SELECT*FROM Category_master")

    r=cursor.fetchall()
    result=[]
    for row in r:
        result.append({
            "Cat_id":row[0],
            "Cat_dept":row[1],
            "Cat_dept_code":row[2],
            "Cat_code":row[3],
            "Cat_name":row[4]
        })
    cursor.close()
    conn.commit()
    conn.close()

    return jsonify(result)

@category_bp.route('/addcategory',methods=['POST'])
def add_category():
    data=request.json
    conn=get_connection()
    cursor=conn.cursor()

    Cat_dept=data['cat_dept']
    Cat_dept_code=data['cat_dept_code']
    Cat_code=data['cat_code']
    Cat_name=data['cat_name']

    cursor.execute("INSERT INTO Category_master(Cat_dept,Cat_dept_code,Cat_code,Cat_name)VALUES(%s,%s,%s,%s)",
                    (Cat_dept,Cat_dept_code,Cat_code,Cat_name))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message":"Added"})

@category_bp.route('/updatecat/<int:id>',methods=['PUT'])
def update_cat(id):
    data=request.json
    conn=get_connection()
    cursor=conn.cursor()

    Cat_dept=data['cat_dept']
    Cat_dept_code=data['cat_dept_code']
    Cat_code=data['cat_code']
    Cat_name=data['cat_name']

    cursor.execute("UPDATE Category_master SET Cat_dept=%s,Cat_dept_code=%s,Cat_code=%s,Cat_name=%s WHERE Cat_id=%s",
                    (Cat_dept,Cat_dept_code,Cat_code,Cat_name,id))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message":"Updated"})

@category_bp.route('/deletecat/<int:id>',methods=['DELETE'])
def delete_cat(id):
    conn=get_connection()
    cursor=conn.cursor()

    cursor.execute("DELETE FROM Category_master WHERE Cat_id=%s",(id,))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message":"Deleted"})