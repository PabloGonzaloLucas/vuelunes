import { createApp } from 'vue'
import App from './App.vue'
import router from './Router'
var app = createApp(App)
app.config.globalProperties.$filters = {
    collatzGlobal(num){
            var numero = parseInt(num)
            var aux = [];
            
            while(numero !== 1 ){
                if(numero % 2 == 0){
                    numero = numero /2
                        aux.push("<h3 style='color:green'>"+numero+"</h3>")
                }
                else if(numero % 2 == 1){
                    numero = (numero*3)+1
                    aux.push("<h3 style='color:red'>"+numero+"</h3>")
                }
            }
            return aux.join(" ")
    },
    getOperacion(num, n){
        return num +"*" + n
    },
    getResultado(num, n){
      
        return num * n 
    }
}
app.use(router).mount('#app')

