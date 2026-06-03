from flask import Flask,jsonify,request
from flask_cors import CORS
from config import get_connection
from departments import department_bp
from OSmaster import osmaster_bp
from category import category_bp
from asset import asset_bp

app=Flask(__name__)
CORS(app,resources={r"/*":{"origins":"*"}})

app.register_blueprint(department_bp)
app.register_blueprint(osmaster_bp)
app.register_blueprint(category_bp)
app.register_blueprint(asset_bp)

@app.route('/users',methods=['POST'])
def add_user():
    data=request.json
    conn=get_connection()
    cursor=conn.cursor()

    User_name=data['username']
    User_pwd =data['password']
    User_dept = data['dept']
    User_email =data['email']
    User_rights = data['rights']

    cursor.execute(""" INSERT INTO user_master( User_name, User_pwd, User_dept, User_email, User_rights)
                       VALUES(%s,%s,%s,%s,%s) """, (User_name, User_pwd, User_dept, User_email, User_rights))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message":"User Added"})


@app.route('/users',methods=['GET'])
def get_user():
    conn=get_connection()
    cursor=conn.cursor()

    cursor.execute("SELECT*FROM user_master")
    r=cursor.fetchall()

    result=[]
    for row in r:
        result.append({
            "User_id":row[0],
            "User_name":row[1],
            "User_pwd":row[2],
            "User_dept":row[3],
            "User_email":row[4],
            "User_rights":row[5],

        })

    cursor.close()
    conn.close()

    return jsonify(result)

@app.route('/update/<int:id>',methods=['PUT'])
def update_user(id):
    data=request.json
    conn=get_connection()
    cursor=conn.cursor()

    User_name=data['username']
    User_pwd =data['password']
    User_dept = data['dept']
    User_email =data['email']
    User_rights = data['rights']

    cursor.execute("UPDATE user_master SET User_name=%s,User_pwd=%s,User_dept=%s,User_email=%s,User_rights=%s WHERE User_id=%s",
                    (User_name,User_pwd,User_dept,User_email,User_rights,id))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message":"Udated"})


@app.route('/delete/<int:id>',methods=['DELETE'])
def delete_user(id):
    conn=get_connection()
    cursor=conn.cursor()

    cursor.execute("DELETE FROM user_master WHERE User_id=%s ",(id,))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message":"Deleted"})


if __name__=="__main__":
    app.run(debug=True)

