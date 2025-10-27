<template>
  <div>
        <input type="number" v-model="num">
        <button @click="generarTabla">Tabla</button> 
        <table border="1">
            <thead>
                <tr>
                    <th>Operacion 1</th>
                    <th>Resultado 1</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="multiplicacion in multiplicaciones" :key="multiplicacion">
                    
                    <td>{{multiplicacion.operacion}}</td>
                    <td>{{multiplicacion.resultado}}</td>
                </tr>
            </tbody>
        </table>

        <table border="1">
            <thead>
                <tr>
                    <th>Operacion 2</th>
                    <th>Resultado 2</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="n in 10" :key="n">
                    <td>{{num+"*"+n}}</td>
                    <td>{{num*n}}</td>
                </tr>
            </tbody>
        </table>
        
        <div v-html="genTabla"></div>

           <table border="1">
            <thead>
                <tr>
                    <th>Operacion 4</th>
                    <th>Resultado 4</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="n in 10" :key="n">
                    <td>{{$filters.getOperacion(num, n)}}</td>
                    <td>{{$filters.getResultado(num, n)}}</td>
                </tr>
            </tbody>
        </table>
  </div>
</template>

<script>
export default {
    name: "TablaMultiplicar",
    computed: {
        genTabla(){
            var numero = this.num
            var multiplicacionesCopia = [];
            multiplicacionesCopia.push(`<table border="1">
            <thead>
                <tr>
                    <th>Operacion 3</th>
                    <th>Resultado 3</th>
                </tr>
            </thead>
            <tbody>
            `)
            for(var i=1; i<10; i++){
                var multiplicacion = "<tr><td>"+numero + "*" + i+"</td><td>"+numero * i+"</td></tr>"
                multiplicacionesCopia.push(multiplicacion)
            }
            multiplicacionesCopia.push(`</tbody></table>`)
            return multiplicacionesCopia.join(" ");
        }
    },
    data(){
        return{
            num: 1,
            multiplicaciones: []
        }
    },
    methods:{
        generarTabla(){
            var numero = this.num
            var multiplicacionesCopia = []
           
            for(var i=1; i<10; i++){
                var multiplicacion = {
                    operacion: numero + "*" + i,
                    resultado: numero * i
                }
                multiplicacionesCopia.push(multiplicacion)
            }
            this.multiplicaciones = multiplicacionesCopia
        }
        
    }
}
</script>

<style scoped>
/* Variables de colores modernos */
* {
  box-sizing: border-box;
}

div {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* Contenedor de controles */
div > input,
div > button {
  margin: 10px 5px 30px 5px;
}

input[type="number"] {
  padding: 14px 20px;
  font-size: 16px;
  border: none;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  outline: none;
  transition: all 0.3s ease;
  width: 200px;
  font-weight: 600;
  color: #2d3748;
}

input[type="number"]:focus {
  transform: translateY(-2px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
  background: rgba(255, 255, 255, 1);
}

button {
  padding: 14px 32px;
  font-size: 16px;
  font-weight: 700;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(245, 87, 108, 0.4);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  text-transform: uppercase;
  letter-spacing: 1px;
}

button:hover {
  transform: translateY(-3px) scale(1.02);
  box-shadow: 0 15px 35px rgba(245, 87, 108, 0.5);
}

button:active {
  transform: translateY(-1px);
}

/* Estilos de tablas */
table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 25px 0;
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
  animation: fadeInUp 0.6s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

thead {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

thead th {
  padding: 18px 20px;
  text-align: left;
  color: white;
  font-weight: 700;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  border: none;
}

tbody tr {
  transition: all 0.3s ease;
}

tbody tr:nth-child(even) {
  background: #f8f9fa;
}

tbody tr:nth-child(odd) {
  background: white;
}

tbody tr:hover {
  background: linear-gradient(90deg, #ffeaa7 0%, #fdcb6e 100%);
  transform: scale(1.02);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

tbody td {
  padding: 16px 20px;
  color: #2d3748;
  font-size: 15px;
  font-weight: 500;
  border: none;
}

tbody td:first-child {
  color: #667eea;
  font-weight: 700;
}

tbody td:last-child {
  color: #f5576c;
  font-weight: 700;
  font-size: 16px;
}

/* Responsive */
@media (max-width: 768px) {
  div {
    padding: 20px 10px;
  }
  
  input[type="number"] {
    width: 100%;
    margin-bottom: 10px;
  }
  
  button {
    width: 100%;
  }
  
  table {
    font-size: 14px;
  }
  
  thead th,
  tbody td {
    padding: 12px 10px;
  }
}

/* Animación adicional para las tablas generadas dinámicamente */
div > div table {
  animation-delay: 0.2s;
}
</style>