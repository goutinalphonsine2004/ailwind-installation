
/*
let text = 'Bonjour'
let Number = 15
let estvrai = true



console.log(typeof Number)
console.log(typeof"Bonjour")
console.log(typeof true)


let a = 20
let b = 4

console.log(a + b)
console.log(a - b)
console.log(a * b)
console.log(a / b)

console.log(10 == "10")
console.log(10 === "10")
console.log(10 < 4)


//Function

function DisBonjour(nom){
  console.log(" Bonjour " + nom)
}

DisBonjour("Carrache")

function Somme(a, b){
  console.log(a +b)
}

Somme(10, 20)

function SavoirConduirt(age, pays){
    if(age >= 18 && pays == "France")
      console.log("vous avez le droit de conduit")
    else
      console.log("vous n'avez pas le droit de conduit")
}

SavoirConduirt(12, "USA")



// Les boucles 

let n = 10

for(i=0; i<=n; i++ ){
  console.log(n+ " * "+ i +" = "+ n*i )
}

exo1

let nom = "GOUTIN"
let prenom = "Alphonsine"
let age = 21


console.log("je me norme "+ nom +" "+prenom +" j'ai "+age +" je suis une étudiante")



//exo2:Les opérateurs

let a = 10 
let b =  2

console.log(a + b)
console.log(a - b)
console.log(a * b)
console.log(a / b)
console.log(10 === "2")
console.log(10  < 2)


// exo3: Conditon

let note = 6

if(note >= 10)
  console.log("Vous êtes admis");
else
  console.log("Vous êtes ajournée")
if(note >= 16)
  console.log("Vous avez eu une mention trés bien")
else
  if(note >= 14) 
    console.log("vous avez eu un mention Bien")
else
  if(note >= 12 )
    console.log("Vous avez eu une mention Assez bien")
  else
    console.log("Vous avez eu une mention passable")

  // exo4: Fonction

  function carre(nombre){
    console.log("Le carré du nombre est: " + nombre * nombre)
  }

  carre(10)


// exo5: Boucle

for(i=0; i<=10; i++){
  console.log(i)
}

for(i=1; i<=20; i++){
  if(i%2==0)
    console.log(i)
}

let n=5
for(i=0; i<=12; i++){
  console.log(n+" * "+i+" = "+n*i)
}




// exo6: Tableau

let tab = ["Mangue", "Orange", "Banane", "Ananas"]
tab.unshift("Avocat")
console.log(tab)
tab.pop()
console.log(tab)



// Calculatrice

function Calculatrice(a, b, operateur){
  if(operateur == '+')
    return(a + b)
  else
    if(operateur == '-')
      return(a - b)
  else
    if(operateur == '*')
      return(a * b)
  else
    if(operateur == '/')
    return(a / b)
  else
    console.log("Opérateur invalide")
}

console.log(Calculatrice( 10, 2, '+'))
console.log(Calculatrice( 10, 2, '-'))

// toto liste



const readline = require("readline") 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})


let todo =[]

function affichermenu(){
    console.log("/n MENU TODO LIST")
    console.log("1- Ajouter une tâche")
    console.log("2-Afficher les tâches")
    console.log("3-Supprimer une tâche")
    console.log("0-Quitter")
}

function ajoutertodos(){
  rl.question("Entrez la tâche:", function (tache){
    todo.push(tache)
    console.log("Tâche ajouter !")
    affichermenu()
    demanderchoix()
  })
}

function affichertodos(){
  if(todo.length == 0)
    console.log("Aucun tâche")
  else{
    console.log("/n Tâche")
    for(i=0; i<=todo.length; i++)
    console.log(i + " - "+ todo.length)
  }
    affichermenu()
    demanderchoix()
}

function supprimertodos(){
  if(todo.length == 0){
     console.log("Rien n'as supprimer")
     affichermenu()
     demanderchoix()
     return
  }
    affichertodos()
    rl.question("Index à supprimer : ", function (index){
      if(index >=0 && index < todo.length){
        todo.splice(index, 1)
        console.log("Supprimer")
      }
      else
        console.log("Index invalide")

      affichermenu()
      demanderchoix()
    })
}

function demanderchoix(){
  rl.question("Votre choix:", function (choix){
    if(choix == 1)
      ajoutertodos()
    else
      if(choix == 2)
        affichertodos()
    else
      if(choix == 3)
        supprimertodos()
    else
      if(choix == 0){
        console.log("Au revoir !")
        rl.close
      }
       else{
          console.log("Choix incorrect") 
          affichermenu()
          demanderchoix()
       }
        
  })
}

console.log("Bienvenue dans la todo list")
affichermenu()
demanderchoix()



// JS AVANCE

let nombre = [1, 2, 3, 4]

// foreach remplace souvent la boucle for
nombre.forEach(function(nombre){
  console.log(nombre)
})

// map permet de transformer les éléments du tableau
let double = nombre.map(function(n){
  return n * 2
})

console.log(double)

// filter garde seulement ce qui respecte la condition

let pair = nombre.filter(function(n){
  return n % 2 == 0
})
console.log(pair)

// Les objets

let Etudiant = {
  nom: 'GOUTIN',
  prenom: 'Alphonsine',
  age: 21,
  statut: 'etudiante',
  saluer: function(){
    console.log("Bonjour", this.prenom)
  }
}
console.log(Etudiant)
Etudiant.statut = 'Dévelloppeuse full stake'
Etudiant.pays = 'Bénin'
console.log(Etudiant)
Etudiant.saluer()

const {nom, age} = Etudiant
console.log(nom)
console.log(age)


let nombre = [1, 2, 3, 4, 5]

const [n1, n2, n3, n4, n5]= nombre
console.log(n1)
console.log(n2)
console.log(n3)
console.log(n4)
console.log(n5)

let note = [20, 18, 12,10, 8, 19, 17]

let nouvellenote = note.filter(function(n){
  return n >= 18
})
console.log(nouvellenote)



 async function chargerutilisateur(){
  let response = await fetch("https://jsonplaceholder.typicode.com/users");
  let users = await response.json();

  console.log(users)
}

chargerutilisateur();

*/



function changeText(){
  document.getElementById("titre").innerHTML="<strong>Changement du premier titre </strong>"
  document.getElementById("titre2").textContent="changement du second paragraphe"
}

let newDive = document.createElement("div")
newDive.textContent = "Mon premier dive"
document.body.appendChild(newDive)