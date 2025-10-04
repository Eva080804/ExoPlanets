import joblib
from flask import Flask, render_template, request
import pandas as pd
import os

# Ruta relativa (por ejemplo, en una subcarpeta "modelos")
modelo = joblib.load("modelo/best_model_koi.joblib")

app = Flask(__name__)
app.config["UPLOAD_FOLDER"] = "uploads"

# Crear la carpeta uploads si no existe
os.makedirs(app.config["UPLOAD_FOLDER"], exist_ok=True)

@app.route("/", methods=["GET", "POST"])
def index():
    tabla = None
    if request.method == "POST":
        if "file" not in request.files:
            return "No se encontró el archivo en el formulario"
        
        file = request.files["file"]

        if file.filename == "":
            return "No seleccionaste ningún archivo"

        # Guardar el archivo en la carpeta uploads
        filepath = os.path.join(app.config["UPLOAD_FOLDER"], file.filename)
        file.save(filepath)

        # Leer el CSV con pandas
        try:
            df = pd.read_csv(filepath)
            # Aquí conviertes df en el formato que tu modelo espera
            # (por ejemplo, quitando columnas innecesarias o asegurando tipos numéricos)
            # nuevos_datos = df.values  

            # Hacer predicciones con el modelo
            predicciones = modelo.predict(df)

            # Guardar las predicciones en un DataFrame junto al original
            df["Prediccion"] = predicciones
            print(predicciones)

            # Convertimos a HTML para mostrar en la página
            tabla = df.head(5).to_html(classes="table table-striped", index=False)
        except Exception as e:
            tabla = f"<p>Error al leer el CSV: {e}</p>"

    return render_template("index.html", tabla=tabla)


if __name__ == "__main__":
    app.run(debug=True)