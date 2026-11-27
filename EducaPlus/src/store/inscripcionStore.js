
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useInscripcionStore = create(
    persist(
        (set) => ({

            // Lista de cursos inscriptos
            inscripciones: [],

            // Agregar un curso
            agregarInscripcion: (curso) => set((state) => {

                const existe = state.inscripciones.some(
                    (item) => item.id === curso.id
                );

                if (existe) {
                    return state;
                }

                return {
                    inscripciones: [...state.inscripciones, curso]
                };
            }),

            // Eliminar un curso
            eliminarInscripcion: (id) => set((state) => ({
                inscripciones: state.inscripciones.filter(
                    (curso) => curso.id !== id
                )
            })),

            // Vaciar todas las inscripciones
            vaciarInscripciones: () => set({
                inscripciones: []
            })

        }),
        {
            name: 'educaplus-inscripciones'
        }
    )
);

export default useInscripcionStore;
