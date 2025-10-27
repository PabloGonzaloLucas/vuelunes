<template>
  <div>
    <h1>collatz</h1>
    <input type="number" v-model="num">
    <!-- <button @click="collatz">Generar</button> -->
    <div v-html="$filters.collatzGlobal(num)">

    </div>
    <!-- <div v-if="numCollatz.length > 0">
        <ul>
            <li v-for="num in numCollatz" :key="num">{{num}}</li>
        </ul>
    </div> -->
  </div>
</template>

<script>
export default {
    name: "CollatzComponent",
    data(){
        return{
            num:1,
            numCollatz: []
        }
    },
    methods: {
        collatz(){
            var numero = parseInt(this.num)
            var aux = [numero];
            
            while(numero !== 1 ){
                if(numero % 2 == 0){
                    numero = numero /2
                    aux.push(numero)
                }
                else if(numero % 2 == 1){
                    numero = (numero*3)+1
                    aux.push(numero)
                }
            }
            this.numCollatz = aux
        }
    }
}
</script>

<style>

</style>