from flask import Flask, render_template, request, redirect, url_for
import os

app = Flask(__name__)
app.secret_key = os.environ.get("SECRET_KEY", "dev-key")

@app.route('/')
def index():
    return render_template("index.html")

@app.route('/projects')
def projects():
    return render_template("projects.html")

@app.route('/competitions')
def competitions():
    return render_template("competitions.html")

@app.route('/skills')
def skills():
    return render_template("skills.html")

@app.route('/awards')
def awards():
    return render_template("awards.html")

# Accept both GET and POST to prevent "Method Not Allowed" errors
@app.route('/navigate', methods=["GET", "POST"])
def navigate():
    if request.method == "POST":
        selection = request.form.get("nav_item")
        if selection == "projects":
            return redirect(url_for('projects'))
        elif selection == "competitions":
            return redirect(url_for('competitions'))
        elif selection == "skills":
            return redirect(url_for('skills'))
        elif selection == "awards":
            return redirect(url_for('awards'))
        else:
            return redirect(url_for('index'))
    
    # If someone tries to GET this URL directly, just go home
    return redirect(url_for('index'))

if __name__ == "__main__":
    app.run(debug=True, port=5002)
