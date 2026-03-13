// alert("Bonjour tous le monde!");
//Les Fonctions de manipulation de chaîne de caractéres :
//Question 1 :
// function inversion(str){
//     let chaine_inversé=""
//     for(let i=str.length-1;i>=0;i--){
//         chaine_inversé+=str[i];
//     }
//     return chaine_inversé
// }

// const element="Hello"
// console.log(inversion(element))
//Question 2 :
// function compter(str){
//     let j=0;
//     for(let i=1;i<=str.length;i++){
//         j++;
//     }
//     return j;
// }

// const element="Bonjour";
// console.log(compter(element));
//Question 3 :
// function capitale(str){
//     return str.toLowerCase().split(' ').map(mot => mot.charAt(0).toUpperCase() + mot.slice(1)).join(' ');
// }
// const element="salut tout le monde !"
// console.log(capitale(element))

//Les Fonctions de tableau :
//Question 1 (max) :
// function max_tableau(str){
//     let max=str[0];
//     for(let i=0;i<=str.length-1;i++){
//         if (str[i]>max){
//             max=str[i];
//         }
//     }
//     return max;
// }

// const element=[0,17,100,99];
// console.log(max_tableau(element));
//Question 1(min) :
// function min_tableau(str){
//     let min=str[0];
//     for(let i=0;i<=str.length-1;i++){
//         if (str[i]<min){
//             min=str[i];
//         }
//     }
//     return min;
// }

// const element=[-10,-17,-100,-99];
// console.log(min_tableau(element));

//Quetion 2 :
// function somme(str){
//     let sum=0;
//     for(i=0;i<=str.length-1;i++){
//         sum=sum+str[i];
//     }
//     return sum;
// }

// const element=[10,20,30,1];
// console.log(somme(element));

//Quetion 3 (Affichage des éléments impaires):

// function filter(str){
//     let str1=[]
//     for(i=0;i<=str.length-1;i++){
//         if(str[i]%2==0){
//             str1.push(str[i]);
//         }
//     }
//     return str1;
// }
// const element=[10,5,30,1];
// console.log(filter(element));

//Les Fonctions mathématiques :
//Question 1 :
// function fact(num){
//     if (num === 0 || num === 1) return 1;
//     for(let i=num-1;i>=1;i--){
//         num=num*i;
//     }
//     return num;
// }

// const element=6;
// console.log(fact(element));
//Question 2:
// function isPrime(num) {
//     if (num <= 1) return false;
//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) {
//             return false;
//         }
//     }
//     return true;
// }

// console.log(isPrime(17));  
// console.log(isPrime(280)); 

//Question 3:
// function generateFibonacci(n) {
//     if (n <= 0) return [];
//     if (n === 1) return [0];
//     let sequence = [0, 1];
//     for (let i = 2; i < n; i++) {
//         let nextNumber = sequence[i - 1] + sequence[i - 2];
//         sequence.push(nextNumber);
//     }

//     return sequence;
// }

// console.log(generateFibonacci(11)); 


