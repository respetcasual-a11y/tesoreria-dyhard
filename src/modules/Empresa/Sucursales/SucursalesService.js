import { supabase } from '/src/supabaseClient.js';

export const SucursalesService = {
    
    // 1. Obtener todas las sucursales para el maestro
    async obtenerSucursales() {
        const { data, error } = await supabase
            .from('maestro_sucursales')
            .select('*')
            .order('id', { ascending: true });
        
        if (error) throw error;
        return data;
    },

    // 2. Guardar permisos granulares para un usuario y sucursal
    async guardarPermisos(dni, sucursalId, permisos) {
        // permisos es un objeto: { lectura: true, crear: false, editar: true, ... }
        const { data, error } = await supabase
            .from('permisos_sucursales')
            .upsert({
                dni: dni,
                sucursal_id: sucursalId,
                ...permisos,
                updated_at: new Date()
            });

        if (error) throw error;
        return data;
    },

    // 3. Obtener permisos actuales para pre-cargar el modal
    async obtenerPermisosPorUsuario(dni, sucursalId) {
        const { data, error } = await supabase
            .from('permisos_sucursales')
            .select('*')
            .eq('dni', dni)
            .eq('sucursal_id', sucursalId)
            .single();
        
        return data || {}; // Retorna objeto vacío si no hay permisos configurados aún
    }
};