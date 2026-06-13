import { supabase } from '../../../supabaseClient.js';

export const EmpresaService = {
    // Esta función trae los datos de la tabla cfg_empresa
    async obtenerDatos() {
        const { data, error } = await supabase
            .from('cfg_empresa')
            .select('*')
            .eq('id', 1)
            .single();
        
        // Si no hay datos aún, devuelve un objeto vacío en lugar de lanzar error
        if (error && error.code !== 'PGRST116') {
            console.error("Error al obtener datos:", error);
            return {};
        }
        return data || {};
    },

    // Esta función guarda o actualiza los datos
    async guardarDatos(datos) {
        const { error } = await supabase
            .from('cfg_empresa')
            .upsert({ id: 1, ...datos }); // upsert actualiza si el ID 1 existe
            
        if (error) throw error;
    }
};