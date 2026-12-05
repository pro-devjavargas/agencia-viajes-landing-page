import { ref, onMounted, computed, watch, nextTick } from 'vue'
import { useApi } from './useApi'

export function useApp()
{
    const { get, post } = useApi()
    const getApiUrl = ref('/api/visitor/landing-page')
    const postApiUrl = ref('/api/visitor/register')
    const cargandoInicial = ref(true)
    const disabledForm = ref(false)
    const errorCarga = ref('')
    const visitorSaved = ref('')
    const evento = ref({})
    const imagenHero = ref('https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1920&q=80')
    const operadoras = ref([])
    const agentes = ref([])
    const preferencias = ref([])
    const agentText = ref(false)

    const galery = ref([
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
        name: '',
        email: '',
        phone_number_operator_id: '',
        phone_number: '',
        agent_id: '',
        agent_name: '',
        agent_text: false,
        ship_values_id: []
    })

    const sending = ref(false)
    const successStore = ref(false)
    const errorMensaje = ref('')

    watch(() => form.value.agent_id, (agent_id) => {

        if(agent_id)
        {
            const agente = agentes.value.find(item => item.id === agent_id)
            if(agente.key !== null && agente.key === 'otro')
            {
                agentText.value = true
            }
            else
            {
                form.value.agent_name = ''
                agentText.value = false
            }
        }
    })

    const cuposDisponibles = computed(() =>
    {
        const restantes = evento.value.max_ppl - evento.value.current_ppl
        return restantes > 0 ? restantes : 0
    })

    const porcentajeOcupacion = computed(() =>
    {
        if (!evento.value.max_ppl) return 100
        const pct = Math.round((evento.value.current_ppl / evento.value.max_ppl) * 100)
        return pct > 100 ? 100 : pct
    })

    const eventClose = computed(() =>
    {
        return !evento.value.open_service || cuposDisponibles.value === 0
    })

    const heroStyle = computed(() => (
    {
        backgroundImage: `linear-gradient(rgba(10, 25, 47, 0.82), rgba(10, 25, 47, 0.90)), url('${imagenHero.value}')`
    }))

    const onSubmit = async () =>
    {
        errorMensaje.value = ''
        if(agentText.value && !form.value.agent_name.trim())
        {
            errorMensaje.value = 'Por favor indica el nombre del líder que te invitó.'
            return
        }
        sending.value = true
        disabledForm.value = true

        let preferenciasLocal = preferencias.value.filter(item => item.check).map(item => item.id)
        
        try
        {
            form.value.ship_values_id = preferenciasLocal
            form.value.agent_text = agentText.value

            const response = await post(postApiUrl.value, form.value)
            const ok = typeof response?.status === 'boolean' ? response.status : Boolean(response?.data)
            if(ok && response?.data)
            {
                successStore.value = true
                visitorSaved.value = response.data.visitor
            }
            else
            {
                // const code = response?.number_status ?? response?.status ?? 'desconocido'
                errorMensaje.value = 'No se pudo completar tu registro. Intenta nuevamente.'
            }
        }
        catch(e)
        {
            errorMensaje.value = 'No se pudo completar tu registro. Intenta nuevamente.'
        }
        finally
        {
            disabledForm.value = false
            sending.value = false
            agentText.value = false
        }
    }

    const newVisitorRegister = () => {
        form.value = {
            name: '',
            email: '',
            phone_number_operator_id: '',
            phone_number: '',
            agent_id: '',
            agent_name: '',
            agent_text: false,
            ship_values_id: []
        }

        preferencias.value.forEach((item, i) => {
            item.check = false
        })

        errorMensaje.value = ''
        agentText.value = false
        successStore.value = false
        disabledForm.value = false
    }

    const getStartDOM = async () =>
    {
        cargandoInicial.value = true
        errorCarga.value = ''

        try
        {
            const response = await get(getApiUrl.value)
            const ok = typeof response?.status === 'boolean' ? response.status : Boolean(response?.data)
        
            if(ok && response?.data)
            {
                evento.value = response.data.evento
                operadoras.value = response.data.operadoras
                agentes.value = response.data.agentes
                preferencias.value = response.data.preferencias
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
        visitorSaved,
        operadoras,
        agentes,
        preferencias,
        galery,
        form,
        sending,
        successStore,
        errorMensaje,
        cuposDisponibles,
        porcentajeOcupacion,
        eventClose,
        heroStyle,
        cargandoInicial,
        agentText,
        errorCarga,
        disabledForm,
        onSubmit,
        newVisitorRegister
    }
}