import { ref, onMounted, computed, watch, nextTick } from 'vue'
import { useApi } from './useApi'

export function useApp() {
    const { get, post } = useApi()

    const cargandoInicial = ref(true)
    const errorCarga = ref('')

    const evento = ref({})
    const imagen_hero = ref('https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1920&q=80')
    const operadoras = ref([])
    const ejecutivos = ref([])
    const preferencias = ref([])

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

    const form = ref({
        nombre: '',
        codigo_operadora: '',
        whatsapp: '',
        lider_invitador: '',
        otro_lider: '',
        intereses: []
    })

    const enviando = ref(false)
    const registroExitoso = ref(false)
    const errorMensaje = ref('')

    watch(() => form.value.lider_invitador, (nuevoValor) => {
        if(nuevoValor !== 'Otro')
        {
            form.value.otro_lider = ''
        }
    })

    const cuposDisponibles = computed(() => {
        const restantes = evento.value.max_ppl - evento.value.current_ppl
        return restantes > 0 ? restantes : 0
    })

    const porcentajeOcupacion = computed(() => {
        if (!evento.value.max_ppl) return 100
        const pct = Math.round((evento.value.current_ppl / evento.value.max_ppl) * 100)
        return pct > 100 ? 100 : pct
    })

    const estaCerrado = computed(() => {
        return !evento.value.open_service || cuposDisponibles.value === 0
    })

    const heroStyle = computed(() => ({
        backgroundImage: `linear-gradient(rgba(10, 25, 47, 0.82), rgba(10, 25, 47, 0.90)), url('${imagen_hero.value}')`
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
            // Listo para conectar con post('/api/registros', form.value)
            await new Promise((resolve) => setTimeout(resolve, 500))
            
            evento.value.current_ppl += 1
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
            codigo_operadora: '',
            whatsapp: '',
            lider_invitador: '',
            otro_lider: '',
            intereses: []
        }
        errorMensaje.value = ''
        registroExitoso.value = false
    }

    const getStartDOM = async () =>
    {
        cargandoInicial.value = true
        errorCarga.value = ''

        try {
            const response = await get('/api/visitor/landing-page')

            const ok = typeof response?.status === 'boolean' ? response.status : Boolean(response?.data)
        
            if(ok && response?.data)
            {
                evento.value = response.data.evento ?? null
                operadoras.value = response.data.operadoras ?? []
                ejecutivos.value = response.data.ejecutivos ?? []
                preferencias.value = response.data.preferencias ?? []
            }
            else
            {
                const code = response?.number_status ?? response?.status ?? 'desconocido'
                errorCarga.value = `No se pudo cargar la información del evento (Error ${code}). Intenta recargar la página.`
            }
        }
        catch(err)
        {
            errorCarga.value = 'No se pudo cargar la información del evento. Intenta recargar la página.'
        }
        finally
        {
            await nextTick()
            cargandoInicial.value = false
        }
    }

    onMounted(async () => {
        await getStartDOM()
    })

    return {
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
        nuevoRegistro
    }
}