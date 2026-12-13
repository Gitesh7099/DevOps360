from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return jsonify({
        "project": "DevOps360",
        "message": "Welcome to DevOps360!",
        "status": "Running",
        "version": "1.1.0"
    })

@app.route("/health")
def health():
    return jsonify({
        "status": "healthy"
    })


from flask import render_template

@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
