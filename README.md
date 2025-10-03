PASO A PASO:
1°: Irse a Firebase en google o simplemente: https://console.firebase.google.com/u/0/
2°: Creamos un nuevo proyecto "Para comenzar, configura un proyecto de firebase"
3°: Automaticamente me va a llevar al panel de firebase, vamos a apretar en el signo
agregar app, y luego "web", al hacer eso nos va a dar para instalar firebase y
colocar las credenciales del proyecto.
4°: Las credenciales del proyecto si te vas a la consola, esta en la tuerca,
"configuracion del proyecto"
5°: Vamos al panel de firebase / compilacion / Authentication. Apretamos en comenzar
activamos la que queramos en este caso, correo electronico / contraseña y google
6°: En en panel de firebase / compulacionn / firestore firebase. Crear base de datos /
edicion estandar / y modo de prueba y en las reglas hay que colocar esto allow read, write: if true;
7°: En el panel de firebase compulacion / authentication. Vamos a tener que borrar todos
los usuarios que anteriormente habiamos creado.

PARA APLICACION VAMOS A NECESITAR LAS SIGUIENTES DEPENDENCIAS:
-npm install --save firebase-reactfire
-npm install react-router

ARCHIVOS
CONFIG / firebase.ts -> donde voy a tener las configuraciones de firebase y en el
main.tsx voy a volver mi aplicacion con el FirebaseAppProvider y coloco mi
configuracion de firebase

CONFIG / FirebaseService.tsx -> Vamos habilitar hooks y luego en el main.tsx
colocamos las configuraciones

PAGES / PUBLIC -> Las rutas publicas
PAGES / AUTH -> Las rutas para hacer register y login
PAGES / PRIVATE -> Las rutas privadas

LAYOUTS / Admin / auth / public / root -> Son templates y configuraciones
EN LAYOUTS / Auth -> vamos hacer lo mismo proteger rutas en este caso que el usuario
no pueda volver para atras a login una vez fue autenticado
EN LAYOUTS / Admin -> vamos hacer las rutas protegidas gracias a reactfire para que el
usuario no pueda acceder a rutas privadas

En private / Dashboard -> vamos a pintar el usuario autenticado con useUser() de reactfire o con JSON.stringbify(data, null, 2)

Hooks / useUserActions.tsx -> Estamos creando una coleccion para guardar el user en firestore firebase osea en una base de datos, creamos un "create or update" que luego lo vamos a colocar en hook / useAuthActions.tsx en el metodo login y en el metodo LoginWithGoogle. Y en el hook de useProfileActions.ts tambien vamos a utilizar el metodo de create or update

En el main.tsx vamos a colocar el BrowserRoutes de react-router
En App.tsx vamos a colocar la configuracion de las rutas de react-router

Para loguarse con correo y contraseña -> https://firebase.google.com/docs/auth/web/password-auth?hl=es-419
