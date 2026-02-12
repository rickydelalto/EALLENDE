import React, { useState } from 'react';
import { Upload, CheckCircle, Box, Monitor, Layers } from 'lucide-react';

export const RenderService: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => setSubmitted(true), 1000);
  };

  if (submitted) {
    return (
      <div className="pt-32 min-h-screen flex flex-col items-center justify-center px-6 text-center fade-in">
        <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6 text-blue-900">
            <CheckCircle size={40} />
        </div>
        <h2 className="text-3xl font-serif mb-4">Solicitud de Visualización Recibida</h2>
        <p className="text-stone-600 max-w-md">
          Hemos recibido los archivos y detalles de tu proyecto. 
          Nuestro equipo de visualización 3D analizará la complejidad y te contactaremos en breve.
        </p>
        <button 
           onClick={() => setSubmitted(false)}
           className="mt-8 text-xs uppercase tracking-widest border-b border-stone-900 pb-1"
        >
          Nueva solicitud
        </button>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-stone-50 pb-24 fade-in">
      {/* Header específico para arquitectos */}
      <div className="bg-stone-900 text-stone-100 py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-stone-800 transform skew-x-12 translate-x-12 opacity-50"></div>
        <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
                <span className="text-orange-400 text-xs uppercase tracking-[0.3em] font-bold mb-4 block">B2B Services</span>
                <h1 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">Visualización 3D<br/>para Arquitectos</h1>
                <p className="text-lg font-light text-stone-400 max-w-lg mb-8">
                    Externaliza tu producción de imágenes con un equipo que entiende de arquitectura. Calidad de concurso, tiempos de entrega eficientes.
                </p>
                <div className="flex gap-8 text-stone-400 text-sm">
                    <div className="flex items-center gap-2">
                        <Box size={18} />
                        <span>Modelado</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <Layers size={18} />
                        <span>Texturizado</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <Monitor size={18} />
                        <span>Post-producción</span>
                    </div>
                </div>
            </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 -mt-12 relative z-20">
        <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 shadow-2xl border-t-4 border-orange-500">
            <h3 className="text-2xl font-serif mb-8 text-stone-900">Hacer Pedido de Renders</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-500 mb-2">Tu Nombre</label>
                    <input required type="text" className="w-full bg-stone-50 border border-stone-200 p-3 focus:outline-none focus:border-orange-500 transition-colors" placeholder="Arq. Nombre Apellido" />
                </div>
                <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-500 mb-2">Nombre del Estudio / Firma</label>
                    <input required type="text" className="w-full bg-stone-50 border border-stone-200 p-3 focus:outline-none focus:border-orange-500 transition-colors" placeholder="Nombre de tu despacho" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                 <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-500 mb-2">Email Profesional</label>
                    <input required type="email" className="w-full bg-stone-50 border border-stone-200 p-3 focus:outline-none focus:border-orange-500 transition-colors" placeholder="contacto@tuestudio.com" />
                </div>
                <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-500 mb-2">Teléfono</label>
                    <input required type="tel" className="w-full bg-stone-50 border border-stone-200 p-3 focus:outline-none focus:border-orange-500 transition-colors" />
                </div>
            </div>

            <div className="p-6 bg-stone-50 border border-stone-200 mb-8 rounded-sm">
                <h4 className="text-sm font-bold uppercase tracking-wide text-stone-900 mb-4 flex items-center gap-2">
                    <Layers size={16} /> Configuración del Pedido
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-500 mb-2">Tipo de Render</label>
                        <select className="w-full bg-white border border-stone-300 p-3 focus:outline-none focus:border-orange-500 transition-colors">
                            <option value="">Seleccionar Categoría...</option>
                            <option value="exterior_residencial">Exterior Residencial</option>
                            <option value="interior_residencial">Interior Residencial</option>
                            <option value="exterior_comercial">Exterior Comercial</option>
                            <option value="interior_comercial">Interior Comercial</option>
                            <option value="interior_oficinas">Interior Oficinas</option>
                            <option value="hotel">Hotel</option>
                            <option value="torre">Torre / Edificio Exterior</option>
                            <option value="masterplan">Masterplan / Urbano</option>
                            <option value="stand">Stand de Feria</option>
                            <option value="otro">Otro...</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-500 mb-2">Cantidad de Vistas</label>
                         <select className="w-full bg-white border border-stone-300 p-3 focus:outline-none focus:border-orange-500 transition-colors">
                            <option>1 Vista</option>
                            <option>2 Vistas</option>
                            <option>3 - 5 Vistas (Paquete Pequeño)</option>
                            <option>6 - 10 Vistas (Paquete Mediano)</option>
                            <option>10+ Vistas (Paquete Grande)</option>
                            <option>Recorrido Virtual (Video)</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="mb-6">
                <label className="block text-xs uppercase tracking-wider text-stone-500 mb-2">Archivos del Proyecto (Planos DWG, Modelo 3D, Referencias)</label>
                <div 
                    className={`border-2 border-dashed ${isDragging ? 'border-orange-500 bg-orange-50' : 'border-stone-300'} p-10 text-center transition-colors rounded-sm`}
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => { e.preventDefault(); setIsDragging(false); }}
                >
                    <Upload className="mx-auto text-stone-400 mb-3" size={32} />
                    <p className="text-stone-700 font-medium mb-1">Arrastra tus archivos aquí</p>
                    <p className="text-xs text-stone-500 mb-4">Formatos aceptados: .DWG, .SKP, .RVT, .PDF, .JPG</p>
                    <input type="file" className="hidden" id="file-upload-architects" multiple />
                    <label htmlFor="file-upload-architects" className="inline-block px-6 py-3 bg-stone-900 hover:bg-stone-800 text-white text-xs uppercase tracking-wide cursor-pointer transition-colors">
                        Examinar Archivos
                    </label>
                </div>
            </div>

            <div className="mb-8">
                <label className="block text-xs uppercase tracking-wider text-stone-500 mb-2">Describe tu Proyecto</label>
                <textarea 
                    className="w-full bg-stone-50 border border-stone-200 p-3 h-32 focus:outline-none focus:border-orange-500 transition-colors resize-none"
                    placeholder="Especificaciones de materiales, tipo de iluminación (día/noche/atardecer), estilo de post-producción..."
                ></textarea>
            </div>

            <div className="flex justify-between items-center border-t border-stone-100 pt-8">
                <p className="text-xs text-stone-400 italic">* Se enviará una cotización formal en PDF a su correo.</p>
                <button 
                    type="submit"
                    className="px-10 py-4 bg-orange-600 text-white text-xs uppercase tracking-[0.2em] hover:bg-orange-700 transition-all shadow-lg"
                >
                    Solicitar Pedido
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};