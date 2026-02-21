Para la realización de esta práctica se han creado primero diferentes archivos:

Como ejecutar el codigo:

- Primero : npm install axios, para instalar axios

- Segundo: npm run dev,  para correr el codigo 

- Crear archivo llamado ".env" y meter esto dento:  

    VITE_API_URL=https://swapi.dev/api/

Explicación del código:

- .env: Donde he metido una variable de entorno con la url de la api que vamos a usar.

- Carpeta Types: Donde he creado 2 archivos. 
    1. Character.ts: He metido un type ahí, el type de los personajes de starwars. 
    2. index.ts: he metido export * from "./character"; que nos ayudará a ahorrar codigo a la hora de acceder a la ruta.

- Carpeta api: 
    1. Api.ts: Lo usamos para mediante axios, que es una libreria, poder hacer las llamadas a api.

- Carpeta Components:
    1. CharacterList.tsx: Llamamos a este componente desde App.tsx, le pasamos como parametro lo que se ha recogido de la api y hacemos un map en el que vamos mapeando cada componente por separado y vamos llamando a CharacterCard.tsx, este otro componente ira imprimiendo por pantalla cada personajes de StarWars por separado.
    2. CharacterCard.tsx: Como hemos comentado antes se pasa por parametros un personaje a este componente y se imprime uno a uno los personajes, porque este componente sirve para imprimir la información de cada personaje.

- Carpeta App.tsx:
   Es nuestro archivo principal que lo que hace es el archivo principal de nuestro programa:

   1. Definimos 5 useState:
   const [characters, setCharacters] Para guardar los personajes
   const [error, setError] Para guardar los errores
   const [loading, setLoading] Para que aparezaca pantalla de carga 
   const [nextPage, setNext] Para gestionar la paginación
   const [hasMore, setHasMore] Para comprobar si hay más paginas

   2. Definimos la función => const fetchCharacters = async (page: number):
   Esto lo que hará es una función donde llamaremos a la api y haremos el get de la información de la api. Primero pondremos el Loading a true para que aparezca y despues gestionamos para que aparezcan los personajes y se guarden todos en un array, de la siguiente forma: setCharacters((prev) => [...prev, ...e.data.results]);
   Después en el .catch gestionaremos los errores, veremos si la respuesta que nos devuelve la api contiene un error y dependiendo del error pondremos un setError o otro.

   Despues haremos un useState, donde llamaremos a la función fetchCaracter(la funcion que llama a la api) la llamaremos para que se ejecute una vez.
   Finalmente en el return:
    - Creamos un contenedor
    - Creamos un título
    - Llamamos al componente CharacterList al que le pasamos por parametros los personajes que hemos cogido de la api con la función fetchCharacters(): Para que se puedan imprimir los personajes por pantalla.
    - Ponemos el loading abajo y el error. En el caso de nuestro programa como es un programa más pequeño no hace falta meter el loading y el error en componentes diferentes, con que los pongamos en el App.tsx es más que suficiente. En programas más complejos si es necesario hacerlo porque de esta forma ahorrariamos codigo:
    - Finalmente creamos un botón Mas personajes que nos permitirá ver más personajes al pulsar para eso tenemos que poner que cuando el atributo disabled para desactivarlo cuando la api no devuelva nada y despues usamos la función onClick para cuando lo pulsemos aparezcan los personajes de la siguiente página de la api.

- Archivos CSS:
  Finalmente tenemos algunos archivos css donde metemos los estilos de nuestro programa.