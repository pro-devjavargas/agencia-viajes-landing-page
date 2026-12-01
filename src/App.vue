<script setup>
import { ref, computed, watch } from 'vue'

// Datos del evento y opciones (luego vendrán desde GET https://api.midominio.com/api/evento-activo)
const evento = ref({
  	id: 1,
  	etiqueta_superior: 'CONOCIMIENTO • CONEXIONES • NUEVAS OPORTUNIDADES',
  	titulo: 'Tu Pasaporte a una Vida sin Límites',
  	lema: 'Viaja más y construye tu negocio',
  	descripcion_destacada: '¿Te imaginas recorrer el mundo, hospedarte en cruceros y hoteles de lujo, y al mismo tiempo construir una fuente de ingresos extra?',
  	descripcion: 'Esta no es solo una presentación; es la oportunidad de transformar tu forma de vacacionar y desarrollar tu negocio. Los cupos son limitados para garantizar una experiencia exclusiva.',
  	imagen_hero: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1920&q=80',
  	fecha_formateada: 'Jueves, 03 de Diciembre',
  	hora_formateada: '06:30 PM (Puntual)',
  	lugar: 'Hotel Eurobuilding - Salón Plaza Real',
  	url_mapa: 'https://maps.google.com',
  	cupo_maximo: 50,
  	registrados_actuales: 38,
  	registro_abierto: true,
  	mensaje_cierre: 'Los cupos para esta presentación se han completado o el tiempo de inscripción ha finalizado. Mantente atento a nuestra próxima fecha.'
})

const lideres = ref([
  	'Bryan Ramos',
  	'Ederlith Pacheco',
  	'Edriana Vega',
  	'Elio Nuñez',
  	'Jelisbeth Cordero',
  	'Jesibeth Cordero',
  	'Jose Vera',
  	'María ramos',
  	'Vianny Ortega'
])

const opcionesInteres = ref([
  	{
  	  	id: 'interes_1',
  	  	icono: 'fa-solid fa-ship',
  	  	texto: 'Viajar a precios preferenciales en cruceros y hoteles de lujo'
  	},
  	{
  	  	id: 'interes_2',
  	  	icono: 'fa-solid fa-briefcase',
  	  	texto: 'Generar ingresos extra / Construir tu negocio en la industria del turismo'
  	},
  	{
  	  	id: 'interes_3',
  	  	icono: 'fa-solid fa-globe',
  	  	texto: 'Conocer la comunidad e inspirarme'
  	},
  	{
  	  	id: 'interes_4',
  	  	icono: 'fa-solid fa-magnifying-glass',
  	  	texto: 'Curiosidad / Quiero escuchar la información completa'
  	}
])

const galeria = ref([
  	{
  	  	id: 1,
  	  	imagen: 'https://images.unsplash.com/photo-1599640842225-85d111c60e6b?auto=format&fit=crop&w=800&q=80',
  	  	titulo: 'Destinos internacionales en cruceros y hoteles'
  	},
  	{
  	  	id: 2,
  	  	imagen: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80',
  	  	titulo: 'Presentaciones presenciales semanales'
  	},
  	{
  	  	id: 3,
  	  	imagen: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
  	  	titulo: 'Comunidad de viajeros y emprendedores'
  	}
])

// Estado del formulario
const form = ref({
  	nombre: '',
  	whatsapp: '',
  	lider_invitador: '',
  	otro_lider: '',
  	intereses: []
})

const enviando = ref(false)
const registroExitoso = ref(false)
const errorMensaje = ref('')

// Limpiar otro_lider si cambian a un líder de la lista
watch(
  	() => form.value.lider_invitador,
  	(nuevoValor) => {
  	  	if(nuevoValor !== 'Otro')
		{
  	  	  	form.value.otro_lider = ''
  	  	}
  	}
)

const cuposDisponibles = computed(() => {
  	const restantes = evento.value.cupo_maximo - evento.value.registrados_actuales
  	return restantes > 0 ? restantes : 0
})

const porcentajeOcupacion = computed(() => {
  	if (!evento.value.cupo_maximo) return 100
  	const pct = Math.round((evento.value.registrados_actuales / evento.value.cupo_maximo) * 100)
  	return pct > 100 ? 100 : pct
})

const estaCerrado = computed(() => {
  	return !evento.value.registro_abierto || cuposDisponibles.value === 0
})

const heroStyle = computed(() => ({
  	backgroundImage: `linear-gradient(rgba(10, 25, 47, 0.82), rgba(10, 25, 47, 0.90)), url('${evento.value.imagen_hero}')`
}))

const enviarRegistro = async () => {
  	errorMensaje.value = ''

  	if(form.value.lider_invitador === 'Otro' && !form.value.otro_lider.trim())
	{
  	  	errorMensaje.value = 'Por favor indica el nombre del líder que te invitó.'
  	  	return
  	}

  	enviando.value = true

  	try
	{
  	  	// Aquí conectarás luego con POST https://api.midominio.com/api/registros
  	  	await new Promise((resolve) => setTimeout(resolve, 500))

  	  	evento.value.registrados_actuales += 1
  	  	registroExitoso.value = true
  	}
	catch(e)
	{
  	  	errorMensaje.value = 'No se pudo completar tu registro. Intenta nuevamente.'
  	}
	finally
	{
  	  enviando.value = false
  	}
}

const nuevoRegistro = () => {
  	form.value = {
  	  	nombre: '',
  	  	whatsapp: '',
  	  	lider_invitador: '',
  	  	otro_lider: '',
  	  	intereses: []
  	}
  	errorMensaje.value = ''
  	registroExitoso.value = false
}
</script>

<template>
  	<div>
    <!-- NAVBAR -->
    	<nav class="navbar navbar-expand-lg navbar-dark bg-navy sticky-top border-bottom border-light border-opacity-10 py-3">
    	  	<div class="container">
    	  	  	<a class="navbar-brand d-flex align-items-center gap-2 fw-bold" href="#">
    	  	  	  	<i class="fa-solid fa-anchor text-gold fs-4"></i>
    	  	  	  	<span>
    	  	  	  	  	EL MEJOR CLUB DE VACACIONES
    	  	  	  	  	<small class="text-gold fw-normal d-none d-md-inline">| EVENTO PRESENCIAL</small>
    	  	  	  	</span>
    	  	  	</a>
    	  	  	<a v-if="!estaCerrado" href="#registro" class="btn btn-outline-light btn-sm px-3 fw-semibold">
    	  	  	  	Asegurar Acceso
    	  	  	</a>
    	  	</div>
    	</nav>

    	<!-- HERO SECTION -->
    	<section class="hero-section text-white py-5" :style="heroStyle">
    	  	<div class="container py-lg-2">
    	  	  	<div class="row g-4 g-lg-5 align-items-start">

    	  	    	<!-- COLUMNA IZQUIERDA -->
    	  	    	<div class="col-lg-6 pt-lg-2">
    	  	    	  	<span class="badge rounded-pill badge-gold px-3 py-2 mb-3 fw-semibold">
    	  	    	  	  	<i class="fa-solid fa-sparkles me-1"></i> {{ evento.etiqueta_superior }}
    	  	    	  	</span>

    	  	    	  	<h1 class="font-serif display-5 fw-bold mb-2">
    	  	    	  	  	{{ evento.titulo }}
    	  	    	  	</h1>
    	  	    	  	<p class="text-gold fw-semibold text-uppercase small ls-wide mb-3">
    	  	    	  	  	{{ evento.lema }}
    	  	    	  	</p>

    	  	    	  	<p class="fs-5 fw-medium text-white mb-3">
    	  	    	  	  	{{ evento.descripcion_destacada }}
    	  	    	  	</p>

    	  	    	  	<p class="text-light opacity-75 mb-4">
    	  	    	  	  	{{ evento.descripcion }}
    	  	    	  	</p>

    	  	    	  <!-- FICHA LOGÍSTICA -->
    	  	    	  	<div class="logistics-box rounded-3 p-4 mb-4">
    	  	    	  	  	<div class="d-flex align-items-start gap-3 mb-3">
    	  	    	  	  	  	<i class="fa-regular fa-calendar-days text-gold fs-5 mt-1"></i>
    	  	    	  	  	  	<div>
    	  	    	  	  	  	  	<small class="text-uppercase text-light opacity-50 d-block fw-semibold">Fecha del Evento</small>
    	  	    	  	  	  	  	<span class="fw-semibold fs-6">{{ evento.fecha_formateada }}</span>
    	  	    	  	  	  	</div>
    	  	    	  	  	</div>
						
    	  	    	  	  	<div class="d-flex align-items-start gap-3 mb-3">
    	  	    	  	  	  	<i class="fa-regular fa-clock text-gold fs-5 mt-1"></i>
    	  	    	  	  	  	<div>
    	  	    	  	  	  	  	<small class="text-uppercase text-light opacity-50 d-block fw-semibold">Hora de Inicio</small>
    	  	    	  	  	  	  	<span class="fw-semibold fs-6">{{ evento.hora_formateada }}</span>
    	  	    	  	  	  	</div>
    	  	    	  	  	</div>
						
    	  	    	  	  	<div class="d-flex align-items-start gap-3">
    	  	    	  	  	  	<i class="fa-solid fa-location-dot text-gold fs-5 mt-1"></i>
    	  	    	  	  	  	<div>
    	  	    	  	  	  	  	<small class="text-uppercase text-light opacity-50 d-block fw-semibold">Lugar de Encuentro</small>
    	  	    	  	  	  	  	<span class="fw-semibold fs-6 d-block">{{ evento.lugar }}</span>
    	  	    	  	  	  	  	<a
    	  	    	  	  	  	  	  	:href="evento.url_mapa"
    	  	    	  	  	  	  	  	target="_blank"
    	  	    	  	  	  	  	  	rel="noopener"
    	  	    	  	  	  	  	  	class="link-gold small text-decoration-none mt-1 d-inline-block"
    	  	    	  	  	  	  	>
    	  	    	  	  	  	  	  	Ver ubicación en mapa <i class="fa-solid fa-arrow-up-right-from-square ms-1"></i>
    	  	    	  	  	  	  	</a>
    	  	    	  	  	  	</div>
    	  	    	  	  	</div>
    	  	    	  	</div>

    	  	    	  <!-- INDICADOR DE CUPOS -->
    	  	    	  	<div class="bg-white bg-opacity-10 rounded-3 p-3">
    	  	    	  	  	<div class="d-flex justify-content-between align-items-center small mb-2">
    	  	    	  	  	  	<span><i class="fa-solid fa-users me-1 text-gold"></i> Capacidad exclusiva del salón</span>
    	  	    	  	  	  	<strong v-if="!estaCerrado" class="text-gold">
    	  	    	  	  	  	  	Quedan {{ cuposDisponibles }} cupos disponibles
    	  	    	  	  	  	</strong>
    	  	    	  	  	  	<strong v-else class="text-danger">Cupos agotados</strong>
    	  	    	  	  	</div>
    	  	    	  	  	<div class="progress bg-white bg-opacity-25" style="height: 8px;">
    	  	    	  	  	  	<div
    	  	    	  	  	  	  	class="progress-bar bg-gold"
    	  	    	  	  	  	  	role="progressbar"
    	  	    	  	  	  	  	:style="{ width: porcentajeOcupacion + '%' }"
    	  	    	  	  	  	  	:aria-valuenow="porcentajeOcupacion"
    	  	    	  	  	  	  	aria-valuemin="0"
    	  	    	  	  	  	  	aria-valuemax="100"
    	  	    	  	  	  	></div>
    	  	    	  	  	</div>
    	  	    	  	</div>
    	  	    	</div>

    	  	    	<!-- COLUMNA DERECHA: FORMULARIO -->
    	  	    	<div class="col-lg-6" id="registro">
    	  	    	  	<div class="card border-0 shadow-lg rounded-4 form-card-gold text-dark">
    	  	    	    	<div class="card-body p-4">

    	  	    	      		<!-- ESTADO 1: REGISTRO CERRADO -->
    	  	    	      		<div v-if="estaCerrado" class="text-center py-4">
    	  	    	      		  	<i class="fa-solid fa-calendar-xmark text-danger fs-1 mb-3"></i>
    	  	    	      		  	<h4 class="fw-bold text-navy">Registro Cerrado</h4>
    	  	    	      		  	<p class="small text-muted mb-0">{{ evento.mensaje_cierre }}</p>
    	  	    	      		</div>
							
    	  	    	      		<!-- ESTADO 2: CONFIRMACIÓN DIRECTA (SIN COMPROBANTE) -->
    	  	    	      		<div v-else-if="registroExitoso" class="text-center py-3">
    	  	    	      		  	<div
    	  	    	      		  	  	class="rounded-circle bg-success bg-opacity-10 text-success d-inline-flex align-items-center justify-content-center mb-3"
    	  	    	      		  	  	style="width: 64px; height: 64px;"
    	  	    	      		  	>
    	  	    	      		  	  	<i class="fa-solid fa-check fs-2"></i>
    	  	    	      		  	</div>
    	  	    	      		  	<h4 class="fw-bold text-navy">¡Acceso Presencial Confirmado!</h4>
    	  	    	      		  	<p class="small text-secondary mb-3">
    	  	    	      		  	  	Gracias, <strong class="text-dark">{{ form.nombre }}</strong>. Tus datos ya quedaron registrados en nuestro sistema para la presentación.
    	  	    	      		  	</p>
    	  	    	      		  	<div class="alert alert-light border text-start small text-muted mb-4">
    	  	    	      		  	  	<i class="fa-solid fa-circle-info text-navy me-1"></i>
    	  	    	      		  	  	Al llegar al salón, solo indica tu nombre en recepción para validar tu entrada.
    	  	    	      		  	</div>
    	  	    	      		  	<button type="button" class="btn btn-outline-navy btn-sm fw-semibold" @click="nuevoRegistro">
    	  	    	      		  	  	Registrar a otro invitado
    	  	    	      		  	</button>
    	  	    	      		</div>

    	  	    	      		<!-- ESTADO 3: FORMULARIO ACTIVO -->
    	  	    	      		<div v-else>
    	  	    	        		<div class="text-center mb-4">
    	  	    	        		  	<span class="badge bg-navy-soft text-navy mb-2 px-3 py-1 rounded-pill fw-semibold">
    	  	    	        		  	  	PRESENTACIÓN PRESENCIAL
    	  	    	        		  	</span>
    	  	    	        		  	<h3 class="fw-bold text-navy mb-1">Confirmación de Asistencia</h3>
    	  	    	        		  	<p class="text-muted small mb-0">
    	  	    	        		  	  	Llena tus datos a continuación para asegurar tu acceso presencial.
    	  	    	        		  	</p>
    	  	    	        		</div>

    	  	    	        		<form @submit.prevent="enviarRegistro">
    	  	    	        		  	<div class="mb-3">
    	  	    	        		  	  	<label for="nombre" class="form-label fw-semibold small">
    	  	    	        		  	    	Nombre y Apellido <span class="text-danger">*</span>
    	  	    	        		  	  	</label>
    	  	    	        		  	  	<input
    	  	    	        		  	  	  	id="nombre"
    	  	    	        		  	  	  	v-model.trim="form.nombre"
    	  	    	        		  	  	  	type="text"
    	  	    	        		  	  	  	class="form-control"
    	  	    	        		  	  	  	placeholder="Ej. Carlos Mendoza"
    	  	    	        		  	  	  	required
    	  	    	        		  	  	/>
    	  	    	        		  	</div>
									
    	  	    	        		  	<div class="mb-3">
    	  	    	        		  	  	<label for="whatsapp" class="form-label fw-semibold small">
    	  	    	        		  	  	  	Número de WhatsApp <span class="text-danger">*</span>
    	  	    	        		  	  	</label>
    	  	    	        		  	  	<input
    	  	    	        		  	  	  	id="whatsapp"
    	  	    	        		  	  	  	v-model.trim="form.whatsapp"
    	  	    	        		  	  	  	type="tel"
    	  	    	        		  	  	  	class="form-control"
    	  	    	        		  	  	  	placeholder="Ej. +58 412 000 0000"
    	  	    	        		  	  	  	required
    	  	    	        		  	  	/>
    	  	    	        		  	</div>
									
    	  	    	        		  	<div class="mb-3">
    	  	    	        		  	  	<label for="lider_invitador" class="form-label fw-semibold small">
    	  	    	        		  	  	  	¿Quién te invitó a esta presentación? <span class="text-danger">*</span>
    	  	    	        		  	  	</label>
    	  	    	        		  	  	<select
    	  	    	        		  	  	  	id="lider_invitador"
    	  	    	        		  	  	  	v-model="form.lider_invitador"
    	  	    	        		  	  	  	class="form-select"
    	  	    	        		  	  	  	required
    	  	    	        		  	  	>
    	  	    	        		  	  	  	<option value="" disabled>Selecciona una opción...</option>
    	  	    	        		  	  	  	<option v-for="lider in lideres" :key="lider" :value="lider">
    	  	    	        		  	  	  	  	{{ lider }}
    	  	    	        		  	  	  	</option>
    	  	    	        		  	  	  	<option value="Otro">Otro</option>
    	  	    	        		  	  	</select>
    	  	    	        		  	</div>
									
    	  	    	        		  	<div v-if="form.lider_invitador === 'Otro'" class="mb-3">
    	  	    	        		  	  	<label for="otro_lider" class="form-label fw-semibold small">
    	  	    	        		  	  	  	Si te invitó otro líder, menciona su nombre <span class="text-danger">*</span>
    	  	    	        		  	  	</label>
    	  	    	        		  	  	<input
    	  	    	        		  	  	  	id="otro_lider"
    	  	    	        		  	  	  	v-model.trim="form.otro_lider"
    	  	    	        		  	  	  	type="text"
    	  	    	        		  	  	  	class="form-control"
    	  	    	        		  	  	  	placeholder="Escribe el nombre del líder que te invitó"
    	  	    	        		  	  	  	required
    	  	    	        		  	  	/>
    	  	    	        		  	</div>
									
    	  	    	        		  	<div class="mb-4">
    	  	    	        		  	  	<label class="form-label fw-semibold small d-block mb-2">
    	  	    	        		  	  	  	¿Qué es lo que más te llama la atención de asistir?
    	  	    	        		  	  	</label>
										
    	  	    	        		  	  	<div class="d-flex flex-column gap-2">
    	  	    	        		  	  	  	<label
    	  	    	        		  	  	  	  	v-for="opcion in opcionesInteres"
    	  	    	        		  	  	  	  	:key="opcion.id"
    	  	    	        		  	  	  	  	class="interest-option border rounded-3 p-2 px-3 d-flex align-items-start gap-2 mb-0"
    	  	    	        		  	  	  	  	:for="opcion.id"
    	  	    	        		  	  	  	>
    	  	    	        		  	  	  	  	<input
    	  	    	        		  	  	  	  	  	:id="opcion.id"
    	  	    	        		  	  	  	  	  	v-model="form.intereses"
    	  	    	        		  	  	  	  	  	class="form-check-input mt-1 flex-shrink-0"
    	  	    	        		  	  	  	  	  	type="checkbox"
    	  	    	        		  	  	  	  	  	:value="opcion.texto"
    	  	    	        		  	  	  	  	/>
    	  	    	        		  	  	  	  	<span class="small">
    	  	    	        		  	  	  	  	  	<i :class="[opcion.icono, 'text-navy me-1']"></i>
    	  	    	        		  	  	  	  	  	{{ opcion.texto }}
    	  	    	        		  	  	  	  	</span>
    	  	    	        		  	  	  	</label>
    	  	    	        		  	  	</div>
    	  	    	        		  	</div>
									
    	  	    	        		  	<div v-if="errorMensaje" class="alert alert-danger py-2 small text-center">
    	  	    	        		  	  	{{ errorMensaje }}
    	  	    	        		  	</div>
									
    	  	    	        		  	<button type="submit" class="btn btn-gold w-100 py-3 fw-bold" :disabled="enviando">
    	  	    	        		  	  	<span v-if="enviando">PROCESANDO REGISTRO...</span>
    	  	    	        		  	  	<span v-else>
    	  	    	        		  	  	  	ASEGURAR MI ACCESO PRESENCIAL <i class="fa-solid fa-arrow-right ms-1"></i>
    	  	    	        		  	  	</span>
    	  	    	        		  	</button>
									
    	  	    	        		  	<p class="text-muted text-center small mt-3 mb-0">
    	  	    	        		  	  	<i class="fa-solid fa-lock me-1"></i> Tus datos están protegidos y se usan exclusivamente para el control de acceso al evento.
    	  	    	        		  	</p>
    	  	    	        		</form>
    	  	    	      		</div>
    	  	    	    	</div>
    	  	    	  	</div>
    	  	    	</div>
    	  		</div>
    	  	</div>
    	</section>

    <!-- PILARES DEL EVENTO -->
    	<section class="py-5 bg-light">
    	  	<div class="container py-3">
    	  	  	<div class="text-center mx-auto mb-5" style="max-width: 680px;">
    	  	  	  	<span class="text-uppercase small fw-bold text-gold-dark ls-wide d-block mb-2">¿POR QUÉ ASISTIR?</span>
    	  	  	  	<h2 class="font-serif fw-bold text-navy mb-2">Transforma tu forma de vacacionar y emprender</h2>
    	  	  	  	<p class="text-muted mb-0">
    	  	  	  	  	Conocimiento práctico, conexiones reales y nuevas oportunidades en la industria del turismo.
    	  	  	  	</p>
    	  	  	</div>
			  
    	  	  	<div class="row g-4">
    	  	  	  	<div class="col-md-4">
    	  	  	  	  	<div class="card h-100 border-0 shadow-sm rounded-3 p-3">
    	  	  	  	  	  	<div class="card-body">
    	  	  	  	  	  	  	<div class="icon-box rounded-3 d-inline-flex align-items-center justify-content-center mb-3">
    	  	  	  	  	  	  	  	<i class="fa-solid fa-ship fs-4"></i>
    	  	  	  	  	  	  	</div>
    	  	  	  	  	  	  	<h5 class="fw-bold text-navy">Cruceros y Hoteles de Lujo</h5>
    	  	  	  	  	  	  	<p class="text-muted small mb-0">
    	  	  	  	  	  	  	  	Descubre cómo viajar por el mundo y hospedarte con precios preferenciales a través de nuestro club de vacaciones.
    	  	  	  	  	  	  	</p>
    	  	  	  	  	  	</div>
    	  	  	  	  	</div>
    	  	  	  	</div>
				  
    	  	  	  	<div class="col-md-4">
    	  	  	  	  	<div class="card h-100 border-0 shadow-sm rounded-3 p-3">
    	  	  	  	  	  	<div class="card-body">
    	  	  	  	  	  	  	<div class="icon-box rounded-3 d-inline-flex align-items-center justify-content-center mb-3">
    	  	  	  	  	  	  	  	<i class="fa-solid fa-briefcase fs-4"></i>
    	  	  	  	  	  	  	</div>
    	  	  	  	  	  	  	<h5 class="fw-bold text-navy">Negocio en el Turismo</h5>
    	  	  	  	  	  	  	<p class="text-muted small mb-0">
    	  	  	  	  	  	  	  	Conoce el modelo para generar ingresos extra y construir tu propio negocio en una de las industrias más grandes del mundo.
    	  	  	  	  	  	  	</p>
    	  	  	  	  	  	</div>
    	  	  	  	  	</div>
    	  	  	  	</div>
				  
    	  	  	  	<div class="col-md-4">
    	  	  	  	  	<div class="card h-100 border-0 shadow-sm rounded-3 p-3">
    	  	  	  	  	  	<div class="card-body">
    	  	  	  	  	  	  	<div class="icon-box rounded-3 d-inline-flex align-items-center justify-content-center mb-3">
    	  	  	  	  	  	  	  	<i class="fa-solid fa-users-rays fs-4"></i>
    	  	  	  	  	  	  	</div>
    	  	  	  	  	  	  	<h5 class="fw-bold text-navy">Comunidad y Mentoría</h5>
    	  	  	  	  	  	  	<p class="text-muted small mb-0">
    	  	  	  	  	  	  	  	Conecta presencialmente con líderes activos, escucha experiencias reales y aclara todas tus dudas en vivo.
    	  	  	  	  	  	  	</p>
    	  	  	  	  	  	</div>
    	  	  	  	  	</div>
    	  	  	  	</div>
    	  	  	</div>
    	  	</div>
    	</section>

    <!-- GALERÍA -->
    	<section class="py-5 bg-white">
    	  	<div class="container py-3">
    	  	  	<div class="text-center mx-auto mb-5" style="max-width: 680px;">
    	  	  	  	<span class="text-uppercase small fw-bold text-gold-dark ls-wide d-block mb-2">NUESTRA COMUNIDAD</span>
    	  	  	  	<h2 class="font-serif fw-bold text-navy mb-0">Experiencias y encuentros anteriores</h2>
    	  	  	</div>
			  
    	  	  	<div class="row g-4">
    	  	  	  	<div v-for="item in galeria" :key="item.id" class="col-md-4">
    	  	  	  	  	<div class="gallery-card position-relative rounded-3 overflow-hidden shadow-sm">
    	  	  	  	  	  	<img :src="item.imagen" :alt="item.titulo" class="w-100 h-100 object-fit-cover" />
    	  	  	  	  	  	<div class="gallery-overlay position-absolute bottom-0 start-0 end-0 p-3 text-white small fw-medium">
    	  	  	  	  	  	  {{ item.titulo }}
    	  	  	  	  	  	</div>
    	  	  	  	  	</div>
    	  	  	  	</div>
    	  	  	</div>
    	  	</div>
    	</section>

    <!-- FOOTER -->
    	<footer class="bg-navy text-secondary text-center py-4 small">
    	  	<div class="container">
    	  	  	<div class="text-white fw-semibold fs-6 mb-1">
    	  	  	  <i class="fa-solid fa-anchor text-gold me-1"></i> El Mejor Club de Vacaciones — Equipo Independiente
    	  	  	</div>
    	  	  	<p class="mb-0">&copy; 2026 Todos los derechos reservados. Plataforma oficial de gestión de eventos y asistencia.</p>
    	  	</div>
    	</footer>
  	</div>
</template>