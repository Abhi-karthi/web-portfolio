from flask import Flask, render_template, request, redirect, flash
from pymongo import MongoClient
from bson.objectid import ObjectId
from datetime import datetime
from flask_moment import Moment
import os
from dotenv import load_dotenv
app_path = os.path.join(os.path.dirname(__file__), '.')
dotenv_path = os.path.join(app_path, '.env')
load_dotenv(dotenv_path)

app = Flask(__name__)
moment = Moment(app)
app.secret_key = os.environ.get("SECRET_KEY")

@app.route('/', methods=["POST", "GET"])
def index():
    return render_template("index.html")

if __name__ == "__main__":
    app.run(debug=True)
