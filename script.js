@import url('https://fonts.googleapis.com/css2?family=Lilita+One&family=Poppins:wght@400;600;700&display=swap');

body {
  background: radial-gradient(circle at top left, #ffbdf7, #ffe66b, #89e0ff, #ff85c1);
  background-size: 400% 400%;
  animation: colorShift 10s infinite alternate ease-in-out;
  font-family: 'Poppins', sans-serif;
  color: #222;
  overflow-x: hidden;
}


.site-header {
  background: linear-gradient(90deg, #ff63b9, #00e4ff, #ffe066);
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 3px 15px rgba(255, 0, 150, 0.4);
}


.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
}

.nav-list {
  list-style: none;
  display: flex;
  gap: 1rem;
  margin: 0;
  padding: 0;
}

.nav-list li a {
  text-decoration: none;
  color: white;
  font-weight: 600;
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.85rem;
  transition: all 0.2s ease;
}

.nav-list li a:hover {
  background: #fff;
  color: #00e4ff;
}

/* Logo derecha */
.logo-right h1 {
  font-family: 'Lilita One', cursive;
  font-size: 1.5rem;
  color: #fff;
  margin: 0;
}

.services {
      font-family: 'Lilita One', cursive;
  font-size: 10rem;
  text-align: center;
  margin: 1rem 0 0.3rem;
  color: #00e4ff;
  text-shadow: 3px 3px #ffe066, -2px -2px #00e4ff;
  letter-spacing: 2px;
  transform: rotate(-1deg);
}

body {
  font-family: 'Poppins', sans-serif;
  margin: 0;
  padding: 0;
  overflow-x: hidden;
  background: radial-gradient(circle at top left, #ffbdf7, #ffe66b, #89e0ff, #ff85c1);
  background-size: 400% 400%;
  animation: colorShift 10s infinite alternate ease-in-out;
  color: #222;
  position: relative; /* importante para el pseudo-elemento */
  z-index: 0;
}

/* Fondo con imagen opaca usando ::before */
body::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url('p.jpg') center/cover no-repeat fixed;
  opacity: 0.3; /* Ajusta el valor entre 0 (transparente) y 1 (opaco) */
  z-index: -1;  /* Para que quede detrás del contenido */
}




/* Estilo refinado para el párrafo de introducción */
.intro-text {
  font-family: 'Lilita One', cursive;
  font-size: 1.8rem;
  font-weight: 300;
  text-align: center;
  color: #fefefe;
  line-height: 1.5;
  margin: 2rem auto;
  max-width: 1100px;
  transform: rotate(-0.5deg);
  animation: pulseText 3s infinite alternate;

  /* fondo mejorado */
  background: linear-gradient(120deg, #10d3ffe6, rgb(113, 196, 255));
  padding: 1.2rem 2rem;
  border-radius: 25px;
  box-shadow: 0 5px 15px rgba(68, 0, 45, 0.625); /* efecto de “tarjeta flotante” */
}
/* Animación sutil de “pulso” */
@keyframes pulseText {
  0% { transform: rotate(-0.5deg) scale(1); }
  50% { transform: rotate(0.5deg) scale(1.01); }
  100% { transform: rotate(-0.5deg) scale(1); }
}


/* aqui css de preguntas 1,2, 3 */


/*CONTENEDOR DE PREGUNTAS */
section {
  display: flex;
  flex-direction: column;
  align-items: center; 
}

/* PREGUNTA */
.pregunta {
  position: relative;
  width: 90%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4rem;
}

/* Texto de pregunta */
.pregunta h3 {
  font-family: 'Lilita One', cursive;
  font-size: 5rem;
  color: #fff;
  background: linear-gradient(135deg, #ff00a8, #ff85c1);
  padding: 1.5rem 3rem;
  border-radius: 80px 20px 80px 20px;
  text-align: center;
  box-shadow: 10px 10px 0px #00e4ff;
  transform: rotate(-4deg);
  position: relative;
  z-index: 3;
  max-width: 80%;
  transition: all 0.4s ease;
  cursor: pointer;
  animation: flotar 6s infinite ease-in-out;
}

.pregunta h3:hover {
  transform: rotate(3deg) scale(1.1);
  box-shadow: 0 0 30px #fff, 0 0 50px #ff00a8;
}

/* Cinta  efecto */
.pregunta h3::before {
  content: '';
  position: absolute;
  top: -20px;
  left: 25%;
  width: 120px;
  height: 30px;
  background: repeating-linear-gradient(
    45deg,
    rgba(255,255,255,0.6),
    rgba(255,255,255,0.6) 10px,
    rgba(0,0,0,0.1) 10px,
    rgba(0,0,0,0.1) 20px
  );
  transform: rotate(-10deg);
  border-radius: 5px;
  opacity: 0.9;
}

/*RESPUESTAS pegadas a la derecha como stickers */
.pregunta article:last-child {
  display: flex;
   align-items: center;
  gap: 1rem;
  width: 90%;
  transform: rotate(2deg);
}

/*Cada respuesta por separado */
.pregunta article p {
  font-family: 'Lilita One', cursive;
  background: #fff;
  padding: 1rem 1.3rem;
  border-radius: 20px;
  font-size: 1.5rem;
  color: #ff00a8;
  box-shadow: 4px 4px 0px #222;
  border: 5px dashed #00e4ff;
  transition: all 0.3s ease; /*Hace mas suave el cambio del mouse a las preguntass */

}

.pregunta article p:nth-child(1) { --i: 1; background: #ffbdf7; }
.pregunta article p:nth-child(2) { --i: 2; background: #ffe66b; }
.pregunta article p:nth-child(3) { --i: 3; background: #89e0ff; }
.pregunta article p:nth-child(4) { --i: 4; background: #caffbf; }

.pregunta article p:hover {
  transform: scale(1.15) rotate(6deg);
  box-shadow: 0 0 15px #fff, 0 0 30px #ff00a8;
}




/* Último título saquennos de la u*/
article:last-of-type h3 {
  font-family: 'Lilita One', cursive;
  text-align: center;
  font-size: 3.5rem;
  color: #fff;
  margin-top: 7rem;
  text-shadow: 3px 3px #ff00a8, -2px -2px #00e4ff;
  transform: rotate(-2deg);
  animation: reboteFinal 2.5s infinite ease-in-out;
  

}

@keyframes reboteFinal {
  0%, 100% { transform: rotate(-2deg) translateY(0); }
  50% { transform: rotate(3deg) translateY(-10px); }
}

.Services {
  background-image: url('gi2.gif'); /* aqui pongo mi gif */
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  padding: 9rem 0;
  position: relative;
  z-index: 1;
  border-bottom: 10px dashed #00e4ff;
}




.heart {
  position: absolute;
  font-size: 1.5rem;
  color: #ff00a8;
  content: '💖';
  pointer-events: none;
  animation: floatUp 1.5s ease-out forwards;
}

.heart::before {
  content: '💖';
}

@keyframes floatUp {
  0% { transform: translateY(0) scale(1); opacity: 1; }
  100% { transform: translateY(-100px) scale(0.5); opacity: 0; }
}

