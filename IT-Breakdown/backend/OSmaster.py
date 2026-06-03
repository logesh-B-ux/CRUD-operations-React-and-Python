from flask import Flask,Blueprint,jsonify,request
from flask_cors import CORS
from config import get_connection

osmaster_bp=Blueprint('OSmaster',__name__)

@osmaster_bp.route('/getos',methods=['GET'])
def get_os():
    conn=get_connection()
    cursor=conn.cursor()

    cursor.execute("SELECT * FROM  OS_master")
    r=cursor.fetchall()

    result=[]
    for row in r:
        result.append({
            "OS_id":row[0],
            "OS_type":row[1],
            "OS_flavour":row[2],
            "OS_version":row[3]
        })

    conn.commit()
    cursor.close()
    conn.close()
    return jsonify(result)

@osmaster_bp.route('/addos',methods=['POST'])
def add_os():
    data=request.json
    print(data)
    conn=get_connection()
    cursor=conn.cursor()

    OS_id=data['os_id']
    OS_type=data['os_type']
    OS_flavour=data['os_flavour']
    OS_version=data['os_version']

    cursor.execute("INSERT INTO OS_master(OS_id,OS_type,OS_flavour,OS_version)VALUES(%s,%s,%s,%s)",
                   (OS_id,OS_type,OS_flavour,OS_version))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message":"Added"})


@osmaster_bp.route('/updateos/<int:id>',methods=['PUT'])
def update_os(id):
    data=request.json
    print(data)
    conn=get_connection()
    cursor=conn.cursor()
    OS_id=data['os_id']
    OS_type=data['os_type']
    OS_flavour=data['os_flavour']
    OS_version=data['os_version']

    cursor.execute("UPDATE OS_master SET OS_id=%s,OS_type=%s,OS_flavour=%s,OS_version=%s WHERE OS_id=%s",
                   (OS_id,OS_type,OS_flavour,OS_version,id))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message":"Updated"})


@osmaster_bp.route('/deleteos/<int:id>',methods=['DELETE'])
def delete_os(id):
    conn=get_connection()
    cursor=conn.cursor()

    cursor.execute("DELETE FROM OS_master WHERE OS_id=%s",(id,))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message":"Deleted"})

