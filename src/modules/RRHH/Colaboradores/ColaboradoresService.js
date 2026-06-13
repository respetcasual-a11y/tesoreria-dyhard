import { supabase } from '../../../supabaseClient.js';

// Nombre de la tabla unificado con prefijo rrhh_
const TABLE_NAME = 'rrhh_perfiles';

export const ColaboradoresService = {
    
    async registrarUsuario(datos) {
        const { error } = await supabase.from(TABLE_NAME).insert([{
            id: crypto.randomUUID(),
            dni: datos.dni,
            nombres: datos.nombres,
            apellidos: datos.apellidos,
            rol: datos.rol,
            pin_seguridad: datos.pin,
            estado: 'activo' // Valor por defecto al registrar
        }]);
        if (error) throw error;
    },

    async obtenerColaboradores() {
        const { data, error } = await supabase
            .from(TABLE_NAME)
            .select('*')
            .order('estado', { ascending: true }); 
        
        if (error) throw error;
        return data || [];
    },

    async actualizarColaborador(id, datosActualizados) {
        const { error } = await supabase
            .from(TABLE_NAME)
            .update(datosActualizados)
            .eq('id', id);
            
        if (error) throw error;
    },

    async darDeBaja(id) {
        const { error } = await supabase
            .from(TABLE_NAME)
            .update({ estado: 'inactivo' })
            .eq('id', id);
            
        if (error) throw error;
    },

    async cambiarPin(id, nuevoPin) {
        const { error } = await supabase
            .from(TABLE_NAME)
            .update({ pin_seguridad: nuevoPin })
            .eq('id', id);
            
        if (error) throw error;
    },

    async eliminarDefinitivamente(id) {
        const { error } = await supabase
            .from(TABLE_NAME)
            .delete()
            .eq('id', id);
            
        if (error) throw error;
    }
};