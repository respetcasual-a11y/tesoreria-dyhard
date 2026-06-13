import { supabase } from '../supabaseClient.js'; 

async function cargarUsuariosParaLicencias() {
    const contenedor = document.getElementById('lista-usuarios-licencias');
    
    console.log("Iniciando carga de usuarios desde Supabase...");

    try {
        // 1. Intentamos consultar la tabla
        const { data, error } = await supabase
            .from('rrhh_perfiles') // Asegúrate que el nombre de la tabla sea exacto
            .select('dni, nombres, apellidos, rol');

        // 2. Si hay error, lo mostramos en consola
        if (error) {
            console.error("ERROR DE SUPABASE:", error.message);
            contenedor.innerHTML = `<tr><td colspan="7">Error: ${error.message}</td></tr>`;
            return;
        }

        // 3. Si data no existe o está vacío
        if (!data || data.length === 0) {
            console.warn("La consulta regresó vacía (0 usuarios).");
            contenedor.innerHTML = `<tr><td colspan="7">No se encontraron usuarios en rrhh_perfiles</td></tr>`;
            return;
        }

        console.log("Usuarios recibidos:", data);

        // 4. Renderizar
        contenedor.innerHTML = data.map((user, index) => `
            <tr class="border-b hover:bg-gray-50" data-id="${user.dni}">
                <td class="p-3">${index + 1}</td>
                <td class="p-3 font-medium">${user.nombres || ''} ${user.apellidos || ''}</td>
                <td class="p-3 text-gray-600">${user.rol || 'Sin rol'}</td>
                <td class="p-3 text-center"><input type="checkbox"></td>
                <td class="p-3 text-center"><input type="checkbox"></td>
                <td class="p-3 text-center"><input type="checkbox"></td>
            </tr>
        `).join('');

    } catch (err) {
        console.error("Error crítico en el script:", err);
    }
}

// Ejecutar al cargar
cargarUsuariosParaLicencias();