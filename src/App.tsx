/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { FileDown } from 'lucide-react';
// @ts-ignore - html2pdf.js doesn't have official types in some environments
import html2pdf from 'html2pdf.js';

// 1. Base de Datos
const rawData = [
  { producto: "GRANO DE ELOTE", cantidad: 42, unidad: "KG" },
  { producto: "ELOTES", cantidad: 20, unidad: "PZ" },
  { producto: "EPAZOTE MORADO", cantidad: 1, unidad: "KG" },
  { producto: "CILANTRO", cantidad: 1, unidad: "KG" },
  { producto: "CEBOLLA BLANCA", cantidad: 5, unidad: "KG" },
  { producto: "DIENTES DE AJO PELADO", cantidad: 1, unidad: "KG" },
  { producto: "CHILE MANZANO", cantidad: 0.5, unidad: "KG" },
  { producto: "LIMON", cantidad: 4, unidad: "KG" },
  { producto: "CHILE ANCHO", cantidad: 1, unidad: "KG" },
  { producto: "CHILE PIQUIN LIMON", cantidad: 1, unidad: "KG" },
  { producto: "AJONJOLIN NATURAL", cantidad: 1, unidad: "KG" },
  { producto: "SEMILLA DE GIRASOL PELADA", cantidad: 1, unidad: "KG" },
  { producto: "PEPITA VERDE PELADA", cantidad: 1, unidad: "KG" },
  { producto: "CACAHUATE PELADO", cantidad: 1, unidad: "KG" },
  { producto: "ARANDANOS", cantidad: 1.5, unidad: "KG" },
  { producto: "QUESO CANASTO", cantidad: 7, unidad: "KG" },
  { producto: "MAYONESA MCCORMICK", cantidad: 26, unidad: "KG" },
  { producto: "LECHE CLAVEL", cantidad: 12, unidad: "LT" },
  { producto: "KNORR SUIZA", cantidad: 13, unidad: "KG" },
  { producto: "SAL FINA", cantidad: 3, unidad: "KG" },
  { producto: "ACEITE VEGETAL", cantidad: 10, unidad: "LT" },
  { producto: "MANTEQUILLA SIN SAL", cantidad: 6, unidad: "KG" },
  { producto: "PALO DE MADERA ELOTERO", cantidad: 1, unidad: "KG" },
  { producto: "RAMEN MARUCHAN SABOR CAMARON", cantidad: 6, unidad: "PQ" },
  { producto: "RAMEN MARUCHAN SABOR HABANERO", cantidad: 6, unidad: "PQ" },
  { producto: "VINAGRE BLANCO", cantidad: 1, unidad: "LT" },
  { producto: "SERVILLETAS", cantidad: 6, unidad: "PQ" },
  { producto: "CUCHARA MEDIANA", cantidad: 15, unidad: "PQ" },
  { producto: "TENEDOR MEDIANO", cantidad: 30, unidad: "PQ" },
  { producto: "CHAROLA UNICEL MOD.835", cantidad: 1, unidad: "PQ" },
  { producto: "EGAPACK 1200X30", cantidad: 2, unidad: "ROLLO" },
  { producto: "BOLSA DE ASA DE 2 KG", cantidad: 2, unidad: "KG" },
  { producto: "ROLLO BOLSA POLIPAPEL DE 1 KG", cantidad: 1, unidad: "ROLLO" },
  { producto: "JABON ROMA", cantidad: 10, unidad: "KG" },
  { producto: "CLORO", cantidad: 20, unidad: "LT" },
  { producto: "DETERGENTE", cantidad: 20, unidad: "LT" },
  { producto: "FIBRAS VERDES", cantidad: 1, unidad: "PQ" },
  { producto: "FIBRAS DE METAL", cantidad: 6, unidad: "PZ" },
  { producto: "TRAPOS MANTA DE CIELO", cantidad: 10, unidad: "PQ" },
  { producto: "SANITAS", cantidad: 1, unidad: "CAJA" },
  { producto: "PAPEL DE BAÑO", cantidad: 1, unidad: "PQ" },
  { producto: "DORITOS NACHOS", cantidad: 5, unidad: "CAJA" },
  { producto: "TAKIS FUEGO", cantidad: 6, unidad: "BOLSA" },
  { producto: "SABRITAS ADOBADAS", cantidad: 3, unidad: "KG" },
  { producto: "TOSTITOS FLAMIN HOT", cantidad: 2, unidad: "CAJA" },
  { producto: "TOSTITOS VERDES", cantidad: 5, unidad: "CAJA" }
];

// 2. Mapeo de Categorías
const mpMapping: Record<string, string[]> = {
  "Vegetales y Productos Frescos": ["GRANO DE ELOTE", "ELOTES", "EPAZOTE MORADO", "CILANTRO", "CEBOLLA BLANCA", "DIENTES DE AJO PELADO", "CHILE MANZANO", "LIMON", "CHILE ANCHO"],
  "Ingredientes Secos, Semillas y Despensa": ["CHILE PIQUIN LIMON", "AJONJOLIN NATURAL", "SEMILLA DE GIRASOL PELADA", "PEPITA VERDE PELADA", "CACAHUATE PELADO", "ARANDANOS", "KNORR SUIZA", "SAL FINA"],
  "Lácteos, Aceites y Condimentos": ["QUESO CANASTO", "MAYONESA MCCORMICK", "LECHE CLAVEL", "ACEITE VEGETAL", "MANTEQUILLA SIN SAL", "VINAGRE BLANCO"],
  "Empaques y Suministros de Servicio": ["PALO DE MADERA ELOTERO", "SERVILLETAS", "CUCHARA MEDIANA", "TENEDOR MEDIANO", "CHAROLA UNICEL MOD.835", "EGAPACK 1200X30", "BOLSA DE ASA DE 2 KG", "ROLLO BOLSA POLIPAPEL DE 1 KG"],
  "Limpieza y Saneamiento": ["JABON ROMA", "CLORO", "DETERGENTE", "FIBRAS VERDES", "FIBRAS DE METAL", "TRAPOS MANTA DE CIELO", "SANITAS", "PAPEL DE BAÑO"],
  "Alimentos Envasados y Resurtido": ["RAMEN MARUCHAN SABOR CAMARON", "RAMEN MARUCHAN SABOR HABANERO", "DORITOS NACHOS", "TAKIS FUEGO", "SABRITAS ADOBADAS", "TOSTITOS FLAMIN HOT", "TOSTITOS VERDES"]
};

function getCategory(producto: string) {
  for (const [category, items] of Object.entries(mpMapping)) {
    if (items.includes(producto)) return category;
  }
  return "Artículos Sin Categoría";
}

export default function App() {
  const [isExporting, setIsExporting] = React.useState(false);

  // Fecha actual en formato México (DD/MM/YYYY)
  const todayDate = useMemo(() => {
    return new Date().toLocaleDateString('es-MX', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }, []);

  // Folio automático: MU-YYYYMMDD-001
  const folio = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `MU-${year}${month}${day}-001`;
  }, []);

  // Procesamiento de datos
  const { groupedData, grandTotals, totalGlobalItems } = useMemo(() => {
    const grouped: Record<string, { items: typeof rawData, subtotals: Record<string, number> }> = {};
    const totals: Record<string, number> = {};
    let count = 0;

    rawData.forEach(item => {
      const cat = getCategory(item.producto);
      if (!grouped[cat]) grouped[cat] = { items: [], subtotals: {} };
      
      grouped[cat].items.push(item);
      
      if (!grouped[cat].subtotals[item.unidad]) grouped[cat].subtotals[item.unidad] = 0;
      grouped[cat].subtotals[item.unidad] += item.cantidad;

      if (!totals[item.unidad]) totals[item.unidad] = 0;
      totals[item.unidad] += item.cantidad;

      count++;
    });

    return { groupedData: grouped, grandTotals: totals, totalGlobalItems: count };
  }, []);

  const handleExportPDF = () => {
    const element = document.getElementById('document-content');
    if (!element) return;

    setIsExporting(true);

    const opt = {
      margin: [10, 10, 10, 10] as [number, number, number, number],
      filename: `Solicitud_Insumos_${folio}.pdf`,
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: { 
        scale: 2, 
        useCORS: true, 
        letterRendering: true,
        windowWidth: 800 
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const },
      pagebreak: { mode: ['css', 'legacy'], avoid: ['tr', '.group-section', '.grand-summary', '.doc-footer'] }
    };

    html2pdf().set(opt).from(element).save().then(() => {
      setIsExporting(false);
    }).catch((err: any) => {
      console.error("Error generando el PDF", err);
      setIsExporting(false);
    });
  };

  return (
    <div className="min-h-screen bg-bg-body flex flex-col items-center p-4 md:p-6 font-sans text-charcoal">
      {/* Botón de Exportación (FUERA del div del documento para evitar problemas en PDF) */}
      <div className="w-full max-w-[960px] flex justify-end mb-4 no-print">
        <button 
          onClick={handleExportPDF}
          disabled={isExporting}
          className="bg-maize-gold hover:bg-deep-amber text-matte-black font-bold py-1.5 px-4 rounded shadow-lg transition-all flex items-center gap-2 text-[12px] disabled:opacity-50"
        >
          <FileDown size={14} strokeWidth={3} />
          {isExporting ? 'GENERANDO...' : 'EXPORTAR PDF'}
        </button>
      </div>

      {/* Contenedor del Documento */}
      <div 
        id="document-content" 
        className="bg-white w-full max-w-[800px] p-6 md:p-10 rounded shadow-2xl flex flex-col"
      >
        {/* Cabecera */}
        <div className="header border-b-2 border-maize-gold pb-3 mb-4 flex justify-between items-start">
          <div className="brand-box">
            <h1 className="text-3xl font-black tracking-tighter text-matte-black uppercase leading-none">Maíz Urbano</h1>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mt-1">Solicitud de Suministros Operativos</p>
          </div>
          <div className="meta-info grid grid-cols-[auto_auto] gap-x-4 gap-y-1 text-[11px]">
            <span className="font-bold text-gray-400 text-right">Folio:</span>
            <span className="font-bold text-charcoal">{folio}</span>
            <span className="font-bold text-gray-400 text-right">Fecha:</span>
            <span className="font-bold text-charcoal">{todayDate}</span>
            <span className="font-bold text-gray-400 text-right">Estado:</span>
            <span className="bg-[#e8f5e9] text-success px-2 py-0.5 rounded-full text-[9px] font-black uppercase">PROCESADO</span>
          </div>
        </div>

        {/* Grid de Categorías */}
        <div className="grid-container grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {(Object.entries(groupedData) as [string, { items: typeof rawData, subtotals: Record<string, number> }][]).map(([category, data], catIdx) => (
            <div key={category} className="category-section border border-border-color rounded overflow-hidden flex flex-col h-fit break-inside-avoid shadow-sm">
              <div className="category-header bg-charcoal text-maize-gold px-3 py-1.5 text-[11px] font-bold uppercase flex justify-between items-center">
                <span className="truncate mr-2">{category}</span>
                <span className="text-[9px] opacity-80 whitespace-nowrap uppercase">{data.items.length} ÍTEMS</span>
              </div>
              <table className="data-table w-full border-collapse text-[11px]">
                <thead>
                  <tr className="bg-[#f8f9fa] border-b border-border-color">
                    <th className="text-left px-3 py-1 font-bold text-gray-500 text-[10px] uppercase">Producto</th>
                    <th className="text-center px-3 py-1 font-bold text-gray-500 text-[10px] uppercase w-16 bg-[#fffdf5]">Cant.</th>
                    <th className="text-left px-3 py-1 font-bold text-gray-500 text-[10px] uppercase w-16">Unid.</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((item, idx) => (
                    <tr key={idx} className="border-b border-[#f0f0f0] last:border-0 hover:bg-gray-50">
                      <td className="px-3 py-1">{item.producto}</td>
                      <td className="qty-cell px-3 py-1 font-bold">{item.cantidad.toFixed(1)}</td>
                      <td className="px-3 py-1">{item.unidad}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>

        {/* Resumen Total */}
        <div className="grand-summary border border-border-color rounded bg-gray-50 p-3 mb-6 break-inside-avoid">
          <div className="text-[10px] font-bold text-gray-400 uppercase mb-2 tracking-wide">Resumen Total de Volúmenes (Artículos: {totalGlobalItems})</div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {Object.entries(grandTotals).map(([unit, qty]) => (
              <div key={unit} className="flex items-baseline gap-1.5">
                <span className="text-lg font-black text-charcoal leading-none">{qty}</span>
                <span className="text-[10px] font-bold text-success uppercase">{unit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Firmas */}
        <div className="doc-footer border-t border-border-color pt-6 mt-4 break-inside-avoid">
          <div className="signatures flex justify-between gap-10">
            <div className="sig-box flex-1 text-center">
              <div className="border-t border-charcoal pt-1.5 text-[11px] font-bold uppercase tracking-tight">SOLICITA: JUAN PÉREZ</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-wide">Jefe de Operaciones</div>
            </div>
            <div className="sig-box flex-1 text-center">
              <div className="border-t border-charcoal pt-1.5 text-[11px] font-bold uppercase tracking-tight">VALIDA: MARÍA GARCÍA</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-wide">Gerente de Planta</div>
            </div>
            <div className="sig-box flex-1 text-center">
              <div className="border-t border-charcoal pt-1.5 text-[11px] font-bold uppercase tracking-tight">AUTORIZA: LUIS TORRES</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-wide">Dirección General</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
