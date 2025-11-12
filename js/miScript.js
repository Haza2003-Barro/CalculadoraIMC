class IMC{
    constructor(p, a){
        this.peso = p;
        this.altura = a;
    }

    calcularIMC() {
        if (this.altura === 0) return 0;
        return (this.peso / (this.altura * this.altura));
    }

    obtenerCategoria() {
        const imc = this.calcularIMC();

        if (imc < 18.5) {
            return {
                categoria: "Bajo de Peso",
                mensaje: "Necesitas aumentar tu masa corporal , estas muy delgado",
                imagen: "img/peso_bajo.png"
            };
        } else if (imc < 24.9) {
            return {
                categoria: "Normal",
                mensaje: "Tu peso esta en un rango estable, excelente",
                imagen: "img/normal.webp"
            };
        } else if (imc < 29.9) {
            return {
                categoria: "Sobrepeso",
                mensaje: "Podrias beneficiarte haciendo ejercicio y comiendo mejor",
                imagen: "img/sobrepeso.webp"
            };
        } else {
            return {
                categoria: "Obesidad",
                mansaje: "Consulta a un profesional para tu bienestar",
                imagen: "img/obesidad.avif"
            };
        }
    }

    generarResumen() {
        const imc = this.calcularIMC().toFixed(2);
        const categoriaData = this.obtenerCategoria();

        const html = `Tu IMC es: <strong>${imc}</strong> <br>
        Categoria: <strong>${categoriaData.categoria}</strong> <br>
        <br>
        Mensaje: ${categoriaData.mensaje}`;

        return {html: html, imagen: categoriaData.imagen};
    }
}

document.getElementById('forma').addEventListener("submit", function (e){
     e.preventDefault();

     const peso = parseFloat(document.getElementById("peso").value);
     const altura = parseFloat(document.getElementById("altura").value);

     const objIMC = new IMC(peso, altura);
     const resultado = objIMC.generarResumen();

     document.getElementById("resumen").innerHTML = resultado.html;

     const imgElement = document.getElementById("imagenIMC");
     imgElement.src = resultado.imagen;
     imgElement.style.display = "block";
});