🍽️ SecondPlate – AI-Powered Food Waste Reduction Platform

Save Food. Share Hope. Reduce Waste.

SecondPlate is an AI-assisted food waste reduction platform designed to help people reduce food wastage by identifying available food ingredients from images, suggesting recipes, and encouraging food donations to NGOs.

The project aims to promote sustainable food consumption by connecting technology with social responsibility.

🌱 Project Overview

A significant amount of food is wasted every day, even when it could still be consumed or shared with people in need.

SecondPlate aims to address this problem through an interactive platform where users can:

- Upload food images to identify available ingredients.
- Get recipe recommendations based on detected ingredients.
- Explore ways to reduce food waste.
- Access a food donation section to encourage sharing surplus food with NGOs.

✨ Key Features

1. AI-Based Ingredient Detection

- Upload an image of available food.
- Uses OWL-ViT (Open-World Localization Vision Transformer) for zero-shot object detection.
- Identifies food items from uploaded images.

2. Smart Recipe Finder

- Provides recipe suggestions based on available ingredients.
- Includes a collection of predefined recipes.
- Helps users make better use of leftover food.

3. Food Donation

- Provides a donation interface to encourage users to share surplus food.
- Designed to support food donation initiatives and NGO connections.

4. User-Friendly Interface

- Interactive website.
- Image upload functionality.
- Responsive design.

🛠️ Technologies Used

Frontend

- HTML
- CSS
- JavaScript
- React

Backend

- Python
- Flask
- Flask-CORS

AI / Machine Learning

- PyTorch
- Hugging Face Transformers
- OWL-ViT ("google/owlvit-base-patch32")

🧠 AI Implementation

SecondPlate uses a pretrained OWL-ViT model for zero-shot object detection.

The system processes an uploaded image and attempts to identify food ingredients using predefined text labels.

AI Workflow:

1. User uploads a food image.
2. The image is sent to the Flask backend.
3. OWL-ViT processes the image.
4. The model detects possible ingredients.
5. Detected ingredients are returned to the frontend.
6. The Recipe Finder uses the available ingredients to suggest recipes.

📂 Project Structure

SecondPlate/
│
├── index.html
├── style.css
├── script.js
│
├── assets/
│   └── images/
│
├── app.py
├── food_recognition.py
│
└── README.md

Note: The Python backend files are located in the repository root on GitHub. The local development setup uses a backend folder.

⚙️ How to Run Locally

Prerequisites

- Python 3.13.5
- VS Code or any code editor
- Git

Step 1: Clone the Repository

git clone https://github.com/pratimamaji77/SecondPlate.git

Step 2: Navigate to the Project

cd SecondPlate

Step 3: Install Required Dependencies

Install the required Python libraries:

pip install flask flask-cors pillow
pip install "transformers<5"
pip install torch

Step 4: Run the Flask Backend

Navigate to your local backend folder:

cd backend

Activate the virtual environment:

venv\Scripts\activate

Start the Flask server:

python app.py

The backend runs locally on:

"http://127.0.0.1:5000"

Step 5: Open the Website

Open "index.html" in your browser.

You can now test the website and local AI ingredient detection.

⚠️ Current Limitations

- AI image detection currently works through the locally running Flask backend.
- GitHub Pages hosts the frontend but does not execute the Python backend.
- Online AI detection requires a separately deployed backend.
- The donation form currently displays a confirmation message but does not submit actual donations.
- NGO matching, freshness checking, and food waste prediction are planned features and are not yet implemented.

🚀 Future Scope

- Deploy the AI backend online.
- Improve ingredient detection accuracy.
- Expand the recipe database.
- Implement real-time NGO matching.
- Develop food freshness detection.
- Introduce food waste prediction.
- Integrate a functional food donation system.

🎯 Project Objective

The main objective of SecondPlate is to use Artificial Intelligence and technology to encourage responsible food consumption, minimize food waste, and promote food sharing.

🌍 Save Food, Reduce Waste, Make a Difference!

---

Project: SecondPlate
Project Type: B.Tech Minor Project-I (IT581)
Domain: Artificial Intelligence & Sustainable Technology
Developer: Pratima Maji

Live Website: https://pratimamaji77.github.io/SecondPlate/

GitHub Repository: https://github.com/pratimamaji77/SecondPlate
