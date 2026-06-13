import { supabase } from '../../../supabaseClient.js';

export const ConfiguracionService = {
    async _getUser() {
        const { data: { user }, error } = await supabase.auth.getUser();
        if (error || !user) throw new Error("No has iniciado sesión o la sesión expiró.");
        return user;
    },

    async obtenerSunat() {
        try {
            const user = await this._getUser();
            const { data, error } = await supabase
                .from('cfg_integracion')
                .select('*')
                .eq('id', user.id)
                .single();
            
            return data || { usuario_sol: '', clave_sol: '' };
        } catch (e) {
            console.error(e);
            return { usuario_sol: '', clave_sol: '' }; // Retorna vacío si falla
        }
    },

    async guardarSunat(datos) {
        const user = await this._getUser();
        const { error } = await supabase
            .from('cfg_integracion')
            .upsert({ id: user.id, ...datos, updated_at: new Date() });

        if (error) throw error;
    }
};