<script setup>
import { useApp } from './composables/useApp'

const {
  	evento,
  	operadoras,
  	ejecutivos,
  	preferencias,
  	galeria,
  	form,
  	enviando,
  	registroExitoso,
  	errorMensaje,
  	cuposDisponibles,
  	porcentajeOcupacion,
  	estaCerrado,
  	heroStyle,
    cargandoInicial,
    errorCarga,
  	enviarRegistro,
  	nuevoRegistro,
	disabledForm
} = useApp()
</script>

<template>
	
	<div v-if="cargandoInicial" class="loader-overlay d-flex flex-column align-items-center justify-content-center text-white">
	  	<div class="spinner-border text-gold mb-3" role="status" style="width: 3.2rem; height: 3.2rem;">
	  	  	<span class="visually-hidden" v-html="'Cargando...'"/>
	  	</div>
	  	<p class="fw-semibold small text-uppercase ls-wide text-gold mb-1" v-html="'Cargando presentación...'"/>
	  	<span class="small text-light opacity-75" v-html="'Preparando la información del evento'"/>
	</div>

	<div v-else-if="errorCarga" class="min-vh-100 d-flex align-items-center justify-content-center bg-light p-4">
	  	<div class="card border-0 shadow-sm rounded-4 p-4 text-center" style="max-width: 440px;">
	  	  	<i class="fa-solid fa-wifi text-danger fs-1 mb-3"></i>
	  	  	<h5 class="fw-bold text-navy">Error de conexión</h5>
	  	  	<p class="text-muted small mb-4">{{ errorCarga }}</p>
	  	  	<button type="button" class="btn btn-gold fw-semibold" @click="cargarDatosIniciales">
	  	  	  	Reintentar
	  	  	</button>
	  	</div>
	</div>

  	<div v-else-if="evento">
    	<nav class="navbar navbar-expand-lg navbar-dark bg-navy sticky-top border-bottom border-light border-opacity-10 py-3">
    	  	<div class="container">
    	  	  	<a class="navbar-brand d-flex align-items-center gap-2 fw-bold" href="#">
    	  	  	  	<i class="fa-solid fa-anchor text-gold fs-4"></i>
    	  	  	  	<span>
    	  	  	  	  	EL MEJOR CLUB DE VACACIONES
    	  	  	  	  	<small class="text-gold fw-normal d-none d-md-inline">| EVENTO PRESENCIAL</small>
    	  	  	  	</span>
    	  	  	</a>
    	  	  	<a v-if="!estaCerrado" href="#registro" class="btn btn-outline-light btn-sm px-3 fw-semibold" v-html="'Asegurar Acceso'"/>
    	  	</div>
    	</nav>

    	<section class="hero-section text-white py-5" :style="heroStyle">
    	  	<div class="container py-lg-2">
    	  	  	<div class="row g-4 g-lg-5 align-items-start">

    	  	    	<div class="col-lg-6 pt-lg-2">
    	  	    	  	<span class="badge rounded-pill badge-gold px-3 py-2 mb-3 fw-semibold">
    	  	    	  	  	<i class="fa-solid fa-sparkles me-1"></i> {{ evento.top_label }}
    	  	    	  	</span>

    	  	    	  	<h1 class="font-serif display-5 fw-bold mb-2" v-html="evento.title"/>
    	  	    	  	<p class="text-gold fw-semibold text-uppercase small ls-wide mb-3" v-html="evento.objetive_message"/>
    	  	    	  	<p class="fs-5 fw-medium text-white mb-3" v-html="evento.prime_description"/>
    	  	    	  	<p class="text-light opacity-75 mb-4" v-html="evento.description"/>

    	  	    	  	<div v-if="!estaCerrado" class="logistics-box rounded-3 p-4 mb-4">
    	  	    	  	  	<div class="d-flex align-items-start gap-3 mb-3">
    	  	    	  	  	  	<i class="fa-regular fa-calendar-days text-gold fs-5 mt-1"></i>
    	  	    	  	  	  	<div>
    	  	    	  	  	  	  	<small class="text-uppercase text-light opacity-50 d-block fw-semibold">Fecha del Evento</small>
    	  	    	  	  	  	  	<span class="fw-semibold fs-6" v-html="evento.text_date"/>
    	  	    	  	  	  	</div>
    	  	    	  	  	</div>
						
    	  	    	  	  	<div class="d-flex align-items-start gap-3 mb-3">
    	  	    	  	  	  	<i class="fa-regular fa-clock text-gold fs-5 mt-1"></i>
    	  	    	  	  	  	<div>
    	  	    	  	  	  	  	<small class="text-uppercase text-light opacity-50 d-block fw-semibold">Hora de Inicio</small>
    	  	    	  	  	  	  	<span class="fw-semibold fs-6" v-html="evento.text_hour"/>
    	  	    	  	  	  	</div>
    	  	    	  	  	</div>
						
    	  	    	  	  	<div class="d-flex align-items-start gap-3">
    	  	    	  	  	  	<i class="fa-solid fa-location-dot text-gold fs-5 mt-1"></i>
    	  	    	  	  	  	<div>
    	  	    	  	  	  	  	<small class="text-uppercase text-light opacity-50 d-block fw-semibold">Lugar de Encuentro</small>
    	  	    	  	  	  	  	<span class="fw-semibold fs-6 d-block" v-html="evento.place"/>
    	  	    	  	  	  	  	<a
    	  	    	  	  	  	  	  	:href="evento.url_map"
    	  	    	  	  	  	  	  	target="_blank"
    	  	    	  	  	  	  	  	rel="noopener"
    	  	    	  	  	  	  	  	class="link-gold small text-decoration-none mt-1 d-inline-block"
    	  	    	  	  	  	  	>
    	  	    	  	  	  	  	  	Ver ubicación en mapa
										<i class="fa-solid fa-arrow-up-right-from-square ms-1"/>
    	  	    	  	  	  	  	</a>
    	  	    	  	  	  	</div>
    	  	    	  	  	</div>
    	  	    	  	</div>

    	  	    	  	<div class="bg-white bg-opacity-10 rounded-3 p-3">
    	  	    	  	  	<div class="d-flex justify-content-between align-items-center small mb-2">
    	  	    	  	  	  	<span><i class="fa-solid fa-users me-1 text-gold"></i> Capacidad exclusiva del salón</span>
    	  	    	  	  	  	<strong v-if="!estaCerrado" class="text-gold">
    	  	    	  	  	  	  	Quedan {{ cuposDisponibles }} cupos disponibles
    	  	    	  	  	  	</strong>
    	  	    	  	  	  	<strong v-else class="text-danger">Cupos agotados</strong>
    	  	    	  	  	</div>
    	  	    	  	  	<div v-if="!estaCerrado" class="progress bg-white bg-opacity-25" style="height: 8px;">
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

    	  	    	<div class="col-lg-6" id="registro">
    	  	    	  	<div class="card border-0 shadow-lg rounded-4 form-card-gold text-dark">
    	  	    	    	<div class="card-body p-4">

    	  	    	      		<div v-if="estaCerrado" class="text-center py-4">
    	  	    	      		  	<i class="fa-solid fa-calendar-xmark text-danger fs-1 mb-3"></i>
    	  	    	      		  	<h4 class="fw-bold text-navy">Registro Cerrado</h4>
    	  	    	      		  	<p class="small text-muted mb-0">{{ evento.close_message }}</p>
    	  	    	      		</div>
							
    	  	    	      		<div v-else-if="registroExitoso" class="text-center py-3">
    	  	    	      		  	<div
    	  	    	      		  	  	class="rounded-circle bg-success bg-opacity-10 text-success d-inline-flex align-items-center justify-content-center mb-3"
    	  	    	      		  	  	style="width: 64px; height: 64px;"
    	  	    	      		  	>
    	  	    	      		  	  	<i class="fa-solid fa-check fs-2"></i>
    	  	    	      		  	</div>
    	  	    	      		  	<h4 class="fw-bold text-navy">¡Acceso Presencial Confirmado!</h4>
    	  	    	      		  	<p class="small text-secondary mb-3">
    	  	    	      		  	  	Gracias, <strong class="text-dark">{{ form.name }}</strong>. Tus datos ya quedaron registrados en nuestro sistema para la presentación.
    	  	    	      		  	</p>
    	  	    	      		  	<div class="alert alert-light border text-start small text-muted mb-4">
    	  	    	      		  	  	<i class="fa-solid fa-circle-info text-navy me-1"></i>
    	  	    	      		  	  	Al llegar al salón, solo indica tu nombre en recepción para validar tu entrada.
    	  	    	      		  	</div>
    	  	    	      		  	<button type="button" class="btn btn-outline-navy btn-sm fw-semibold" @click="nuevoRegistro">
    	  	    	      		  	  	Registrar a otro invitado
    	  	    	      		  	</button>
    	  	    	      		</div>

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
    	  	    	        		  	  	  	v-model.trim="form.name"
    	  	    	        		  	  	  	type="text"
    	  	    	        		  	  	  	class="form-control"
    	  	    	        		  	  	  	placeholder="Ej. John Doe"
												:maxlength="50"
    	  	    	        		  	  	  	required
												:disabled="disabledForm"
    	  	    	        		  	  	/>
    	  	    	        		  	</div>

    	  	    	        		  	<div class="mb-3">
    	  	    	        		  	  	<label for="email" class="form-label fw-semibold small">
    	  	    	        		  	    	Email <span class="text-danger">*</span>
    	  	    	        		  	  	</label>
    	  	    	        		  	  	<input
    	  	    	        		  	  	  	id="email"
    	  	    	        		  	  	  	v-model.trim="form.email"
    	  	    	        		  	  	  	type="email"
    	  	    	        		  	  	  	class="form-control"
    	  	    	        		  	  	  	placeholder="Ej. john.doe@example.com"
												:maxlength="50"
    	  	    	        		  	  	  	required
												:disabled="disabledForm"
    	  	    	        		  	  	/>
    	  	    	        		  	</div>

										<div class="mb-3">
										  	<label for="whatsapp" class="form-label fw-semibold small">
										  	  	Número de WhatsApp <span class="text-danger">*</span>
										  	</label>
										  
										  	<div class="input-group">
										  	  	<select
										  	  	  	id="codigo_operadora"
										  	  	  	class="form-select"
										  	  	  	style="max-width: 110px;"
    	  	    	        		  	  	  		v-model.trim="form.phone_number_operator_id"
										  	  	  	aria-label="Código de operadora"
										  	  	  	required
													:disabled="disabledForm"
										  	  	>
										  	  	  	<option value="" selected disabled>Cód.</option>
    	  	    	        		  	  	  		<option v-for="(code, i) in operadoras" :key="i" :value="code.id">
    	  	    	        		  	  	  		  	{{ code.name }}
    	  	    	        		  	  	  		</option>
										  	  	</select>
											  
										  	  	<input
										  	  	  	id="whatsapp"
										  	  	  	type="tel"
										  	  	  	class="form-control"
										  	  	  	placeholder="Ej. 555 6677"
    	  	    	        		  	  	  		v-model.trim="form.phone_number"
													:minlength="7"
													:maxlength="7"
										  	  	  	required
													:disabled="disabledForm"
										  	  	/>
										  	</div>
										</div>
									
    	  	    	        		  	<div class="mb-3">
    	  	    	        		  	  	<label for="agent_id" class="form-label fw-semibold small">
    	  	    	        		  	  	  	¿Quién te invitó a esta presentación? <span class="text-danger">*</span>
    	  	    	        		  	  	</label>
    	  	    	        		  	  	<select
    	  	    	        		  	  	  	id="agent_id"
    	  	    	        		  	  	  	v-model="form.agent_id"
    	  	    	        		  	  	  	class="form-select"
    	  	    	        		  	  	  	required
												:disabled="disabledForm"
    	  	    	        		  	  	>
    	  	    	        		  	  	  	<option value="" disabled>Selecciona una opción...</option>
    	  	    	        		  	  	  	<option v-for="(lider, i) in ejecutivos" :key="i" :value="lider.id">
    	  	    	        		  	  	  	  	{{ lider.name }}
    	  	    	        		  	  	  	</option>
    	  	    	        		  	  	  	<option value="Otro">Otro</option>
    	  	    	        		  	  	</select>
    	  	    	        		  	</div>
									
    	  	    	        		  	<!-- <div v-if="form.agent_id === 'Otro'" class="mb-3">
    	  	    	        		  	  	<label for="agent_name" class="form-label fw-semibold small">
    	  	    	        		  	  	  	Si te invitó otro líder, menciona su nombre <span class="text-danger">*</span>
    	  	    	        		  	  	</label>
    	  	    	        		  	  	<input
    	  	    	        		  	  	  	id="agent_name"
    	  	    	        		  	  	  	v-model.trim="form.agent_name"
    	  	    	        		  	  	  	type="text"
    	  	    	        		  	  	  	class="form-control"
    	  	    	        		  	  	  	placeholder="Escribe el nombre del líder que te invitó"
    	  	    	        		  	  	  	required
												:disabled="disabledForm"
    	  	    	        		  	  	/>
    	  	    	        		  	</div> -->
									
    	  	    	        		  	<div class="mb-4">
    	  	    	        		  	  	<label class="form-label fw-semibold small d-block mb-2">
    	  	    	        		  	  	  	¿Qué es lo que más te llama la atención de asistir?
    	  	    	        		  	  	</label>
										
    	  	    	        		  	  	<div class="d-flex flex-column gap-2">
    	  	    	        		  	  	  	<label
    	  	    	        		  	  	  	  	v-for="preferencia in preferencias"
    	  	    	        		  	  	  	  	:key="preferencia.id"
    	  	    	        		  	  	  	  	class="interest-option border rounded-3 p-2 px-3 d-flex align-items-start gap-2 mb-0"
    	  	    	        		  	  	  	  	:for="preferencia.id"
    	  	    	        		  	  	  	>
    	  	    	        		  	  	  	  	<input
    	  	    	        		  	  	  	  	  	:id="preferencia.id"
    	  	    	        		  	  	  	  	  	v-model="preferencia.check"
    	  	    	        		  	  	  	  	  	class="form-check-input mt-1 flex-shrink-0"
    	  	    	        		  	  	  	  	  	type="checkbox"
    	  	    	        		  	  	  	  	  	:value="preferencia.id"
														:disabled="disabledForm"
    	  	    	        		  	  	  	  	/>
    	  	    	        		  	  	  	  	<span class="small">
    	  	    	        		  	  	  	  	  	<!-- <i :class="[preferencia.icono, 'text-navy me-1']"></i> -->
    	  	    	        		  	  	  	  	  	{{ preferencia.name }}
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