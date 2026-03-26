from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import json
from reportlab.platypus import SimpleDocTemplate, Paragraph
from reportlab.lib.styles import getSampleStyleSheet

# import preprocessing
from utils.preprocess import preprocess_input

app = Flask(__name__)
CORS(app)

# ✅ Load trained model
model = pickle.load(open("model/loan_model.pkl", "rb"))


# 🔥 Prediction API
@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    try:
        # preprocess input
        processed = preprocess_input(data)

        # predict
        prediction = model.predict([processed])[0]
        probability = model.predict_proba([processed])[0][1]

        result = "Approved" if prediction == 1 else "Rejected"

        # save data
        with open("data.json", "a") as f:
            json.dump(data, f)
            f.write("\n")

        # generate PDF
        generate_pdf(data, result)

        return jsonify({
            "result": result,
            "score": round(probability * 100, 2)
        })

    except Exception as e:
        return jsonify({"error": str(e)})


# 📄 PDF generator
def generate_pdf(data, result):
    doc = SimpleDocTemplate("loan_report.pdf")
    styles = getSampleStyleSheet()

    content = []
    content.append(Paragraph("Loan Application Report", styles["Title"]))

    for key, value in data.items():
        content.append(Paragraph(f"{key}: {value}", styles["Normal"]))

    content.append(Paragraph(f"Result: {result}", styles["Normal"]))

    doc.build(content)


if __name__ == "__main__":
    app.run(debug=True)