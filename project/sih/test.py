from flask import Flask, render_template, request, url_for
import os
from werkzeug.utils import secure_filename

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'static/uploads/'
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

@app.route('/')
def home():
    return render_template('home.html')

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/team')
def team():
    return render_template('team.html')

@app.route('/demo', methods=['GET', 'POST'])
def demo():
    uploaded_image = None
    analysis_result = None

    if request.method == 'POST':
        file = request.files.get('image')
        if file and file.filename != '':
            filename = secure_filename(file.filename)
            filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
            file.save(filepath)

            uploaded_image = url_for('static', filename=f'uploads/{filename}')
            analysis_result = "No significant hazards detected. Safe path identified."

            # If AJAX request, return only partial HTML
            if request.headers.get("X-Requested-With") == "XMLHttpRequest":
                return f"""
                    <img src="{uploaded_image}" style="max-width: 100%; border: 1px solid #4ade80; padding: 5px;" alt="Uploaded Terrain Image">
                    <p>{analysis_result}</p>
                """

    return render_template('demo.html', uploaded_image=uploaded_image, analysis_result=analysis_result)

@app.route('/research')
def research():
    return render_template('research.html')

if __name__ == '__main__':
    app.run(debug=True)
