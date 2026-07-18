from flask import Flask, request, jsonify

app = Flask(__name__)


@app.route("/")
def home():
    return "AI Emergency Triage & Hospital Router"


@app.route("/analyze", methods=["POST"])
def analyze():

    patient = request.json

    name = patient["name"]
    age = patient["age"]
    symptoms = patient["symptoms"].lower()
    history = patient["history"].lower()


    risk = ""
    action = ""


    if ("chest pain" in symptoms or 
        "breathing problem" in symptoms or 
        "accident" in symptoms):

        risk = "Critical"
        action = "Ambulance required immediately"


    elif ("fever" in symptoms or 
          "dizziness" in symptoms or 
          "vomiting" in symptoms):

        risk = "Moderate"
        action = "Doctor consultation required"


    else:

        risk = "Low"
        action = "Regular health monitoring"


    if "heart" in history or "diabetes" in history:
        risk = "High"


    hospital = "Apollo Emergency Hospital"
    distance = "4 km"
    time = "10 minutes"


    result = {

        "Patient Name": name,
        "Age": age,
        "Emergency Level": risk,
        "Recommendation": action,
        "Nearest Hospital": hospital,
        "Distance": distance,
        "Estimated Time": time

    }


    return jsonify(result)



if __name__ == "__main__":
    app.run(debug=True)