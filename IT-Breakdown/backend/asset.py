from flask import Flask,request,jsonify,Blueprint
from flask_cors import CORS
from config import get_connection

asset_bp=Blueprint('asset',__name__)

@asset_bp.route('/getasset',methods=['GET'])
def get_asset():
    conn=get_connection()
    cursor=conn.cursor()
    cursor.execute("SELECT*FROM Asset_master")
    r=cursor.fetchall()
    result=[]
    for row in r:
       result.append({
            "Asset_id": row[0],
            "Asset_dept": row[1],
            "Asset_category": row[2],
            "Ping": row[3],
            "Brand": row[4],
            "Model": row[5],
            "Purchased_Date": row[6],
            "Price": row[7],
            "Operating_system": row[8],
            "OS_flavour": row[9],
            "IP_Address": row[10],
            "CPU": row[11],
            "Memory": row[12],
            "HardDisk": row[13],
            "Asset_associated": row[14],
            "Asset_user": row[15]
        })
    conn.commit()
    conn.close()
    cursor.close()

    return jsonify(result)


@asset_bp.route('/addasset',methods=['POST'])
def add_asset():
    data=request.json
    conn=get_connection()
    cursor=conn.cursor()

    Asset_dept=data['asset_dept']
    Asset_category=data['asset_cat']
    Brand=data['brand']
    Model=data['model']
    IP_Address=data['ip']
    CPU=data['cpu']
    Memory=data['memory']
    HardDisk=data['harddisk']
    Asset_User=data['asset_user']

    cursor.execute("INSERT INTO Asset_master(Asset_dept,Asset_category,Brand,Model,IP_Address,CPU,Memory,HardDisk,Asset_User)VALUES(%s,%s,%s,%s,%s,%s,%s,%s,%s)",
                   (Asset_dept,Asset_category,Brand,Model,IP_Address,CPU,Memory,HardDisk,Asset_User))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message":"Added"})