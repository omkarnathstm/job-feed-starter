
from flask import Flask, jsonify, request
from jobfeed.feed import load, search
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/jobs", methods=["GET"])
def get_jobs():
    jobs = load()

    city = request.args.get("city")
    role_contains = request.args.get("q")

    fresher_param = request.args.get("fresher_only", "true").lower()
    fresher_only = fresher_param != "false"

    results = search(
        jobs,
        city=city,
        role_contains=role_contains,
        fresher_only=fresher_only
    )

    return jsonify(results)


if __name__ == "__main__":
    app.run(port=5001,debug=True)
