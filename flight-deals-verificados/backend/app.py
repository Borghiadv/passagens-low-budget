# -*- coding: utf-8 -*-
from flask import Flask, jsonify, render_template
import os, json

APP_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(APP_DIR, 'sample_offers.json')

app = Flask(__name__, template_folder=os.path.join(APP_DIR, '..', 'frontend', 'templates'), static_folder=os.path.join(APP_DIR, '..', 'frontend', 'static'))

@app.route('/api/ofertas')
def api_ofertas():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r', encoding='utf-8') as f:
            ofertas = json.load(f)
    else:
        ofertas = []
    ofertas = [o for o in ofertas if o.get('ativo', False)]
    return jsonify({"status": "ok", "count": len(ofertas), "ofertas": ofertas})

@app.route('/')
def home():
    return render_template('index.html')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8080)
